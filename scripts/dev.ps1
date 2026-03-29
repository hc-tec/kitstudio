$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $repoRoot

Write-Host "[kit-studio] starting server..." -ForegroundColor Cyan
node .\\src\\server.mjs

