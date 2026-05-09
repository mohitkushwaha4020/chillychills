# 🚀 Quick Start Guide - Chilly Chills

## ✅ Current Status
- ✅ Backend Running: http://localhost:3001
- ✅ Frontend Running: http://localhost:3000
- ✅ Database Connected: MongoDB Atlas
- ⚠️ Payment Gateway: **Needs Configuration**

---

## 🔧 Required Action: Configure Payment Gateway

### Step 1: Get Razorpay API Keys (FREE)

1. Visit: https://dashboard.razorpay.com/signup
2. Sign up with email (Google Sign-in available)
3. Navigate to: **Settings** → **API Keys**
4. Switch to **Test Mode** (top-right toggle)
5. Click **Generate Test Keys**
6. Copy:
   - **Key ID** (starts with `rzp_test_`)
   - **Key Secret** (long alphanumeric string)

### Step 2: Update Configuration

1. Open: `server/.env`
2. Find these lines:
   ```env
   RAZORPAY_KEY_ID=rzp_test_your_key_id_here
   RAZORPAY_KEY_SECRET=your_key_secret_here
   ```
3. Replace with YOUR actual keys:
   ```env
   RAZORPAY_KEY_ID=rzp_test_ABC123XYZ...
   RAZORPAY_KEY_SECRET=YourActualSecretHere...
   ```
4. Save the file
5. Server will auto-restart ✅

### Step 3: Test Payment

1. Open: http://localhost:3000
2. Login as: `student_test` / `student123`
3. Add items to cart
4. Click **"UPI Relay"** payment option
5. Click **"Complete Transfer"**
6. In Razorpay modal, use:
   - **Test Card:** `4111 1111 1111 1111`
   - **CVV:** `123`
   - **Expiry:** `12/25` (any future date)
   - **Name:** Any name
7. Click **Pay**
8. Payment should succeed! 🎉

---

## 🎮 Test the Application

### Login Credentials

#### For Students:
```
Username: student_test
Password: student123
Balance: ₹1,000
```

Or use the quick-fill buttons on login screen!

#### For Cooks:
```
Username: cook_test_001
Password: cook123
```

#### For Managers:
```
Username: manager_test_001
Password: manager123
```

### Full Workflow Test

**As Student:**
1. Login → Browse Menu → Add to Cart
2. Choose **Wallet** or **UPI** payment
3. Complete order → Track status

**As Cook:**
1. Login → View incoming orders
2. Accept order → Mark as "Preparing"
3. Mark as "Ready for Pickup"

**As Student (again):**
1. See real-time status update
2. Submit feedback

**As Manager:**
1. Login → View analytics
2. Check revenue and orders
3. Manage menu items

---

## 💰 Payment Options Available

### 1. Wallet Payment (✅ Works Now)
- Uses user's in-app balance
- Instant deduction
- No external gateway needed

### 2. UPI/Online Payment (⚠️ Needs Razorpay Keys)
- Credit/Debit cards
- UPI payments
- Net banking
- Wallets (PhonePe, Paytm, etc.)

---

## 🔍 Verify Everything is Working

### Check Backend Health:
```bash
# Open in browser:
http://localhost:3001/api/health
```

Should show:
```json
{
  "status": "ok",
  "mongodb": "connected",
  "uptime": ...
}
```

### Check Frontend:
```bash
# Open in browser:
http://localhost:3000
```

Should show the login screen with test credential buttons.

---

## 🐛 Troubleshooting

### Payment Modal Not Opening?
- **Cause:** Razorpay keys not configured
- **Fix:** Follow Step 1 & 2 above

### "Insufficient Balance" Error?
- **Cause:** Wallet balance too low
- **Fix:** Use UPI payment OR login as different user with more balance

### Server Not Responding?
- **Check:** Terminal shows "Server running on port 3001"
- **Fix:** Restart with `npm run dev` in `server/` folder

### Database Connection Error?
- **Check:** `.env` has correct `MONGODB_URI`
- **Status:** Currently connected ✅

---

## 📁 Important Files Reference

| File | Purpose | Path |
|------|---------|------|
| System Status | Overall health report | `SYSTEM_STATUS.md` |
| Login Info | All test credentials | `CREDENTIALS.md` |
| Payment Guide | Razorpay integration | `PAYMENT_INTEGRATION.md` |
| This Guide | Quick start | `QUICK_START.md` |

---

## ⏰ Time Estimate

- **Configure Razorpay:** 5 minutes
- **Test Payment:** 2 minutes
- **Test Full Workflow:** 10 minutes
- **Total:** ~15-20 minutes

---

## 🎯 What You Can Do Right Now

### Without Razorpay Keys:
✅ Login as any user
✅ Browse 16 menu items
✅ Add to cart
✅ **Pay with WALLET** (works!)
✅ Track orders
✅ Cook dashboard
✅ Manager analytics

### With Razorpay Keys:
✅ All of the above +
✅ UPI payments
✅ Credit/Debit card payments
✅ Payment verification
✅ Refund processing

---

## 🚀 Next Steps After Setup

1. **Production Deployment:**
   - Replace test keys with live keys
   - Enable HTTPS
   - Configure webhooks

2. **Additional Features:**
   - Email notifications
   - SMS alerts
   - Push notifications
   - Advanced analytics

3. **Customization:**
   - Add more menu items
   - Create promotions
   - Set up flash sales
   - Configure gift cards

---

## 🆘 Need Help?

**Payment Issues:**
- Read: `PAYMENT_INTEGRATION.md`
- Razorpay Docs: https://razorpay.com/docs/

**Login Issues:**
- See all credentials in: `CREDENTIALS.md`

**System Health:**
- Check: `SYSTEM_STATUS.md`

**General Questions:**
- Check project README.md

---

**Everything is ready to go! Just add your Razorpay keys to enable online payments.** 🎉

**Current Time:** 2026-02-06 14:42 IST
**Status:** System operational, awaiting payment configuration
