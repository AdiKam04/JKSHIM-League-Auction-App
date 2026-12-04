@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install it from https://nodejs.org and run this again.
  pause
  exit /b 1
)
call npm install
if errorlevel 1 goto fail
call npm run dist -- --win portable
if errorlevel 1 goto fail
echo.
echo Done. Your CricketAuction.exe is in the dist folder.
pause
exit /b 0
:fail
echo.
echo Build failed. Check the messages above.
pause
exit /b 1
