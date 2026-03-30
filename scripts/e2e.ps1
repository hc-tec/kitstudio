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
$kitstudioHost = if ($env:KITSTUDIO_HOST) { $env:KITSTUDIO_HOST } else { $config.host }
$port = if ($env:KITSTUDIO_PORT) { [int]$env:KITSTUDIO_PORT } else { [int]$config.port }
$baseUrl = "http://$kitstudioHost`:$port/"
$healthUrl = "${baseUrl}api/health"

$startedServer = $false
$serverProc = $null
$serverLogOut = $null
$serverLogErr = $null

try {
  if (-not (Test-HttpOk -Url $healthUrl -TimeoutSec 1)) {
    $startedServer = $true
    New-Item -ItemType Directory -Force .\e2e\logs | Out-Null
    $serverLogOut = (Resolve-Path .\e2e\logs).Path + "\\kitstudio-server.out.log"
    $serverLogErr = (Resolve-Path .\e2e\logs).Path + "\\kitstudio-server.err.log"

    $env:KITSTUDIO_HOST = $kitstudioHost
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

  New-Item -ItemType Directory -Force .\e2e\screenshots | Out-Null
  $screenshotPath = (Resolve-Path .\e2e\screenshots).Path + "\\kitstudio-e2e.png"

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

    $tokens = @("npx", "--yes", "agent-browser", "--session", $sessionName) + $CommandArgs + @("--json")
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
      throw "agent-browser failed (exitCode=$exitCode): $rawText"
    }

    $jsonLine = $raw | Where-Object { $_ -match '^[\\[{]' } | Select-Object -Last 1
    if (-not $jsonLine) {
      $rawText = ($raw -join [Environment]::NewLine)
      throw "agent-browser did not return JSON: $rawText"
    }

    $parsed = $jsonLine | ConvertFrom-Json
    if (-not $parsed.success) {
      throw "agent-browser error: $($parsed.error)"
    }
    return $parsed.data
  }

  # Stabilize layout screenshots and reduce responsive breakpoint surprises.
  Invoke-AgentBrowser @("set", "viewport", "1600", "900") | Out-Null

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
  Write-Host "[kit-studio] e2e: kit selector ready" -ForegroundColor Cyan

  Write-Host "[kit-studio] e2e: open kit file-upload-lab" -ForegroundColor Cyan
  Invoke-AgentBrowser @("select", "#kitSelect", "file-upload-lab") | Out-Null
  Invoke-AgentBrowser @("click", "#openKitButton") | Out-Null
  Invoke-AgentBrowser @("wait", "iframe#kitFrame[src*='file-upload-lab']") | Out-Null
  Write-Host "[kit-studio] e2e: kit iframe loaded" -ForegroundColor Cyan
  $null = Wait-SessionReady
  Write-Host "[kit-studio] e2e: bridge.ready handshake complete" -ForegroundColor Cyan

  function Invoke-AgentBrowserEvalResult {
    param(
      [Parameter(Mandatory = $true)][string]$Script
    )
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($Script)
    $b64 = [Convert]::ToBase64String($bytes)
    return (Invoke-AgentBrowser @("eval", "-b", $b64)).result
  }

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
