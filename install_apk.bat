@echo off
echo ========================================
echo Chilly Chills APK Installer
echo ========================================
echo.

echo Checking for connected devices...
"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" devices
echo.

echo Uninstalling old version (if exists)...
"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" uninstall com.chillychills.app 2>nul
echo.

echo Installing APK...
"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" install "android\app\build\outputs\apk\debug\app-debug.apk"
echo.

if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo SUCCESS! APK installed successfully!
    echo ========================================
    echo.
    echo You can now find "Chillychills" app on your phone.
) else (
    echo ========================================
    echo FAILED! Installation error.
    echo ========================================
    echo.
    echo Please make sure:
    echo 1. USB Debugging is enabled on your phone
    echo 2. You authorized this computer on your phone
    echo 3. Your phone is connected via USB
)

echo.
pause


echo.
echo Launching app...
"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" shell am start -n com.chillychills.app/.MainActivity
echo.
echo App should now be running on your device!
