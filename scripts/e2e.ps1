param(
  [switch]$Headed
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $repoRoot

function Test-HttpOk {
  param(
    [Parameter(Mandatory = $true)][string]$Url,
    [int]$TimeoutSec = 2
  )
  try {
    $resp = Invoke-WebRequest -UseBasicParsing -TimeoutSec $TimeoutSec -Uri $Url
    return ($resp.StatusCode -ge 200 -and $resp.StatusCode -lt 300)
  } catch {
    return $false
  }
}

function Wait-HttpOk {
  param(
    [Parameter(Mandatory = $true)][string]$Url,
    [int]$TimeoutSec = 15
  )
  $deadline = (Get-Date).AddSeconds($TimeoutSec)
  while ((Get-Date) -lt $deadline) {
    if (Test-HttpOk -Url $Url -TimeoutSec 2) {
      return $true
    }
    Start-Sleep -Milliseconds 200
  }
  return $false
}

function Get-ListeningProcessId {
  param(
    [Parameter(Mandatory = $true)][int]$Port
  )
  try {
    $conn = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($conn -and $conn.OwningProcess) {
      $pidValue = 0
      if ([int]::TryParse([string]$conn.OwningProcess, [ref]$pidValue) -and $pidValue -gt 0) {
        return $pidValue
      }
    }
  } catch {
    # ignore
  }
  return $null
}

function Get-ProcessCommandLine {
  param(
    [Parameter(Mandatory = $true)][int]$ProcessId
  )
  try {
    $proc = Get-CimInstance Win32_Process -Filter "ProcessId=$ProcessId" -ErrorAction SilentlyContinue
    if ($proc -and $null -ne $proc.CommandLine) {
      return [string]$proc.CommandLine
    }
    return ""
  } catch {
    return ""
  }
}

function Stop-KitStudioServerOnPort {
  param(
    [Parameter(Mandatory = $true)][int]$Port
  )

  $pidValue = Get-ListeningProcessId -Port $Port
  if (-not $pidValue) {
    return $false
  }

  $proc = Get-Process -Id $pidValue -ErrorAction SilentlyContinue
  if (-not $proc) {
    return $false
  }

  $cmdLine = Get-ProcessCommandLine -ProcessId $pidValue
  $cmdLineText = [string]$cmdLine
  $cmdLineLower = $cmdLineText.ToLowerInvariant()
  $looksLikeKitStudio = ($proc.Name -ieq "node") -and ($cmdLineLower.Contains("src\server.mjs") -or $cmdLineLower.Contains("src/server.mjs"))
  if (-not $looksLikeKitStudio) {
    throw "Port $Port is already in use by PID $pidValue ($($proc.Name)). Refusing to kill it automatically. CommandLine=$cmdLine"
  }

  Write-Host "[kit-studio] e2e: stopping existing server on port $Port (pid=$pidValue)" -ForegroundColor Yellow
  Stop-Process -Id $pidValue -Force
  Start-Sleep -Milliseconds 400
  return $true
}

function Resolve-AgentBrowserExecutable {
  $candidates = @(
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
  )
  foreach ($path in $candidates) {
    if (Test-Path -LiteralPath $path) {
      return $path
    }
  }
  return $null
}

function Repair-AgentBrowserSessionState {
  param(
    [Parameter(Mandatory = $true)][string]$SessionName
  )

  $metaDir = Join-Path $HOME ".agent-browser"
  if (-not (Test-Path -LiteralPath $metaDir)) {
    return
  }

  $pidPath = Join-Path $metaDir "$SessionName.pid"
  $portPath = Join-Path $metaDir "$SessionName.port"
  $enginePath = Join-Path $metaDir "$SessionName.engine"
  $streamPath = Join-Path $metaDir "$SessionName.stream"

  $shouldPurge = $false
  if (Test-Path -LiteralPath $pidPath) {
    try {
      $pidText = (Get-Content -Encoding utf8 -LiteralPath $pidPath -TotalCount 1).Trim()
      $pidValue = 0
      if ([int]::TryParse($pidText, [ref]$pidValue) -and $pidValue -gt 0) {
        $proc = Get-Process -Id $pidValue -ErrorAction SilentlyContinue
        if (-not $proc) {
          $shouldPurge = $true
        } elseif ($proc.Name -notlike "agent-browser*") {
          # PID reused by another process → session metadata is unsafe/stale.
          $shouldPurge = $true
        }
      } else {
        $shouldPurge = $true
      }
    } catch {
      $shouldPurge = $true
    }
  } elseif ((Test-Path -LiteralPath $portPath) -or (Test-Path -LiteralPath $enginePath) -or (Test-Path -LiteralPath $streamPath)) {
    # No PID but other metadata exists → treat as corrupted session state.
    $shouldPurge = $true
  }

  if ($shouldPurge) {
    @($pidPath, $portPath, $enginePath, $streamPath) | ForEach-Object {
      Remove-Item -LiteralPath $_ -Force -ErrorAction SilentlyContinue
    }
  }
}

$config = Get-Content -Encoding utf8 .\kitstudio.config.json | ConvertFrom-Json
$kitstudioListenHost = if ($env:KITSTUDIO_HOST) { $env:KITSTUDIO_HOST } else { $config.host }
$port = if ($env:KITSTUDIO_PORT) { [int]$env:KITSTUDIO_PORT } else { [int]$config.port }
$kitstudioClientHost = if ($env:KITSTUDIO_CLIENT_HOST) { $env:KITSTUDIO_CLIENT_HOST } else { $kitstudioListenHost }
if ($kitstudioClientHost -eq "0.0.0.0") {
  $kitstudioClientHost = "127.0.0.1"
}

$baseUrl = "http://$kitstudioClientHost`:$port/"
$healthUrl = "${baseUrl}api/health"

$startedServer = $false
$serverProc = $null
$serverLogOut = $null
$serverLogErr = $null

try {
  $healthOk = Test-HttpOk -Url $healthUrl -TimeoutSec 1
  $attachProbeUrl = "${baseUrl}api/attach/history?channelId=__e2e_probe__&limit=1"
  $attachOk = $healthOk -and (Test-HttpOk -Url $attachProbeUrl -TimeoutSec 2)
  $packagesProbeUrl = "${baseUrl}api/kit-packages"
  $packagesOk = $healthOk -and (Test-HttpOk -Url $packagesProbeUrl -TimeoutSec 5)
  $delayProbeUrl = "${baseUrl}api/e2e/delay?ms=0"
  $delayOk = $healthOk -and (Test-HttpOk -Url $delayProbeUrl -TimeoutSec 5)

  if (-not $healthOk -or -not $attachOk -or -not $packagesOk -or -not $delayOk) {
    if ($healthOk -and (-not $attachOk -or -not $packagesOk -or -not $delayOk)) {
      $missing = @()
      if (-not $attachOk) { $missing += "attach" }
      if (-not $packagesOk) { $missing += "kit-packages" }
      if (-not $delayOk) { $missing += "e2e-delay" }
      $missingText = if ($missing.Count -gt 0) { $missing -join "+" } else { "unknown" }
      $details = @()
      if (-not $attachOk) { $details += $attachProbeUrl }
      if (-not $packagesOk) { $details += $packagesProbeUrl }
      if (-not $delayOk) { $details += $delayProbeUrl }
      $detailsText = if ($details.Count -gt 0) { $details -join "; " } else { "" }
      Write-Host "[kit-studio] e2e: existing server is healthy but missing endpoints ($missingText) ($detailsText) → restart" -ForegroundColor Yellow
      Stop-KitStudioServerOnPort -Port $port | Out-Null
    }

    $startedServer = $true
    New-Item -ItemType Directory -Force .\e2e\logs | Out-Null
    $serverLogOut = (Resolve-Path .\e2e\logs).Path + "\\kitstudio-server.out.log"
    $serverLogErr = (Resolve-Path .\e2e\logs).Path + "\\kitstudio-server.err.log"

    $env:KITSTUDIO_HOST = $kitstudioListenHost
    $env:KITSTUDIO_PORT = "$port"

    $serverProc = Start-Process -FilePath node -ArgumentList @(".\\src\\server.mjs") -WorkingDirectory $repoRoot -PassThru -RedirectStandardOutput $serverLogOut -RedirectStandardError $serverLogErr
    if (-not (Wait-HttpOk -Url $healthUrl -TimeoutSec 15)) {
      throw "kit-studio server did not become healthy in time: $healthUrl (see $serverLogOut / $serverLogErr)"
    }
  }

  $exe = Resolve-AgentBrowserExecutable
  if ($exe) {
    $env:AGENT_BROWSER_EXECUTABLE_PATH = $exe
  }
  if ($Headed) {
    $env:AGENT_BROWSER_HEADED = "true"
  }

  $sessionName = "kitstudio-e2e-runner"
  Repair-AgentBrowserSessionState -SessionName $sessionName
  $fixturePath = (Resolve-Path .\e2e\fixtures\hello.txt).Path
  $fixtureSize = (Get-Item -LiteralPath $fixturePath).Length
  $workspaceFixturePath = (Resolve-Path .\e2e\fixtures\workspace-sample.json).Path

  New-Item -ItemType Directory -Force .\e2e\screenshots | Out-Null
  $screenshotDir = (Resolve-Path .\e2e\screenshots).Path

  Get-ChildItem -LiteralPath $screenshotDir -Filter "kitstudio-e2e*.png" -ErrorAction SilentlyContinue | ForEach-Object {
    Remove-Item -LiteralPath $_.FullName -Force -ErrorAction SilentlyContinue
  }

  $shotHome = Join-Path $screenshotDir "kitstudio-e2e-01-home.png"
  $shotThemeDark = Join-Path $screenshotDir "kitstudio-e2e-00-theme-dark.png"
  $shotThemeLight = Join-Path $screenshotDir "kitstudio-e2e-00-theme-light.png"
  $shotRunnerControls = Join-Path $screenshotDir "kitstudio-e2e-00-runner-controls.png"
  $shotPackages = Join-Path $screenshotDir "kitstudio-e2e-01b-packages.png"
  $shotWorkspaceImport = Join-Path $screenshotDir "kitstudio-e2e-01c-workspace-import.png"
  $shotUpload = Join-Path $screenshotDir "kitstudio-e2e-02-file-upload-lab.png"
  $shotDelayTaskDebug = Join-Path $screenshotDir "kitstudio-e2e-02a-delay-task-detect.png"
  $shotTaskCancelDebug = Join-Path $screenshotDir "kitstudio-e2e-02aa-task-cancel-failed.png"
  $shotDevtoolsInspector = Join-Path $screenshotDir "kitstudio-e2e-02a-devtools-inspector.png"
  $shotDevtoolsStorage = Join-Path $screenshotDir "kitstudio-e2e-02b-devtools-storage.png"
  $shotDevtoolsNetwork = Join-Path $screenshotDir "kitstudio-e2e-02c-devtools-network.png"
  $shotDevtoolsFiles = Join-Path $screenshotDir "kitstudio-e2e-02d-devtools-files.png"
  $shotDevtoolsTasks = Join-Path $screenshotDir "kitstudio-e2e-02e-devtools-tasks.png"
  $shotSessionExport = Join-Path $screenshotDir "kitstudio-e2e-02f-session-export.png"
  $shotSessionImport = Join-Path $screenshotDir "kitstudio-e2e-02g-session-import.png"
  $shotWorkspaceExport = Join-Path $screenshotDir "kitstudio-e2e-02h-workspace-export.png"
  $shotTopbarActions = Join-Path $screenshotDir "kitstudio-e2e-02i-topbar-actions.png"
  $shotBridge = Join-Path $screenshotDir "kitstudio-e2e-03-bridge-debugger.png"
  $shotRemoteAttach = Join-Path $screenshotDir "kitstudio-e2e-03b-remote-attach.png"
  $shotRemoteAttachChannels = Join-Path $screenshotDir "kitstudio-e2e-03c-remote-attach-channels.png"
  $shotRemoteAttachPairCode = Join-Path $screenshotDir "kitstudio-e2e-03d-remote-attach-pair-code.png"
  $shotHooksObserve = Join-Path $screenshotDir "kitstudio-e2e-04-ime-hooks-observe.png"
  $shotHooksIntercept = Join-Path $screenshotDir "kitstudio-e2e-05-ime-hooks-intercept.png"
  $shotAnnotated = Join-Path $screenshotDir "kitstudio-e2e-99-annotated.png"
  $screenshotPath = Join-Path $screenshotDir "kitstudio-e2e.png"

  New-Item -ItemType Directory -Force .\e2e\tmp | Out-Null
  $tmpDir = (Resolve-Path .\e2e\tmp).Path
  $exportedSessionPath = Join-Path $tmpDir "kitstudio-session-export.json"
  $exportedWorkspacePath = Join-Path $tmpDir "kitstudio-workspace-export.json"

  function Invoke-AgentBrowser {
    param(
      [Parameter(Mandatory = $true)][string[]]$CommandArgs
    )

    function Quote-CmdArg {
      param([Parameter(Mandatory = $true)][string]$Value)
      if ($Value -match '[\s&|<>^"]') {
        return '"' + ($Value -replace '"', '""') + '"'
      }
      return $Value
    }

    New-Item -ItemType Directory -Force .\e2e\logs | Out-Null
    $logDir = (Resolve-Path .\e2e\logs).Path
    $runId = [Guid]::NewGuid().ToString("n")
    $stdoutPath = Join-Path $logDir "agent-browser.$runId.out.log"
    $stderrPath = Join-Path $logDir "agent-browser.$runId.err.log"

    $agentBrowserVersion = if ($env:KITSTUDIO_AGENT_BROWSER_VERSION) { $env:KITSTUDIO_AGENT_BROWSER_VERSION } else { "0.23.0" }
    $agentBrowserPackage = "agent-browser@$agentBrowserVersion"
    $tokens = @("npx", "--yes", $agentBrowserPackage, "--session", $sessionName) + $CommandArgs + @("--json")
    $cmd = ($tokens | ForEach-Object { Quote-CmdArg -Value $_ }) -join " "
    $cmdLine = "$cmd 1> `"$stdoutPath`" 2> `"$stderrPath`""

    $timeoutMs = 90000

    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = $env:ComSpec
    $psi.Arguments = "/d /s /c $cmdLine"
    $psi.WorkingDirectory = $repoRoot
    $psi.UseShellExecute = $false
    $psi.CreateNoWindow = $true

    $proc = New-Object System.Diagnostics.Process
    $proc.StartInfo = $psi
    $null = $proc.Start()

    if (-not $proc.WaitForExit($timeoutMs)) {
      try {
        $proc.Kill()
      } catch {
        # ignore
      }
      throw "agent-browser timed out after ${timeoutMs}ms (see $stdoutPath / $stderrPath)"
    }

    $exitCode = $proc.ExitCode
    $stdoutLines = @()
    $stderrLines = @()
    try { $stdoutLines = Get-Content -Encoding utf8 -LiteralPath $stdoutPath -ErrorAction SilentlyContinue } catch { $stdoutLines = @() }
    try { $stderrLines = Get-Content -Encoding utf8 -LiteralPath $stderrPath -ErrorAction SilentlyContinue } catch { $stderrLines = @() }
    $raw = @($stdoutLines + $stderrLines)

    if ($exitCode -ne 0) {
      $rawText = ($raw -join [Environment]::NewLine)
      $argsText = ($CommandArgs -join " ")
      throw "agent-browser failed (exitCode=$exitCode) args=[$argsText]: $rawText"
    }

    $jsonLine = $raw | Where-Object { $_ -match '^[\\[{]' } | Select-Object -Last 1
    if (-not $jsonLine) {
      $rawText = ($raw -join [Environment]::NewLine)
      throw "agent-browser did not return JSON: $rawText"
    }

    $parsed = $jsonLine | ConvertFrom-Json
    if (-not $parsed.success) {
      $argsText = ($CommandArgs -join " ")
      throw "agent-browser error args=[$argsText]: $($parsed.error)"
    }
    return $parsed.data
  }

  # Stabilize layout screenshots and reduce responsive breakpoint surprises.
  Invoke-AgentBrowser @("set", "viewport", "1600", "900") | Out-Null

  function Invoke-AgentBrowserEvalResult {
    param(
      [Parameter(Mandatory = $true)][string]$Script
    )
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($Script)
    $b64 = [Convert]::ToBase64String($bytes)
    return (Invoke-AgentBrowser @("eval", "-b", $b64)).result
  }

  function Wait-SessionReady {
    param(
      [int]$TimeoutSec = 20
    )
    $deadline = (Get-Date).AddSeconds($TimeoutSec)
    while ((Get-Date) -lt $deadline) {
      $sessionText = (Invoke-AgentBrowser @("get", "text", "#sessionId")).text
      if ($sessionText -and $sessionText -ne "-") {
        return $sessionText
      }
      Start-Sleep -Milliseconds 200
    }
    throw "KitStudio did not complete bridge.ready handshake in time (sessionId stays '-')"
  }

  function Wait-RemoteAttachConnected {
    param(
      [int]$TimeoutSec = 20
    )
    $deadline = (Get-Date).AddSeconds($TimeoutSec)
    while ((Get-Date) -lt $deadline) {
      $probe = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const status = document.querySelector('#remoteAttachStatus');
  const text = status ? (status.textContent || '').trim() : '';
  const disconnect = document.querySelector('#remoteDisconnectButton');
  return {
    statusText: text,
    disconnectDisabled: disconnect ? Boolean(disconnect.disabled) : true
  };
})()
"@
      $statusText = [string]$probe.statusText
      if ($statusText -like "已连接*" -or $statusText.Contains("已连接")) {
        return
      }
      if ($statusText -like "连接异常*" -or $statusText.Contains("连接异常")) {
        throw "Remote Attach connection error: $statusText"
      }
      Start-Sleep -Milliseconds 200
    }
    throw "Remote Attach did not connect in time (status=$statusText)"
  }

  function Wait-DialogClosed {
    param(
      [int]$TimeoutSec = 30
    )
    $deadline = (Get-Date).AddSeconds($TimeoutSec)
    while ((Get-Date) -lt $deadline) {
      $count = (Invoke-AgentBrowser @("get", "count", "#actionDialog[open]")).count
      if ([int]$count -eq 0) {
        return
      }
      Start-Sleep -Milliseconds 200
    }
    throw "files.pick dialog did not close in time"
  }

  function Clear-Filestore {
    $list = Invoke-RestMethod -Method Get -TimeoutSec 5 -Uri "${baseUrl}api/files"
    if ($list.ok -ne $true) {
      throw "GET /api/files failed"
    }
    foreach ($file in ($list.files | Where-Object { $_ -and $_.fileId })) {
      $fileId = [string]$file.fileId
      Invoke-RestMethod -Method Delete -TimeoutSec 5 -Uri "${baseUrl}api/files/$fileId" | Out-Null
    }
  }

  function Reset-EchoLast {
    Invoke-RestMethod -Method Delete -TimeoutSec 5 -Uri "${baseUrl}api/e2e/echo/last" | Out-Null
  }

  function Wait-EchoLastBytes {
    param(
      [Parameter(Mandatory = $true)][int]$BodyBytes,
      [int]$TimeoutSec = 30
    )
    $deadline = (Get-Date).AddSeconds($TimeoutSec)
    while ((Get-Date) -lt $deadline) {
      $resp = Invoke-RestMethod -Method Get -TimeoutSec 2 -Uri "${baseUrl}api/e2e/echo/last"
      if ($resp.ok -eq $true -and $resp.last -and [int]$resp.last.bodyBytes -eq $BodyBytes) {
        return $resp.last
      }
      Start-Sleep -Milliseconds 200
    }
    throw "echo endpoint did not receive expected bytes ($BodyBytes) in time"
  }

  # Reset server-side E2E state for deterministic checks.
  Write-Host "[kit-studio] e2e: reset filestore + echo state" -ForegroundColor Cyan
  Clear-Filestore
  Reset-EchoLast

  Write-Host "[kit-studio] e2e: open KitStudio" -ForegroundColor Cyan
  Invoke-AgentBrowser @("open", $baseUrl) | Out-Null
  Write-Host "[kit-studio] e2e: KitStudio loaded" -ForegroundColor Cyan
  Invoke-AgentBrowser @("wait", "#kitSelect") | Out-Null
  Invoke-AgentBrowser @("wait", "#runnerPresetSelect") | Out-Null
  Invoke-AgentBrowser @("wait", "#themeSelect") | Out-Null
  Invoke-AgentBrowser @("wait", "#runnerScaleSelect") | Out-Null
  Invoke-AgentBrowser @("wait", "#keyboardMockSelect") | Out-Null

  # Ensure persistent UI preferences don't break deterministic E2E flows.
  $null = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  try { localStorage.removeItem('kitstudio.remoteAttach.token'); } catch {}
  try { localStorage.removeItem('kitstudio.remoteAttach.channelId'); } catch {}
  try {
    const tokenInput = document.querySelector('#remoteTokenInput');
    if (tokenInput) {
      tokenInput.value = '';
      tokenInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  } catch {}
  try {
    const channelInput = document.querySelector('#remoteChannelInput');
    if (channelInput) {
      channelInput.value = '';
      channelInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
  } catch {}
  return true;
})()
"@

  Invoke-AgentBrowser @("select", "#themeSelect", "system") | Out-Null
  Invoke-AgentBrowser @("select", "#runnerPresetSelect", "ime-panel") | Out-Null
  Invoke-AgentBrowser @("select", "#runnerScaleSelect", "0.8") | Out-Null
  Invoke-AgentBrowser @("select", "#keyboardMockSelect", "off") | Out-Null
  Write-Host "[kit-studio] e2e: kit selector ready" -ForegroundColor Cyan

  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotHome) | Out-Null

  # Visual: theme toggles (Light/Dark/System).
  Write-Host "[kit-studio] e2e: theme dark/light" -ForegroundColor Cyan
  Invoke-AgentBrowser @("select", "#themeSelect", "dark") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("screenshot", $shotThemeDark) | Out-Null
  Invoke-AgentBrowser @("select", "#themeSelect", "light") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("screenshot", $shotThemeLight) | Out-Null
  Invoke-AgentBrowser @("select", "#themeSelect", "system") | Out-Null

  # Visual: runner viewport presets + scale + keyboard mock.
  Write-Host "[kit-studio] e2e: runner controls" -ForegroundColor Cyan
  Invoke-AgentBrowser @("select", "#runnerPresetSelect", "ime-inline") | Out-Null
  Invoke-AgentBrowser @("select", "#runnerScaleSelect", "0.9") | Out-Null
  Invoke-AgentBrowser @("select", "#keyboardMockSelect", "280") | Out-Null
  Start-Sleep -Milliseconds 250
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotRunnerControls) | Out-Null
  Invoke-AgentBrowser @("select", "#runnerPresetSelect", "ime-panel") | Out-Null
  Invoke-AgentBrowser @("select", "#runnerScaleSelect", "0.8") | Out-Null
  Invoke-AgentBrowser @("select", "#keyboardMockSelect", "off") | Out-Null

  Write-Host "[kit-studio] e2e: import workspace snapshot" -ForegroundColor Cyan
  Invoke-AgentBrowser @("upload", "#importWorkspaceFile", $workspaceFixturePath) | Out-Null
  Invoke-AgentBrowser @("wait", "iframe#kitFrame[src*='file-upload-lab']") | Out-Null
  Start-Sleep -Milliseconds 400
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotWorkspaceImport) | Out-Null

  Write-Host "[kit-studio] e2e: packages ready" -ForegroundColor Cyan
  Invoke-AgentBrowser @("scrollintoview", "#packagesList") | Out-Null
  Invoke-AgentBrowser @("click", "#packagesRefreshButton") | Out-Null
  Start-Sleep -Milliseconds 200
  $deadline = (Get-Date).AddSeconds(30)
  $packagesReady = $false
  while ((Get-Date) -lt $deadline) {
    $count = (Invoke-AgentBrowser @("get", "count", "#packagesList [data-package-action='copy-zip']")).count
    if ([int]$count -gt 0) {
      $packagesReady = $true
      break
    }
    Start-Sleep -Milliseconds 250
  }
  if (-not $packagesReady) {
    throw "packages list did not load"
  }

  # Use copy actions (may rely on clipboard permissions in headless).
  Invoke-AgentBrowser @("click", "#packagesCopyCatalogUrlButton") | Out-Null
  Start-Sleep -Milliseconds 250
  Invoke-AgentBrowser @("fill", "#packagesFilterInput", "bridge-debugger") | Out-Null
  Start-Sleep -Milliseconds 250
  $bridgeZipCount = (Invoke-AgentBrowser @("get", "count", "#packagesList [data-package-action='copy-zip'][data-kit-id='bridge-debugger']")).count
  if ([int]$bridgeZipCount -gt 0) {
    Invoke-AgentBrowser @("click", "#packagesList [data-package-action='copy-zip'][data-kit-id='bridge-debugger']") | Out-Null
    Start-Sleep -Milliseconds 200
  }
  $null = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const input = document.querySelector('#packagesFilterInput');
  if (!input) return false;
  input.value = '';
  input.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
})()
"@
  Invoke-AgentBrowser @("screenshot", $shotPackages) | Out-Null

  Write-Host "[kit-studio] e2e: open kit file-upload-lab" -ForegroundColor Cyan
  Invoke-AgentBrowser @("select", "#kitSelect", "file-upload-lab") | Out-Null
  Invoke-AgentBrowser @("click", "#openKitButton") | Out-Null
  Invoke-AgentBrowser @("wait", "iframe#kitFrame[src*='file-upload-lab']") | Out-Null
  Write-Host "[kit-studio] e2e: kit iframe loaded" -ForegroundColor Cyan
  $null = Wait-SessionReady
  Write-Host "[kit-studio] e2e: bridge.ready handshake complete" -ForegroundColor Cyan

  # Use Permissions + Context controls (host side).
  Write-Host "[kit-studio] e2e: permissions/context controls" -ForegroundColor Cyan
  $deadline = (Get-Date).AddSeconds(15)
  $permissionsReady = $false
  while ((Get-Date) -lt $deadline) {
    $count = (Invoke-AgentBrowser @("get", "count", "#permissionsList input[type='checkbox']")).count
    if ([int]$count -gt 0) {
      $permissionsReady = $true
      break
    }
    Start-Sleep -Milliseconds 200
  }
  if (-not $permissionsReady) {
    throw "permissions list did not populate after bridge.ready"
  }

  Invoke-AgentBrowser @("click", "#revokeAllButton") | Out-Null
  Invoke-AgentBrowser @("click", "#syncPermissionsButton") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("click", "#grantAllButton") | Out-Null
  Invoke-AgentBrowser @("click", "#syncPermissionsButton") | Out-Null

  $contextJson = @{
    sourceMessage = "e2e: hello world"
    selectedText = "e2e_selected"
    sourcePackage = "kitstudio-e2e"
  } | ConvertTo-Json -Depth 5 -Compress
  Invoke-AgentBrowser @("fill", "#contextEditor", $contextJson) | Out-Null
  Invoke-AgentBrowser @("click", "#syncContextButton") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("click", "#resetContextButton") | Out-Null

  Write-Host "[kit-studio] e2e: ensure kit UI ready" -ForegroundColor Cyan
  $deadline = (Get-Date).AddSeconds(20)
  $ready = $false
  while ((Get-Date) -lt $deadline) {
    $ready = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  return Boolean(doc && doc.querySelector('#pickFileButton'));
})()
"@
    if ($ready) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $ready) {
    throw "kit iframe did not become ready in time (#pickFileButton missing)"
  }

  $heading = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const h = doc && doc.querySelector('h1');
  return h ? h.textContent.trim() : null;
})()
"@
  if ($heading -ne "File Upload Lab") {
    throw "unexpected kit heading: '$heading'"
  }

  # Exercise kit actions that hit host APIs: settings.open + storage.get/set.
  Write-Host "[kit-studio] e2e: settings.open + storage.get/set" -ForegroundColor Cyan
  $clickedOpenSettings = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#openSettingsButton');
  if (!btn) return false;
  btn.click();
  return true;
})()
"@
  if (-not $clickedOpenSettings) {
    throw "openSettingsButton not found in kit iframe"
  }

  $clickedSaveSettings = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#saveSettingsButton');
  if (!btn) return false;
  btn.click();
  return true;
})()
"@
  if (-not $clickedSaveSettings) {
    throw "saveSettingsButton not found in kit iframe"
  }
  $deadline = (Get-Date).AddSeconds(10)
  $savedOk = $false
  while ((Get-Date) -lt $deadline) {
    $savedOk = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const log = doc && doc.querySelector('#logOutput');
  const text = log ? (log.textContent || '') : '';
  return text.includes('saved storage settings');
})()
"@
    if ($savedOk) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $savedOk) {
    throw "saveSettings did not complete in time"
  }

  $clickedLoadSettings = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#loadSettingsButton');
  if (!btn) return false;
  btn.click();
  return true;
})()
"@
  if (-not $clickedLoadSettings) {
    throw "loadSettingsButton not found in kit iframe"
  }
  $deadline = (Get-Date).AddSeconds(10)
  $loadedOk = $false
  while ((Get-Date) -lt $deadline) {
    $loadedOk = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const log = doc && doc.querySelector('#logOutput');
  const text = log ? (log.textContent || '') : '';
  return text.includes('loaded storage settings');
})()
"@
    if ($loadedOk) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $loadedOk) {
    throw "loadSettings did not complete in time"
  }

  # files.pick flow: click kit button -> confirm host dialog -> upload fixture -> wait dialog closes.
  Write-Host "[kit-studio] e2e: files.pick -> upload fixture" -ForegroundColor Cyan
  $clickedPick = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#pickFileButton');
  if (!btn) return false;
  btn.click();
  return true;
})()
"@
  if (-not $clickedPick) {
    throw "pickFileButton not found in kit iframe"
  }
  Invoke-AgentBrowser @("wait", "#actionDialog[open]") | Out-Null
  Invoke-AgentBrowser @("click", "#actionDialogConfirm") | Out-Null
  Invoke-AgentBrowser @("upload", "#hostFilesInput", $fixturePath) | Out-Null
  Wait-DialogClosed

  # Ensure fixture uploaded into FileStore (host side) with correct size.
  $filesAfterPick = Invoke-RestMethod -Method Get -TimeoutSec 5 -Uri "${baseUrl}api/files"
  if ($filesAfterPick.ok -ne $true -or -not $filesAfterPick.files -or $filesAfterPick.files.Count -lt 1) {
    throw "files.pick did not upload any file into /api/files"
  }
  $picked = $filesAfterPick.files | Where-Object { $_ -and $_.sizeBytes -eq $fixtureSize } | Select-Object -First 1
  if (-not $picked) {
    throw "files.pick uploaded files, but none matched fixture size ($fixtureSize bytes)"
  }

  # network.fetch bodyRef flow: fill URL, click upload, then assert echo received exact bytes.
  Write-Host "[kit-studio] e2e: network.fetch(bodyRef) -> /api/e2e/echo" -ForegroundColor Cyan
  Reset-EchoLast
  $uploadUrl = "${baseUrl}api/e2e/echo"
  $uploadUrlJson = $uploadUrl | ConvertTo-Json -Compress
  $setUploadUrl = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const input = doc && doc.querySelector('#uploadUrlInput');
  if (!input) return false;
  input.value = $uploadUrlJson;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
})()
"@
  if (-not $setUploadUrl) {
    throw "uploadUrlInput not found in kit iframe"
  }

  $clickedUpload = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#uploadButton');
  if (!btn) return false;
  btn.click();
  return true;
})()
"@
  if (-not $clickedUpload) {
    throw "uploadButton not found in kit iframe"
  }
  $null = Wait-EchoLastBytes -BodyBytes $fixtureSize -TimeoutSec 30

  # DevTools evidence: Network/Tasks should have at least one record.
  Invoke-AgentBrowser @("click", "#tab-network") | Out-Null
  $netCount = (Invoke-AgentBrowser @("get", "count", "#networkList .network-item")).count
  if ([int]$netCount -lt 1) {
    throw "DevTools Network panel has no records"
  }

  Invoke-AgentBrowser @("click", "#tab-tasks") | Out-Null
  $taskCount = (Invoke-AgentBrowser @("get", "count", "#tasksList .tasks-item")).count
  if ([int]$taskCount -lt 1) {
    throw "DevTools Tasks panel has no records"
  }

  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotUpload) | Out-Null

  # task.cancel flow: start a slow network.fetch then cancel it from the kit iframe.
  Write-Host "[kit-studio] e2e: task.cancel aborts network.fetch" -ForegroundColor Cyan
  $delayUrl = "${baseUrl}api/e2e/delay?ms=20000"
  $delayUrlJson = $delayUrl | ConvertTo-Json -Compress
  $setDelayUrl = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const input = doc && doc.querySelector('#uploadUrlInput');
  if (!input) return false;
  input.value = $delayUrlJson;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
})()
"@
  if (-not $setDelayUrl) {
    throw "uploadUrlInput not found for delay endpoint"
  }
  $actualDelayUrl = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const input = doc && doc.querySelector('#uploadUrlInput');
  return input ? (input.value || '') : '';
})()
"@
  if ($actualDelayUrl -ne $delayUrl) {
    throw "delay endpoint URL not applied (expected=$delayUrl actual=$actualDelayUrl)"
  }

  $clickedDelayUpload = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#uploadButton');
  if (!btn) return false;
  btn.click();
  return true;
})()
"@
  if (-not $clickedDelayUpload) {
    throw "uploadButton not found for delay endpoint"
  }

  # Find the network.fetch record in DevTools Network list for delayUrl and grab its taskId.
  $deadline = (Get-Date).AddSeconds(12)
  $delayTaskId = ""
  while ((Get-Date) -lt $deadline) {
    $detailsText = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const wantedUrl = $delayUrlJson;
  const items = Array.from(document.querySelectorAll('#networkList .network-item'));
  const match = items.find((item) => {
    const key = item.querySelector('.key');
    const text = key ? (key.textContent || '') : '';
    return Boolean(wantedUrl) && text.includes(wantedUrl);
  });
  if (!match) return '';
  match.click();
  const details = document.querySelector('#networkDetails');
  return details ? (details.textContent || '') : '';
})()
"@
    if ($detailsText) {
      try {
        $record = $detailsText | ConvertFrom-Json
      } catch {
        $record = $null
      }
      if ($record -and $record.taskId) {
        $delayTaskId = [string]$record.taskId
        break
      }
    }
    Start-Sleep -Milliseconds 200
  }
  if (-not $delayTaskId) {
    $networkDump = Invoke-AgentBrowserEvalResult -Script @"
(() => Array.from(document.querySelectorAll('#networkList .network-item')).slice(0, 8).map((el) => {
  const key = el ? (el.querySelector('.key')?.textContent || '') : '';
  const meta = el ? (el.querySelector('.meta')?.textContent || '') : '';
  return { key: key.trim(), status: meta.trim() };
}))()
"@
    $dumpJson = $networkDump | ConvertTo-Json -Compress
    Invoke-AgentBrowser @("screenshot", $shotDelayTaskDebug) | Out-Null
    throw "delay network.fetch record did not appear in Network panel (network=$dumpJson)"
  }

  $delayTaskIdJson = $delayTaskId | ConvertTo-Json -Compress
  $deadline = (Get-Date).AddSeconds(6)
  $delayTaskStatus = ""
  while ((Get-Date) -lt $deadline) {
    $delayTaskStatus = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const taskId = $delayTaskIdJson;
  const meta = document.querySelector('#tasksList .tasks-item[data-id=\"' + taskId + '\"] .meta');
  return meta ? (meta.textContent || '').trim() : '';
})()
"@
    if ($delayTaskStatus) { break }
    Start-Sleep -Milliseconds 150
  }

  if (-not $delayTaskStatus) {
    Invoke-AgentBrowser @("screenshot", $shotDelayTaskDebug) | Out-Null
    throw "delay taskId not found in Tasks panel (taskId=$delayTaskId)"
  }

  if ($delayTaskStatus -ne "running" -and $delayTaskStatus -ne "queued" -and $delayTaskStatus -ne "canceling") {
    $echoLast = $null
    try {
      $echoLast = Invoke-RestMethod -Method Get -TimeoutSec 5 -Uri "${baseUrl}api/e2e/echo/last"
    } catch {
      $echoLast = $null
    }
    $echoLastJson = if ($echoLast) { $echoLast | ConvertTo-Json -Compress } else { "" }
    throw "delay network.fetch task not cancellable state (taskId=$delayTaskId status=$delayTaskStatus echoLast=$echoLastJson)"
  }

  # Trigger task.cancel from inside kit iframe (uses injected FunctionKitHost.postMessage).
  $deadline = (Get-Date).AddSeconds(6)
  $clickedCancel = $false
  while ((Get-Date) -lt $deadline) {
    $clickedCancel = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#cancelTaskButton');
  if (!btn || btn.disabled) return false;
  btn.click();
  return true;
})()
"@
    if ($clickedCancel) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $clickedCancel) {
    throw "cancelTaskButton not clickable in kit iframe"
  }

  # Wait until task becomes canceled (host abort controller → network.fetch catches AbortError).
  $deadline = (Get-Date).AddSeconds(15)
  $canceledOk = $false
  $sawCanceling = $false
  $lastStatus = ""
  while ((Get-Date) -lt $deadline) {
    $lastStatus = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const taskId = $delayTaskIdJson;
  const item = document.querySelector('#tasksList .tasks-item[data-id="' + taskId + '"] .meta');
  return item ? (item.textContent || '').trim() : '';
})()
"@
    if ($lastStatus -eq "canceling") { $sawCanceling = $true }
    if ($lastStatus -eq "canceled") { $canceledOk = $true; break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $canceledOk) {
    $taskDetailsText = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const taskId = $delayTaskIdJson;
  const item = document.querySelector('#tasksList .tasks-item[data-id=\"' + taskId + '\"]');
  if (item) item.click();
  const details = document.querySelector('#tasksDetails');
  return details ? (details.textContent || '') : '';
})()
"@
    $taskDetailsJson = ""
    try {
      if ($taskDetailsText) {
        $taskDetailsJson = ($taskDetailsText | ConvertFrom-Json | ConvertTo-Json -Compress)
      }
    } catch {
      $taskDetailsJson = ""
    }

    $echoLast = $null
    try {
      $echoLast = Invoke-RestMethod -Method Get -TimeoutSec 5 -Uri "${baseUrl}api/e2e/echo/last"
    } catch {
      $echoLast = $null
    }
    $echoLastJson = if ($echoLast) { $echoLast | ConvertTo-Json -Compress } else { "" }

    $cancelLogProbe = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const types = Array.from(document.querySelectorAll('#logList .log-item .type'))
    .slice(0, 60)
    .map((el) => (el.textContent || '').trim())
    .filter(Boolean);
  return {
    hasCancel: types.includes('task.cancel'),
    hasAck: types.includes('task.cancel.ack'),
    head: types.slice(0, 12)
  };
})()
"@
    $cancelLogJson = $cancelLogProbe | ConvertTo-Json -Compress

    Invoke-AgentBrowser @("screenshot", $shotTaskCancelDebug) | Out-Null
    throw "task.cancel did not cancel network.fetch in time (taskId=$delayTaskId lastStatus=$lastStatus sawCanceling=$sawCanceling log=$cancelLogJson task=$taskDetailsJson echoLast=$echoLastJson)"
  }

  # DevTools: exercise Inspector filters + thread view.
  Invoke-AgentBrowser @("click", "#tab-inspector") | Out-Null
  Invoke-AgentBrowser @("fill", "#logFilterInput", "network.fetch") | Out-Null
  Invoke-AgentBrowser @("check", "#threadByReplyToCheckbox") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotDevtoolsInspector) | Out-Null
  $null = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const input = document.querySelector('#logFilterInput');
  if (!input) return false;
  input.value = '';
  input.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
})()
"@
  Invoke-AgentBrowser @("uncheck", "#threadByReplyToCheckbox") | Out-Null

  # DevTools: Storage create/edit/delete.
  Invoke-AgentBrowser @("click", "#tab-storage") | Out-Null
  Invoke-AgentBrowser @("fill", "#storageNewKeyInput", "e2e.key") | Out-Null
  Invoke-AgentBrowser @("click", "#storageCreateKeyButton") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("fill", "#storageValueEditor", '{"ok":true,"n":1}') | Out-Null
  Invoke-AgentBrowser @("click", "#storageSaveValueButton") | Out-Null
  Invoke-AgentBrowser @("click", "#storagePushSyncButton") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotDevtoolsStorage) | Out-Null
  $null = Invoke-AgentBrowserEvalResult -Script "(() => { window.confirm = () => true; return true; })()"
  Invoke-AgentBrowser @("click", "#storageDeleteKeyButton") | Out-Null

  # DevTools: Network select + clear.
  Invoke-AgentBrowser @("click", "#tab-network") | Out-Null
  Invoke-AgentBrowser @("click", "#networkList .network-item") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotDevtoolsNetwork) | Out-Null
  Invoke-AgentBrowser @("click", "#networkClearButton") | Out-Null
  $netCountAfterClear = (Invoke-AgentBrowser @("get", "count", "#networkList .network-item")).count
  if ([int]$netCountAfterClear -ne 0) {
    throw "network.clear did not clear Network list"
  }

  # DevTools: Files refresh + upload to FileStore.
  Invoke-AgentBrowser @("click", "#tab-files") | Out-Null
  Invoke-AgentBrowser @("click", "#filesRefreshButton") | Out-Null
  $deadline = (Get-Date).AddSeconds(10)
  $filesReady = $false
  while ((Get-Date) -lt $deadline) {
    $count = (Invoke-AgentBrowser @("get", "count", "#filesList .files-item")).count
    if ([int]$count -gt 0) {
      $filesReady = $true
      break
    }
    Start-Sleep -Milliseconds 200
  }
  if (-not $filesReady) {
    throw "Files panel did not list filestore entries"
  }
  Invoke-AgentBrowser @("click", "#filesList .files-item") | Out-Null
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotDevtoolsFiles) | Out-Null

  Invoke-AgentBrowser @("click", "#filesUploadButton") | Out-Null
  Invoke-AgentBrowser @("upload", "#hostFilesInput", $fixturePath) | Out-Null
  Start-Sleep -Milliseconds 800

  # DevTools: Tasks selection + clear.
  Invoke-AgentBrowser @("click", "#tab-tasks") | Out-Null
  Invoke-AgentBrowser @("click", "#tasksSyncButton") | Out-Null
  Start-Sleep -Milliseconds 200
  $taskCountNow = (Invoke-AgentBrowser @("get", "count", "#tasksList .tasks-item")).count
  if ([int]$taskCountNow -lt 1) {
    throw "Tasks panel unexpectedly empty before clear"
  }
  Invoke-AgentBrowser @("click", "#tasksList .tasks-item") | Out-Null
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotDevtoolsTasks) | Out-Null
  Invoke-AgentBrowser @("click", "#tasksClearButton") | Out-Null
  $taskCountAfterClear = (Invoke-AgentBrowser @("get", "count", "#tasksList .tasks-item")).count
  if ([int]$taskCountAfterClear -ne 0) {
    throw "tasks.clear did not clear Tasks list"
  }

  Write-Host "[kit-studio] e2e: open kit bridge-debugger" -ForegroundColor Cyan
  Invoke-AgentBrowser @("select", "#kitSelect", "bridge-debugger") | Out-Null
  Invoke-AgentBrowser @("click", "#openKitButton") | Out-Null
  Invoke-AgentBrowser @("wait", "iframe#kitFrame[src*='bridge-debugger']") | Out-Null
  $null = Wait-SessionReady

  # Remote Attach bridge: connect to the current session channel and inject a host->ui envelope.
  Write-Host "[kit-studio] e2e: remote attach bridge inject" -ForegroundColor Cyan
  $channel = (Invoke-AgentBrowser @("get", "text", "#sessionChannel")).text
  if (-not $channel -or $channel -eq "-") {
    throw "sessionChannel missing for remote attach"
  }

  Invoke-AgentBrowser @("scrollintoview", "#remoteChannelInput") | Out-Null

  $channelJson = $channel | ConvertTo-Json -Compress
  $setRemoteChannel = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const input = document.querySelector('#remoteChannelInput');
  if (!input) return false;
  input.value = $channelJson;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
})()
"@
  if (-not $setRemoteChannel) {
    throw "remoteChannelInput not found"
  }

  Invoke-AgentBrowser @("select", "#remoteModeSelect", "bridge") | Out-Null

  Invoke-AgentBrowser @("scrollintoview", "#remoteConnectButton") | Out-Null
  Invoke-AgentBrowser @("click", "#remoteConnectButton") | Out-Null
  Wait-RemoteAttachConnected

  $remoteText = "hello-from-remote"
  $attachPayload = @{
    channelId = $channel
    direction = "host->ui"
    origin = "e2e"
    envelope = @{
      version = "1.0.0"
      messageId = "e2e-remote-binding-invoke"
      kitId = "bridge-debugger"
      surface = "panel"
      source = "host-adapter"
      target = "function-kit-ui"
      type = "binding.invoke"
      payload = @{
        trigger = "remote.attach"
        binding = @{
          id = "clipboard.text"
          title = "Clipboard Text (Remote)"
        }
        clipboardText = $remoteText
        context = @{
          selectedText = "remote_selected"
          sourcePackage = "remote_e2e"
        }
      }
    }
  } | ConvertTo-Json -Depth 20 -Compress

  Invoke-RestMethod -Method Post -TimeoutSec 5 -Uri "${baseUrl}api/attach/envelope" -ContentType "application/json" -Body $attachPayload | Out-Null

  $deadline = (Get-Date).AddSeconds(15)
  $remoteInjected = $false
  while ((Get-Date) -lt $deadline) {
    $remoteInjected = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const v = doc && doc.querySelector('#bindingClipboardText');
  const t = v ? (v.textContent || '').trim() : '';
  return t.includes($($remoteText | ConvertTo-Json -Compress));
})()
"@
    if ($remoteInjected) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $remoteInjected) {
    throw "remote attach injection did not update bindingClipboardText"
  }

  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotRemoteAttach) | Out-Null

  # Remote Attach Channels list (visual): open advanced, filter, and screenshot.
  Invoke-AgentBrowser @("scrollintoview", "#remoteAttachAdvanced") | Out-Null
  Invoke-AgentBrowser @("click", "#remoteAttachAdvanced summary") | Out-Null

  $deadline = (Get-Date).AddSeconds(12)
  $channelsReady = $false
  while ((Get-Date) -lt $deadline) {
    $count = (Invoke-AgentBrowser @("get", "count", "#remoteChannelsList [data-remote-channel]")).count
    if ([int]$count -gt 0) {
      $channelsReady = $true
      break
    }
    Start-Sleep -Milliseconds 200
  }
  if (-not $channelsReady) {
    throw "Remote Attach channels list did not load"
  }

  Invoke-AgentBrowser @("fill", "#remoteChannelsFilterInput", "bridge-debugger") | Out-Null
  Start-Sleep -Milliseconds 200
  Invoke-AgentBrowser @("screenshot", $shotRemoteAttachChannels) | Out-Null

  # Remote Attach Pair Code (visual): generate a one-time code and screenshot.
  Write-Host "[kit-studio] e2e: remote attach pair code" -ForegroundColor Cyan
  Invoke-AgentBrowser @("scrollintoview", "#remoteGeneratePairCodeButton") | Out-Null
  Invoke-AgentBrowser @("click", "#remoteGeneratePairCodeButton") | Out-Null

  $deadline = (Get-Date).AddSeconds(12)
  $pairCodeReady = $false
  while ((Get-Date) -lt $deadline) {
    $value = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const input = document.querySelector('#remotePairCodeInput');
  return input ? (input.value || '').trim() : '';
})()
"@
    if ($value -match '^KS-[A-Z2-7]{8}$') {
      $pairCodeReady = $true
      break
    }
    Start-Sleep -Milliseconds 150
  }
  if (-not $pairCodeReady) {
    throw "Remote Attach pair code did not appear"
  }

  Invoke-AgentBrowser @("screenshot", $shotRemoteAttachPairCode) | Out-Null

  Write-Host "[kit-studio] e2e: simulate binding.invoke" -ForegroundColor Cyan
  Invoke-AgentBrowser @("scrollintoview", "#simulateBindingInvokeButton") | Out-Null
  Invoke-AgentBrowser @("click", "#simulateBindingInvokeButton") | Out-Null

  $deadline = (Get-Date).AddSeconds(15)
  $bindingOk = $false
  while ((Get-Date) -lt $deadline) {
    $bindingOk = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const v = doc && doc.querySelector('#bindingClipboardText');
  const t = v ? (v.textContent || '').trim() : '';
  return Boolean(t && t !== '-');
})()
"@
    if ($bindingOk) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $bindingOk) {
    throw "bridge-debugger did not receive binding.invoke (bindingClipboardText stays '-')"
  }

  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotBridge) | Out-Null

  Write-Host "[kit-studio] e2e: open kit ime-hooks" -ForegroundColor Cyan
  Invoke-AgentBrowser @("select", "#kitSelect", "ime-hooks") | Out-Null
  Invoke-AgentBrowser @("click", "#openKitButton") | Out-Null
  Invoke-AgentBrowser @("wait", "iframe#kitFrame[src*='ime-hooks']") | Out-Null
  $null = Wait-SessionReady

  Write-Host "[kit-studio] e2e: start observe + push target input change" -ForegroundColor Cyan
  $ready = $false
  $deadline = (Get-Date).AddSeconds(20)
  while ((Get-Date) -lt $deadline) {
    $ready = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  return Boolean(doc && doc.querySelector('#startObserveButton'));
})()
"@
    if ($ready) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $ready) {
    throw "ime-hooks iframe did not become ready (#startObserveButton missing)"
  }

  $clickedObserve = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#startObserveButton');
  if (!btn) return false;
  btn.click();
  return true;
})()
"@
  if (-not $clickedObserve) {
    throw "startObserveButton not found in ime-hooks iframe"
  }

  $setTarget = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const ta = document.querySelector('#targetInput');
  if (!ta) return false;
  ta.value = 'hello-from-e2e';
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
})()
"@
  if (-not $setTarget) {
    throw "failed to set #targetInput"
  }

  $deadline = (Get-Date).AddSeconds(15)
  $observeMetaOk = $false
  while ((Get-Date) -lt $deadline) {
    $observeMetaOk = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const meta = doc && doc.querySelector('#contextMeta');
  const text = meta ? (meta.textContent || '') : '';
  return text.includes('observe=bestEffort') || text.includes('input.observe.best_effort');
})()
"@
    if ($observeMetaOk) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $observeMetaOk) {
    throw "ime-hooks did not receive observe meta in contextMeta"
  }

  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotHooksObserve) | Out-Null

  Write-Host "[kit-studio] e2e: register intercept + simulate intent" -ForegroundColor Cyan
  $clickedInterceptTab = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const tab = doc && doc.querySelector('.tab[data-view-trigger=\"intercept\"]');
  if (!tab) return false;
  tab.click();
  return true;
})()
"@
  if (-not $clickedInterceptTab) {
    throw "ime-hooks intercept tab not found"
  }

  $clickedRegister = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#registerInterceptButton');
  if (!btn) return false;
  btn.click();
  return true;
})()
"@
  if (-not $clickedRegister) {
    throw "ime-hooks registerInterceptButton not found"
  }

  $deadline = (Get-Date).AddSeconds(15)
  $registered = $false
  while ((Get-Date) -lt $deadline) {
    $registered = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const badge = doc && doc.querySelector('#interceptBadge');
  const cls = badge ? (badge.className || '') : '';
  return cls.includes('badge--warning');
})()
"@
    if ($registered) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $registered) {
    throw "ime-hooks intercept did not become registered in time"
  }

  $before = (Invoke-AgentBrowser @("get", "value", "#targetInput")).value
  $beforeLen = if ($before) { $before.Length } else { 0 }

  Invoke-AgentBrowser @("scrollintoview", "#simulateImeIntentButton") | Out-Null
  Invoke-AgentBrowser @("click", "#simulateImeIntentButton") | Out-Null

  $deadline = (Get-Date).AddSeconds(15)
  $decisionOk = $false
  while ((Get-Date) -lt $deadline) {
    $decisionOk = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const badge = doc && doc.querySelector('#lastDecisionBadge');
  const cls = badge ? (badge.className || '') : '';
  return Boolean(cls) && !cls.includes('badge--muted');
})()
"@
    if ($decisionOk) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $decisionOk) {
    throw "ime-hooks did not render intercept decision in time"
  }

  $after = (Invoke-AgentBrowser @("get", "value", "#targetInput")).value
  $afterLen = if ($after) { $after.Length } else { 0 }
  if ($afterLen -le $beforeLen) {
    throw "simulate intent did not apply to targetInput (length did not increase)"
  }

  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotHooksIntercept) | Out-Null

  # Topbar actions: export session/workspace, clear log, reload kit, import session.
  Write-Host "[kit-studio] e2e: topbar export/import + reload" -ForegroundColor Cyan
  $null = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  if (!window.__kitstudioE2E) window.__kitstudioE2E = {};
  window.__kitstudioE2E.downloads = [];
  if (window.__kitstudioE2E._downloadCaptureInstalled === true) return true;
  window.__kitstudioE2E._downloadCaptureInstalled = true;

  const OriginalBlob = window.Blob;
  try {
    window.Blob = function (parts, options) {
      try {
        const type = options && typeof options.type === 'string' ? options.type : '';
        if (type.includes('application/json') && parts && parts.length && typeof parts[0] === 'string') {
          window.__kitstudioE2E.downloads.push({ type, text: parts[0], at: Date.now() });
        }
      } catch {}
      return new OriginalBlob(parts, options);
    };
    window.Blob.prototype = OriginalBlob.prototype;
  } catch {}

  try {
    if (window.__kitstudioE2E._anchorClickPatched !== true) {
      HTMLAnchorElement.prototype.click = function () { return; };
      window.__kitstudioE2E._anchorClickPatched = true;
    }
  } catch {}

  return true;
})()
"@

  Invoke-AgentBrowser @("click", "#exportSessionButton") | Out-Null
  Start-Sleep -Milliseconds 300
  Invoke-AgentBrowser @("screenshot", $shotSessionExport) | Out-Null

  $sessionB64 = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const downloads = window.__kitstudioE2E && Array.isArray(window.__kitstudioE2E.downloads) ? window.__kitstudioE2E.downloads : [];
  const last = downloads[downloads.length - 1];
  if (!last || typeof last.text !== 'string') return '';
  const bytes = new TextEncoder().encode(last.text);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
})()
"@
  if (-not $sessionB64) {
    throw "exportSession did not produce a downloadable JSON blob"
  }

  $sessionText = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([string]$sessionB64))
  Set-Content -Encoding utf8 -LiteralPath $exportedSessionPath -Value $sessionText
  $sessionJson = $sessionText | ConvertFrom-Json
  if ($sessionJson.kind -ne "kitstudio.session" -or [int]$sessionJson.version -ne 1) {
    throw "exportSession JSON invalid kind/version"
  }

  # Clear inspector log and ensure it's empty.
  Invoke-AgentBrowser @("click", "#clearLogButton") | Out-Null
  Start-Sleep -Milliseconds 200
  $logCountAfterClear = (Invoke-AgentBrowser @("get", "count", "#logList .log-item")).count
  if ([int]$logCountAfterClear -ne 0) {
    throw "clearLogButton did not clear inspector log"
  }

  # Reload current kit (sessionId should change).
  $sessionIdBeforeReload = (Invoke-AgentBrowser @("get", "text", "#sessionId")).text
  Invoke-AgentBrowser @("click", "#reloadKitButton") | Out-Null
  $null = Wait-SessionReady
  $sessionIdAfterReload = (Invoke-AgentBrowser @("get", "text", "#sessionId")).text
  if ($sessionIdBeforeReload -and $sessionIdAfterReload -and $sessionIdBeforeReload -eq $sessionIdAfterReload) {
    throw "reloadKitButton did not change sessionId"
  }
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotTopbarActions) | Out-Null

  # Export workspace (no token confirm expected because we cleared token at start).
  $null = Invoke-AgentBrowserEvalResult -Script "(() => { window.__kitstudioE2E.downloads = []; return true; })()"
  Invoke-AgentBrowser @("click", "#exportWorkspaceButton") | Out-Null
  Start-Sleep -Milliseconds 300
  Invoke-AgentBrowser @("screenshot", $shotWorkspaceExport) | Out-Null

  $workspaceB64 = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const downloads = window.__kitstudioE2E && Array.isArray(window.__kitstudioE2E.downloads) ? window.__kitstudioE2E.downloads : [];
  const last = downloads[downloads.length - 1];
  if (!last || typeof last.text !== 'string') return '';
  const bytes = new TextEncoder().encode(last.text);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
})()
"@
  if (-not $workspaceB64) {
    throw "exportWorkspace did not produce a downloadable JSON blob"
  }
  $workspaceText = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String([string]$workspaceB64))
  Set-Content -Encoding utf8 -LiteralPath $exportedWorkspacePath -Value $workspaceText
  $workspaceJson = $workspaceText | ConvertFrom-Json
  if ($workspaceJson.kind -ne "kitstudio.workspace" -or [int]$workspaceJson.version -ne 1) {
    throw "exportWorkspace JSON invalid kind/version"
  }

  # Import exported session snapshot (should enable fixture mode checkbox).
  Invoke-AgentBrowser @("upload", "#importSessionFile", $exportedSessionPath) | Out-Null
  $deadline = (Get-Date).AddSeconds(15)
  $fixtureEnabled = $false
  while ((Get-Date) -lt $deadline) {
    $fixtureEnabled = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const cb = document.querySelector('#fixtureModeCheckbox');
  return Boolean(cb) && cb.disabled === false && cb.checked === true;
})()
"@
    if ($fixtureEnabled) { break }
    Start-Sleep -Milliseconds 200
  }
  if (-not $fixtureEnabled) {
    throw "importSession did not enable fixture mode"
  }
  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", $shotSessionImport) | Out-Null

  Invoke-AgentBrowser @("scroll", "up", "20000") | Out-Null
  Invoke-AgentBrowser @("screenshot", "--annotate", $shotAnnotated) | Out-Null
  Invoke-AgentBrowser @("screenshot", $screenshotPath) | Out-Null

  Write-Host "[kit-studio] e2e PASS" -ForegroundColor Green
} finally {
  try {
    Invoke-AgentBrowser @("close") | Out-Null
  } catch {
    # ignore
  }

  if ($startedServer -and $serverProc -and -not $serverProc.HasExited) {
    try {
      Stop-Process -Id $serverProc.Id -Force
    } catch {
      # ignore
    }
  }
}
