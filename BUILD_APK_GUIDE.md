# 📱 Chilly Chills - APK Build & Installation Guide

## ✅ Successfully Built & Installed!

**APK Location:** `android/app/build/outputs/apk/debug/app-debug.apk`
**APK Size:** 11.01 MB
**Build Date:** 14-02-2026 21:47:11
**Status:** ✅ Installed on device ZXCIR44TOVOZZXHU

---

## 🚀 Quick Build & Install (One Command)

### Option 1: Use the Install Script
```bash
install_apk.bat
```

### Option 2: Manual Commands
```bash
# 1. Build the web app
npm run build

# 2. Sync with Capacitor
npx cap sync android

# 3. Build APK
cd android
.\gradlew assembleDebug
cd ..

# 4. Install on device
"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" uninstall com.chillychills.app
"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" install "android\app\build\outputs\apk\debug\app-debug.apk"

# 5. Launch app
"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" shell am start -n com.chillychills.app/.MainActivity
```

---

## 📋 Prerequisites

### Required Software
- ✅ Node.js 18+ (installed)
- ✅ Android SDK (installed at `%LOCALAPPDATA%\Android\Sdk`)
- ✅ Gradle 8.14.3 (auto-downloaded)
- ✅ Java 17+ (configured)

### Device Requirements
- ✅ USB Debugging enabled
- ✅ Device authorized for debugging
- ✅ Android 5.0+ (API 21+)

---

## 🔧 Build Process Explained

### Step 1: Build Web Assets
```bash
npm run build
```
- Compiles React + TypeScript code
- Bundles with Vite
- Outputs to `build/` directory
- Size: ~2.3 MB (before compression)

### Step 2: Sync with Capacitor
```bash
npx cap sync android
```
- Copies web assets to `android/app/src/main/assets/public`
- Updates Capacitor plugins
- Syncs configuration from `capacitor.config.json`

### Step 3: Build APK with Gradle
```bash
cd android
.\gradlew assembleDebug
```
- Downloads Gradle 8.14.3 (first time only)
- Installs Android SDK Build-Tools 35
- Compiles Java/Kotlin code
- Packages resources
- Creates debug APK with debug signing key
- Build time: ~24 minutes (first build), ~2-5 minutes (subsequent)

### Step 4: Install on Device
```bash
adb install app-debug.apk
```
- Transfers APK to device
- Installs application
- Grants necessary permissions

---

## 📱 App Configuration

### App Details
- **Package Name:** `com.chillychills.app`
- **App Name:** Chillychills
- **Version:** 1.0 (versionCode: 1)
- **Min SDK:** 22 (Android 5.1)
- **Target SDK:** 34 (Android 14)
- **Compile SDK:** 35 (Android 15)

### Capacitor Plugins Included
- `@capacitor/app@8.0.0` - App lifecycle
- `@capacitor/local-notifications@8.0.0` - Local notifications
- `@capacitor/push-notifications@8.0.0` - Push notifications

---

## 🔍 Troubleshooting

### Build Errors

**Error: "INSTALL_FAILED_UPDATE_INCOMPATIBLE"**
```bash
# Solution: Uninstall old version first
adb uninstall com.chillychills.app
adb install app-debug.apk
```

**Error: "adb not recognized"**
```bash
# Solution: Use full path
"%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" devices
```

**Error: "Device unauthorized"**
```bash
# Solution: 
# 1. Check your phone for USB debugging authorization prompt
# 2. Tap "Allow" and check "Always allow from this computer"
# 3. Run: adb devices
```

**Error: "Gradle build failed"**
```bash
# Solution: Clean and rebuild
cd android
.\gradlew clean
.\gradlew assembleDebug
```

### Device Connection Issues

**No devices found:**
1. Enable USB Debugging on phone (Settings → Developer Options)
2. Connect via USB cable
3. Select "File Transfer" mode
4. Run: `adb devices`

**Device shows as "offline":**
1. Disconnect and reconnect USB cable
2. Run: `adb kill-server && adb start-server`
3. Run: `adb devices`

---

## 🎯 Build Variants

### Debug Build (Current)
```bash
.\gradlew assembleDebug
```
- Includes debugging symbols
- Signed with debug key
- Larger file size
- Faster build time

### Release Build (Production)
```bash
.\gradlew assembleRelease
```
- Optimized and minified
- Requires release signing key
- Smaller file size
- Ready for Play Store

---

## 📦 APK Signing (For Release)

### Generate Signing Key
```bash
keytool -genkey -v -keystore chillychills-release.keystore -alias chillychills -keyalg RSA -keysize 2048 -validity 10000
```

### Configure in `android/app/build.gradle`
```groovy
android {
    signingConfigs {
        release {
            storeFile file('chillychills-release.keystore')
            storePassword 'your_password'
            keyAlias 'chillychills'
            keyPassword 'your_password'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

---

## 🌐 Network Configuration

### For Local Testing
The app currently connects to:
- **Backend:** `http://localhost:3001`
- **Frontend:** `http://localhost:3000`

### For Device Testing
Update `src/utils/api.ts`:
```typescript
const BASE_URL = 'http://10.86.243.88:3001/api';
```

Then rebuild:
```bash
npm run build
npx cap sync android
cd android && .\gradlew assembleDebug
```

---

## 📊 Build Output

### Files Generated
```
android/app/build/outputs/apk/debug/
├── app-debug.apk (11.01 MB)
└── output-metadata.json
```

### APK Contents
- Web assets (HTML, CSS, JS)
- Capacitor runtime
- Android native code
- Resources (icons, splash screens)
- Native plugins

---

## 🚀 Deployment Options

### 1. Direct Install (Current Method)
- Connect device via USB
- Run `install_apk.bat`
- Instant installation

### 2. Share APK File
- Copy `app-debug.apk` to phone
- Open file on phone
- Tap "Install"
- Enable "Install from Unknown Sources" if prompted

### 3. Google Play Store (Production)
- Build release APK
- Create Play Console account
- Upload APK/AAB
- Complete store listing
- Submit for review

### 4. Firebase App Distribution
- Upload APK to Firebase
- Share download link
- Testers install via link

---

## 📝 Next Steps

### For Development
1. Make code changes in `src/`
2. Run `npm run build`
3. Run `npx cap sync android`
4. Run `cd android && .\gradlew assembleDebug`
5. Run `install_apk.bat`

### For Production
1. Update version in `android/app/build.gradle`
2. Configure release signing
3. Build release APK
4. Test thoroughly
5. Deploy to Play Store

---

## 🔗 Useful Commands

```bash
# Check connected devices
adb devices

# View device logs
adb logcat

# Clear app data
adb shell pm clear com.chillychills.app

# Uninstall app
adb uninstall com.chillychills.app

# Install APK
adb install app-debug.apk

# Launch app
adb shell am start -n com.chillychills.app/.MainActivity

# Take screenshot
adb shell screencap -p /sdcard/screenshot.png
adb pull /sdcard/screenshot.png

# Record screen
adb shell screenrecord /sdcard/demo.mp4
```

---

## 📞 Support

**Build Issues:** Check Gradle logs in `android/build/`
**Runtime Issues:** Check device logs with `adb logcat`
**Network Issues:** Verify backend server is running

---

**Last Build:** 14-02-2026 21:47:11
**Build Status:** ✅ Success
**Installation Status:** ✅ Installed & Running

