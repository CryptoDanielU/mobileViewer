@echo off
setlocal
cd /d "%~dp0"

echo.
echo [1/4] Checking Node.js...
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not available in PATH. Please close this window, open a new Command Prompt, and try again.
  pause
  exit /b 1
)

echo.
echo [2/4] Installing packages...
call npm install
if errorlevel 1 (
  echo Package installation failed.
  pause
  exit /b 1
)

echo.
echo [3/4] Checking Expo login...
node node_modules/eas-cli/bin/run whoami
if errorlevel 1 (
  echo.
  echo Please log in to Expo. A free Expo account is enough.
  node node_modules/eas-cli/bin/run login
  if errorlevel 1 (
    echo Expo login failed.
    pause
    exit /b 1
  )
)

echo.
echo [4/4] Building APK with EAS...
node node_modules/eas-cli/bin/run build -p android --profile preview

echo.
echo If the build succeeded, copy the APK download URL shown above.
pause
