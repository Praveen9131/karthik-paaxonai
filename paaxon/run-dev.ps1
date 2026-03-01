# In PowerShell, run:  .\run-dev.ps1   (note the .\ prefix)
Set-Location $PSScriptRoot

# Refresh PATH so Node is found (fixes "npm not recognized" in existing terminals)
$env:Path = [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")
$nodeDir = "C:\Program Files\nodejs"
if (-not (Get-Command node -ErrorAction SilentlyContinue) -and (Test-Path $nodeDir)) {
  $env:Path = "$nodeDir;$env:Path"
}

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js not found. Install from https://nodejs.org/ (LTS), then run this script again." -ForegroundColor Red
  Write-Host "If you just installed Node, close this terminal, open a NEW one, and run: .\run-dev.ps1" -ForegroundColor Yellow
  exit 1
}

$npm = Join-Path $nodeDir "npm.cmd"
if (-not (Test-Path $npm)) { $npm = "npm.cmd" }
Write-Host "Node: $(node -v)  |  npm: $(& $npm -v)" -ForegroundColor Green
Write-Host "Installing dependencies..." -ForegroundColor Cyan
& $npm install
if ($LASTEXITCODE -ne 0) { exit 1 }

Write-Host "Starting dev server..." -ForegroundColor Green
& $npm run dev
