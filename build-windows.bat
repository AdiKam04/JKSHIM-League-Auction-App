@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js LTS is required. Install it from https://nodejs.org/ & pause & exit /b 1)
where npm >nul 2>nul || (echo npm is required. Reinstall Node.js LTS with npm included. & pause & exit /b 1)
if not exist node_modules call npm install
if errorlevel 1 (echo Dependency installation failed. & pause & exit /b 1)
call npm run dist:win
if errorlevel 1 (echo Build failed. & pause & exit /b 1)
echo Windows installer created in the dist folder.
pause
