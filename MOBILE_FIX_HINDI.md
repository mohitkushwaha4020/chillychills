# 📱 Mobile App Authentication Fix - हिंदी में

## ❌ समस्या क्या थी?

जब आप mobile app में ID और Password डालकर "Authenticate" button दबा रहे थे, तो login नहीं हो रहा था।

## 🔍 कारण

Mobile app `localhost:3001` से connect करने की कोशिश कर रहा था, जो सिर्फ computer पर काम करता है। Mobile को आपके computer का actual IP address चाहिए था।

## ✅ समाधान (Solution)

अब mobile app आपके computer के IP address `10.86.243.88:3001` से connect करेगा।

### क्या बदला?

**File:** `src/utils/api.ts`

**पहले:**
```typescript
const BASE_URL = isDev ? 'http://localhost:3001/api' : '/api';
```

**अब:**
```typescript
const isMobile = window.location.protocol === 'https:' && window.location.hostname.includes('chillychills');
const BASE_URL = isMobile ? 'http://10.86.243.88:3001/api' : (isDev ? 'http://localhost:3001/api' : '/api');
```

## 🚀 नया APK Install हो गया है!

अब आप mobile app में login कर सकते हैं:

### Test Credentials (परीक्षण के लिए)

**Students के लिए:**
- Username: `student_test`
- Password: `student123`

**Cooks के लिए:**
- Username: `cook_test_001`
- Password: `cook123`

**Managers के लिए:**
- Username: `manager_test_001`
- Password: `manager123`

## ⚠️ ज़रूरी शर्तें

Mobile app काम करने के लिए:

1. ✅ **आपका phone और computer दोनों same Wi-Fi पर होने चाहिए**
2. ✅ **Backend server चालू होना चाहिए** (Port 3001 पर)
3. ✅ **Computer का IP address: 10.86.243.88**

## 🔧 Server Check करें

Terminal में ये command चलाएं:

```bash
# Backend server status check करें
curl http://localhost:3001/api/health
```

अगर server चालू है तो आपको ये दिखेगा:
```json
{
  "status": "ok",
  "mongodb": "connected"
}
```

## 📱 Mobile पर Test करें

1. **App खोलें:** "Chillychills" app अपने phone में खोलें
2. **Login screen:** Student/Staff tab select करें
3. **Credentials डालें:**
   - Username: `student_test`
   - Password: `student123`
4. **Authenticate button दबाएं**
5. **Success!** अब आप menu browse कर सकते हैं

## 🐛 अगर फिर भी काम नहीं कर रहा?

### Check 1: Wi-Fi Connection
```bash
# Computer का IP address check करें
ipconfig
```
Wi-Fi adapter का IP address `10.86.243.88` होना चाहिए।

### Check 2: Backend Server
```bash
# Server चालू है या नहीं
netstat -ano | findstr :3001
```

### Check 3: Firewall
Windows Firewall में port 3001 allow होना चाहिए।

### Check 4: Mobile से Test
Phone के browser में जाएं:
```
http://10.86.243.88:3001/api/health
```

अगर ये काम करता है, तो app भी काम करेगा!

## 🔄 अगर IP Address बदल जाए

अगर आपका computer का IP address बदल जाता है (जैसे दूसरे Wi-Fi पर), तो:

1. नया IP address पता करें: `ipconfig`
2. `src/utils/api.ts` में update करें
3. फिर से build करें:
   ```bash
   npm run build
   npx cap sync android
   cd android && .\gradlew assembleDebug
   adb install -r android\app\build\outputs\apk\debug\app-debug.apk
   ```

## 📞 Quick Commands

```bash
# Server start करें
cd server
npm run dev

# Frontend start करें (दूसरे terminal में)
npm run dev

# Mobile app install करें
install_apk.bat
```

---

**Status:** ✅ Fixed & Installed
**Date:** 14-02-2026
**APK Version:** 1.0 (Updated)

अब आप mobile app में successfully login कर सकते हैं! 🎉
