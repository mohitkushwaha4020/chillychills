# 🚀 Quick Setup Guide - Chilly Chills Admin Desktop

## ⚡ Quick Start (3 Minutes)

### Step 1: Install Dependencies
```bash
cd admin-desktop
npm install
```

### Step 2: Ensure Backend is Running
Make sure your backend server is running:
```bash
# In the main project folder
cd server
npm run dev
```

Backend should be accessible at: http://localhost:3001

### Step 3: Start the Admin App
```bash
# In admin-desktop folder
npm start
```

## 🔑 Login

Use these credentials to login:
- **Username:** `manager_test_001`
- **Password:** `manager123`

Or click the "Manager 1" quick login button!

## ✅ What's Included

### Complete Admin Features:
✅ Dashboard Overview with Statistics
✅ Order Management System
✅ Menu Item Management
✅ User Account Management
✅ Cook Management
✅ Customer Feedback Viewer
✅ Analytics & Reports

### Design Features:
✅ Chilly Chills Branding (Black + Orange)
✅ Modern Dark Theme
✅ Glassmorphism Effects
✅ Smooth Animations
✅ Responsive Layout
✅ Toast Notifications

### Technical Features:
✅ Secure IPC Communication
✅ Context Isolation
✅ No Node Integration (Security)
✅ API Integration Layer
✅ Error Handling
✅ Loading States

## 📊 Main Sections

### 1. Overview
- Total Revenue
- Total Orders
- Active Users
- Menu Items Count
- Recent Orders List

### 2. Orders
- View all orders
- Filter by status
- View order details
- Process refunds
- Status management

### 3. Menu Management
- Grid view of all items
- Enable/Disable items
- Edit item details
- Delete items
- Add new items

### 4. Users
- View all users
- Check balances
- View loyalty points
- User details

### 5. Cooks
- View all cooks
- Performance tracking
- Branch management

### 6. Feedback
- Customer ratings
- Comments
- Analytics

### 7. Analytics
- Revenue reports
- Order statistics
- Performance metrics

## 🎨 Color Scheme

- **Primary Background:** #000000 (Black)
- **Secondary Background:** #0A0A0A (Dark Gray)
- **Card Background:** #1A1A1A (Slightly lighter)
- **Accent Color:** #FF7B2F (Orange)
- **Success Color:** #34C759 (Green)
- **Error Color:** #FF3B30 (Red)
- **Info Color:** #007AFF (Blue)

## 🔧 Troubleshooting

### App won't start?
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Can't connect to backend?
- Check if server is running on http://localhost:3001
- Check server/.env configuration
- Ensure MongoDB is connected

### Login fails?
- Use credentials: `manager_test_001` / `manager123`
- Only manager accounts can access admin panel
- Check backend authentication endpoint

## 📦 Building for Production

### Windows:
```bash
npm run build:win
```
Output: `dist/Chilly Chills Admin Setup.exe`

### macOS:
```bash
npm run build:mac
```
Output: `dist/Chilly Chills Admin.dmg`

### Linux:
```bash
npm run build:linux
```
Output: `dist/Chilly Chills Admin.AppImage`

## 🎯 Next Steps

1. ✅ Start the application
2. ✅ Login with manager credentials
3. ✅ Explore all sections
4. ✅ Test order management
5. ✅ Try menu management
6. ✅ Check analytics

## 💡 Tips

- Use keyboard shortcuts (coming soon)
- Hover over cards for animations
- Click refresh buttons to update data
- Use quick login buttons for faster testing
- Check toast notifications for status updates

## 📝 Default Test Data

The system comes with:
- 7 users (3 students, 2 cooks, 2 managers)
- 16 menu items
- Sample orders (if any created)
- 2 cook accounts with branch assignments

## 🆘 Need Help?

Check the main README.md for detailed documentation or visit the backend server documentation.

---

**Ready to go! Start with `npm start` in the admin-desktop folder** 🚀
