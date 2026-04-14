param(
  [Parameter(Mandatory = $true)][string]$ProviderBaseUrl,
  [Parameter(Mandatory = $true)][string]$ProviderApiKey,
  [Parameter(Mandatory = $true)][string]$ProviderModel,
  [string]$KitId = "runtime-lab",
  [string]$KitStudioHost = "127.0.0.1",
  [int]$Port = 39001,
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
    [int]$TimeoutSec = 20
  )
  $deadline = (Get-Date).AddSeconds($TimeoutSec)
  while ((Get-Date) -lt $deadline) {
    if (Test-HttpOk -Url $Url -TimeoutSec 2) {
      return $true
    }
    Start-Sleep -Milliseconds 250
  }
  return $false
}

function Resolve-AgentBrowserExecutable {
  $candidates = @(
    "C:\Program Files\Google\Chrome\Application\chrome.exe",
    "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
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

  @("pid", "port", "engine", "stream") | ForEach-Object {
    $path = Join-Path $metaDir "$SessionName.$_"
    Remove-Item -LiteralPath $path -Force -ErrorAction SilentlyContinue
  }
}

function Quote-CmdArg {
  param(
    [Parameter(Mandatory = $true)][string]$Value
  )
  if ($Value -match '[\s&|<>^"]') {
    return '"' + ($Value -replace '"', '""') + '"'
  }
  return $Value
}

function Invoke-AgentBrowser {
  param(
    [Parameter(Mandatory = $true)][string[]]$CommandArgs
  )

  $logDir = Join-Path $repoRoot "e2e\logs"
  New-Item -ItemType Directory -Force $logDir | Out-Null
  $runId = [Guid]::NewGuid().ToString("n")
  $stdoutPath = Join-Path $logDir "agent-browser.$runId.out.log"
  $stderrPath = Join-Path $logDir "agent-browser.$runId.err.log"

  $agentBrowserPackage = "agent-browser@0.23.0"
  $tokens = @("npx", "--yes", $agentBrowserPackage, "--session", $script:sessionName) + $CommandArgs + @("--json")
  $cmd = ($tokens | ForEach-Object { Quote-CmdArg -Value $_ }) -join " "
  $cmdLine = "$cmd 1> `"$stdoutPath`" 2> `"$stderrPath`""

  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = $env:ComSpec
  $psi.Arguments = "/d /s /c $cmdLine"
  $psi.WorkingDirectory = $repoRoot
  $psi.UseShellExecute = $false
  $psi.CreateNoWindow = $true

  $proc = New-Object System.Diagnostics.Process
  $proc.StartInfo = $psi
  $null = $proc.Start()

  if (-not $proc.WaitForExit(120000)) {
    try { $proc.Kill() } catch {}
    throw "agent-browser timed out: $($CommandArgs -join ' ')"
  }

  $raw = @()
  try { $raw += Get-Content -Encoding utf8 -LiteralPath $stdoutPath -ErrorAction SilentlyContinue } catch {}
  try { $raw += Get-Content -Encoding utf8 -LiteralPath $stderrPath -ErrorAction SilentlyContinue } catch {}

  if ($proc.ExitCode -ne 0) {
    throw "agent-browser failed: $($CommandArgs -join ' ')`n$($raw -join [Environment]::NewLine)"
  }

  $jsonLine = $raw | Where-Object { $_ -match '^[\[{]' } | Select-Object -Last 1
  if (-not $jsonLine) {
    throw "agent-browser did not return JSON: $($raw -join [Environment]::NewLine)"
  }

  $parsed = $jsonLine | ConvertFrom-Json
  if (-not $parsed.success) {
    throw "agent-browser error: $($parsed.error)"
  }
  return $parsed.data
}

function Invoke-AgentBrowserEvalResult {
  param(
    [Parameter(Mandatory = $true)][string]$Script
  )
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($Script)
  $b64 = [Convert]::ToBase64String($bytes)
  return (Invoke-AgentBrowser @("eval", "-b", $b64)).result
}

function Wait-Until {
  param(
    [Parameter(Mandatory = $true)][scriptblock]$Condition,
    [int]$TimeoutSec = 30,
    [Parameter(Mandatory = $true)][string]$Message
  )
  $deadline = (Get-Date).AddSeconds($TimeoutSec)
  while ((Get-Date) -lt $deadline) {
    $value = & $Condition
    if ($value) {
      return $value
    }
    Start-Sleep -Milliseconds 300
  }
  throw $Message
}

$baseUrl = "http://${KitStudioHost}:$Port/"
$healthUrl = "${baseUrl}api/health"
$script:sessionName = "kitstudio-ai-real-$([Guid]::NewGuid().ToString('n').Substring(0, 8))"

$startedServer = $false
$serverProc = $null
$screenshotDir = Join-Path $repoRoot "e2e\screenshots"
New-Item -ItemType Directory -Force $screenshotDir | Out-Null
$shotReal = Join-Path $screenshotDir "kitstudio-e2e-ai-real-runtime-lab.png"
$shotReplay = Join-Path $screenshotDir "kitstudio-e2e-ai-replay-panel.png"
$shotReplayHit = Join-Path $screenshotDir "kitstudio-e2e-ai-replay-hit.png"

$exe = Resolve-AgentBrowserExecutable
if ($exe) {
  $env:AGENT_BROWSER_EXECUTABLE_PATH = $exe
}
if ($Headed) {
  $env:AGENT_BROWSER_HEADED = "true"
}
Repair-AgentBrowserSessionState -SessionName $script:sessionName

try {
  if (-not (Test-HttpOk -Url $healthUrl -TimeoutSec 1)) {
    $startedServer = $true
    $outLog = Join-Path $repoRoot "e2e\logs\kitstudio-ai-real.out.log"
    $errLog = Join-Path $repoRoot "e2e\logs\kitstudio-ai-real.err.log"
    $serverProc = Start-Process -FilePath node -ArgumentList @(".\src\server.mjs") -WorkingDirectory $repoRoot -PassThru -RedirectStandardOutput $outLog -RedirectStandardError $errLog
    if (-not (Wait-HttpOk -Url $healthUrl -TimeoutSec 20)) {
      throw "kit-studio server did not become healthy"
    }
  }

  Invoke-AgentBrowser @("set", "viewport", "1600", "900") | Out-Null
  Invoke-AgentBrowser @("open", $baseUrl) | Out-Null
  Invoke-AgentBrowser @("wait", "#kitSelect") | Out-Null
  Invoke-AgentBrowser @("wait", "#tab-ai") | Out-Null

  Invoke-AgentBrowser @("click", "#tab-ai") | Out-Null
  Start-Sleep -Milliseconds 250
  Invoke-AgentBrowserEvalResult -Script @"
(() => {
  try { localStorage.removeItem('kitstudio.aiMock.records'); } catch {}
  try { localStorage.removeItem('kitstudio.aiProvider.config'); } catch {}
  try { localStorage.removeItem('kitstudio.aiMock.mode'); } catch {}
  return true;
})()
"@ | Out-Null
  Invoke-AgentBrowser @("fill", "#aiProviderBaseUrlInput", $ProviderBaseUrl) | Out-Null
  Invoke-AgentBrowser @("fill", "#aiProviderApiKeyInput", $ProviderApiKey) | Out-Null
  Invoke-AgentBrowser @("fill", "#aiProviderModelInput", $ProviderModel) | Out-Null
  Invoke-AgentBrowser @("fill", "#aiProviderTimeoutInput", "60000") | Out-Null
  Invoke-AgentBrowser @("click", "#aiProviderSaveButton") | Out-Null
  Invoke-AgentBrowser @("select", "#aiMockModeSelect", "real") | Out-Null

  $configResult = Wait-Until -TimeoutSec 20 -Message "real provider config did not apply" -Condition {
    $probe = Invoke-AgentBrowserEvalResult -Script @"
(() => ({
  mode: document.querySelector('#aiMockModeSelect')?.value || '',
  hint: document.querySelector('#aiMockModeHint')?.textContent?.trim() || '',
  providerStatus: document.querySelector('#aiProviderStatus')?.textContent?.trim() || '',
  storedConfigValid: (() => {
    try {
      const raw = localStorage.getItem('kitstudio.aiProvider.config');
      const parsed = raw ? JSON.parse(raw) : null;
      return !!(parsed && parsed.baseUrl && parsed.apiKey && parsed.model);
    } catch {
      return false;
    }
  })()
}))()
"@
    if (($probe.mode -eq "real") -and $probe.storedConfigValid -and ($probe.hint -like "real*")) {
      return $probe
    }
    return $null
  }
  Invoke-AgentBrowser @("select", "#kitSelect", $KitId) | Out-Null
  Invoke-AgentBrowser @("click", "#openKitButton") | Out-Null
  Invoke-AgentBrowser @("wait", "iframe#kitFrame") | Out-Null

  Wait-Until -TimeoutSec 30 -Message "session did not become ready" -Condition {
    $sessionText = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const node = document.querySelector('#sessionId');
  return node ? ((node.textContent || '').trim()) : '';
})()
"@
    if ($sessionText -and $sessionText -ne "-") {
      return $sessionText
    }
    return $null
  } | Out-Null

  $runResult = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#runAiButton');
  if (!btn) return { ok: false, reason: 'missing runAiButton' };
  if (btn.disabled) return { ok: false, reason: 'runAiButton disabled' };
  btn.click();
  return { ok: true };
})()
"@
  if (-not $runResult.ok) {
    throw "real AI run failed: $($runResult.reason)"
  }

  $realPayload = Wait-Until -TimeoutSec 90 -Message "real AI result did not arrive" -Condition {
    $probe = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const text = doc?.querySelector('#aiResultJson')?.textContent?.trim() || '';
  const badge = doc?.querySelector('#aiBadge')?.textContent?.trim() || '';
  const status = doc?.querySelector('#statusText')?.textContent?.trim() || '';
  if (text && text !== 'null' && text.includes('candidates')) {
    return { ready: true, text, badge, status };
  }
  return null;
})()
"@
    if ($probe) { return $probe }
    return $null
  }

  Invoke-AgentBrowser @("screenshot", $shotReal) | Out-Null

  Invoke-AgentBrowser @("click", "#tab-ai") | Out-Null
  Wait-Until -TimeoutSec 20 -Message "save replay button did not enable" -Condition {
    $enabled = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const btn = document.querySelector('#aiMockSaveLastButton');
  return !!(btn && !btn.disabled);
})()
"@
    if ($enabled) { return $true }
    return $null
  } | Out-Null

  Invoke-AgentBrowser @("click", "#aiMockSaveLastButton") | Out-Null
  $savedStatus = Wait-Until -TimeoutSec 20 -Message "save replay status not observed" -Condition {
    $status = Invoke-AgentBrowserEvalResult -Script @"
(() => document.querySelector('#aiMockStatus')?.textContent?.trim() || '')()
"@
    if ($status -like "saved replay*") { return $status }
    return $null
  }

  Invoke-AgentBrowser @("screenshot", $shotReplay) | Out-Null
  Invoke-AgentBrowser @("select", "#aiMockModeSelect", "replay") | Out-Null
  Start-Sleep -Milliseconds 250

  $replayRun = Invoke-AgentBrowserEvalResult -Script @"
(() => {
  const iframe = document.querySelector('iframe#kitFrame');
  const doc = iframe && iframe.contentDocument;
  const btn = doc && doc.querySelector('#runAiButton');
  if (!btn) return { ok: false, reason: 'missing runAiButton' };
  if (btn.disabled) return { ok: false, reason: 'runAiButton disabled' };
  btn.click();
  return { ok: true };
})()
"@
  if (-not $replayRun.ok) {
    throw "replay run failed: $($replayRun.reason)"
  }

  $replayStatus = Wait-Until -TimeoutSec 30 -Message "replay hit status not observed" -Condition {
    $status = Invoke-AgentBrowserEvalResult -Script @"
(() => document.querySelector('#aiMockStatus')?.textContent?.trim() || '')()
"@
    if ($status -like "replay hit*") { return $status }
    return $null
  }

  $recordSummary = Invoke-AgentBrowserEvalResult -Script @"
(() => ({
  listCount: document.querySelectorAll('#aiMockList .ai-mock-item').length,
  matchText: document.querySelector('#aiMockRecordMatch')?.textContent?.trim() || '',
  modeHint: document.querySelector('#aiMockModeHint')?.textContent?.trim() || ''
}))()
"@

  Invoke-AgentBrowser @("screenshot", $shotReplayHit) | Out-Null

  [PSCustomObject]@{
    ok = $true
    config = $configResult
    realBadge = $realPayload.badge
    realStatus = $realPayload.status
    realExcerpt = if ($realPayload.text.Length -gt 220) { $realPayload.text.Substring(0, 220) } else { $realPayload.text }
    saveStatus = $savedStatus
    replayStatus = $replayStatus
    recordSummary = $recordSummary
    screenshots = @($shotReal, $shotReplay, $shotReplayHit)
  } | ConvertTo-Json -Depth 6
}
finally {
  try { Invoke-AgentBrowser @("click", "#tab-ai") | Out-Null } catch {}
  try { Invoke-AgentBrowser @("click", "#aiProviderResetButton") | Out-Null } catch {}
  try { Invoke-AgentBrowser @("select", "#aiMockModeSelect", "demo") | Out-Null } catch {}
  try {
    Invoke-AgentBrowserEvalResult -Script @"
(() => {
  try { localStorage.removeItem('kitstudio.aiProvider.config'); } catch {}
  try { localStorage.setItem('kitstudio.aiMock.mode', 'demo'); } catch {}
  return true;
})()
"@ | Out-Null
  } catch {}

  if ($startedServer -and $serverProc -and -not $serverProc.HasExited) {
    try { Stop-Process -Id $serverProc.Id -Force } catch {}
  }
}
