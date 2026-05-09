# 🔐 Chilly Chills - User Credentials Reference

## 📋 All User Accounts (7 Total)

### 👨‍💼 MANAGER ACCOUNTS (2)

#### Manager 1 - Prime Manager
- **Username:** `manager_test_001`
- **Password:** `manager123`
- **Balance:** ₹10,000
- **Points:** 500
- **Features:** Full admin access, analytics, staff management, menu control

#### Manager 2 - Jack
- **Username:** `admin_jack`
- **Password:** `manager123`
- **Balance:** ₹5,000
- **Points:** 300
- **Features:** Full admin access

---

### 👨‍🍳 COOK ACCOUNTS (2)

#### Cook 1 - Head Chef
- **Username:** `cook_test_001`
- **Password:** `cook123`
- **Balance:** ₹3,000
- **Points:** 200
- **Branch:** A
- **Features:** Order management, status updates

#### Cook 2 - Mario
- **Username:** `chef_mario`
- **Password:** `cook123`
- **Balance:** ₹2,000
- **Points:** 150
- **Branch:** B
- **Features:** Order management, status updates

---

### 🎓 STUDENT ACCOUNTS (3)

#### Student 1 - Demo Student
- **Username:** `student_test`
- **Password:** `student123`
- **Balance:** ₹1,000
- **Points:** 100
- **Features:** Order food, track orders, wallet, loyalty points

#### Student 2 - Sam
- **Username:** `student_sam`
- **Password:** `student123`
- **Balance:** ₹800
- **Points:** 80
- **Features:** Order food, track orders, wallet, loyalty points

#### Student 3 - Demo User
- **Username:** `demo`
- **Password:** `student123`
- **Balance:** ₹1,500
- **Points:** 120
- **Features:** Order food, track orders, wallet, loyalty points

---

## 🚀 Quick Login Guide

### On Login Screen:

#### For STUDENTS:
1. Click **"Student"** tab
2. Click **"Student 1"** button (auto-fills `student_test`)
3. OR Click **"Demo"** button (auto-fills `demo`)
4. Click **"Authenticate"**

#### For COOKS:
1. Click **"Staff"** tab
2. Click **"Cook"** button (auto-fills `cook_test_001`)
3. Click **"Authenticate"**

#### For MANAGERS:
1. Click **"Staff"** tab
2. Click **"Manager"** button (auto-fills `manager_test_001`)
3. Click **"Authenticate"**

---

## 💡 Testing Scenarios

### Test Student Features:
- Login as: `student_test` / `student123`
- Features to test:
  - Browse menu (16 items available)
  - Add items to cart
  - Place order with wallet
  - Track order status
  - View order history
  - Replenish wallet balance
  - Check loyalty points

### Test Cook Features:
- Login as: `cook_test_001` / `cook123`
- Features to test:
  - View incoming orders
  - Accept orders
  - Update status (Preparing → Ready)
  - Reject orders with reason
  - Real-time notifications

### Test Manager Features:
- Login as: `manager_test_001` / `manager123`
- Features to test:
  - View analytics dashboard
  - Manage menu items (add/edit/delete)
  - Handle refund requests
  - Manage staff
  - View financial reports
  - Branch management
  - Announcements

---

## 📊 Database Info

- **Database:** `chillychills`
- **Cluster:** `chilly-chills1.g990dpg.mongodb.net`
- **Collections:**
  - Users (7 documents)
  - Cooks (2 documents)
  - MenuItems (16 documents)
  - Orders (empty - will populate as you test)
  - Feedback (empty)
  - GiftCards (empty)
  - FlashSales (empty)

---

## ✨ Pro Tips

1. **All passwords are simple for testing:**
   - Students: `student123`
   - Cooks: `cook123`
   - Managers: `manager123`

2. **Autofill buttons are available** on the login screen under "🧪 Test Credentials"

3. **Each user has different balance** - you can test wallet functionality

4. **Two branches configured:**
   - Branch A: Head Chef (cook_test_001)
   - Branch B: Mario (chef_mario)

5. **Menu has 16 items** across 6 categories:
   - Burgers (3)
   - Pizza (2)
   - Sides (3)
   - Beverages (3)
   - Indian (3)
   - Desserts (2)

---

## 🎯 Recommended Testing Flow

1. **Login as Student** (`student_test`)
   - Browse and order food
   - Complete a full order

2. **Login as Cook** (`cook_test_001`)
   - See the student's order appear
   - Accept and prepare it
   - Mark as ready

3. **Login back as Student**
   - See status change to "Ready"
   - Pick up order
   - Submit feedback

4. **Login as Manager** (`manager_test_001`)
   - View analytics
   - Check revenue
   - See feedback

---

Last Updated: 2026-01-31
