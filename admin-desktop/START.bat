@echo off
echo ========================================
echo  Chilly Chills Admin Desktop Launcher
echo ========================================
echo.

REM Check if in correct directory
if not exist "package.json" (
    echo ERROR: Please run this from the admin-desktop folder!
    echo.
    pause
    exit /b 1
)

echo [1/2] Checking dependencies...
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo.
echo [2/2] Starting Chilly Chills Admin...
echo.
echo Tips:
echo - Login with: manager_test_001 / manager123
echo - Or click "Manager 1" quick login button
echo - Ensure backend server is running on port 3001
echo.

start "Chilly Chills Admin" npm start

echo.
echo Application starting...
echo Check the new window that opened!
echo.
echo Press any key to close this launcher...
pause > nul
