@echo off
setlocal
cd /d "%~dp0"

echo.
echo Running tests...
call npm run test
if errorlevel 1 (
  pause
  exit /b 1
)

echo.
echo Running typecheck...
call npm run typecheck
pause
