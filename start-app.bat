@echo off
cd /d "%~dp0"
title Birthday Surprise Server
set NEXT_TELEMETRY_DISABLED=1

echo [1/4] Stopping any old server on port 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":3000 " ^| findstr "LISTENING"') do (
  taskkill /F /PID %%a >nul 2>nul
)

echo [2/4] Checking Node.js...
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo ERROR: Node.js is not installed on this PC.
  echo Download and install Node.js LTS from https://nodejs.org then run this file again.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules\.bin\next.cmd" goto do_clean_install
if not exist "node_modules\howler" goto do_install
if not exist "node_modules\react\jsx-runtime.js" goto do_install
echo [3/4] Dependencies already installed.
goto clear_cache

:do_clean_install
if exist "node_modules" (
  echo Cleaning incomplete node_modules from previous attempt...
  rmdir /s /q "node_modules"
)

:do_install
echo [3/4] Installing dependencies ^(first time only, may take 1-2 minutes^)...
call npm install --no-audit --no-fund
if errorlevel 1 (
  echo.
  echo ERROR: npm install failed. Check the error message above.
  echo.
  pause
  exit /b 1
)

:clear_cache
echo Cleaning .next cache...
if exist ".next" (
  rmdir ".next" 2>nul
  if exist ".next" rmdir /s /q ".next"
)
if exist "%LOCALAPPDATA%\BirthdaySurpriseNextCache" (
  rmdir /s /q "%LOCALAPPDATA%\BirthdaySurpriseNextCache"
)

:start_server
echo [4/4] Starting fresh Next.js server on http://localhost:3000 ...
echo Keep this black window open while using the website!
start /b node "%~dp0scripts\open-when-ready.js"
call npm run dev
echo.
echo Server stopped.
pause
