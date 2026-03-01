@echo off
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
echo Checking Node.js...
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js not found. Install from https://nodejs.org/ then run this script again.
  pause
  exit /b 1
)
node -v
npm -v
echo.
echo Installing dependencies...
call npm install
if errorlevel 1 (
  echo npm install failed.
  pause
  exit /b 1
)
echo Starting dev server...
call npm run dev
pause
