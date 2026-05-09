# 🌶️ Chilly Chills Admin Desktop Application

A professional Electron-based desktop application for managing the Chilly Chills food ordering system.

## ✨ Features

### 🔐 Authentication
- Secure login system for managers/administrators
- Quick login buttons for testing
- Session management

### 📊 Dashboard Overview
- Real-time statistics (revenue, orders, users, menu items)
- Recent orders display
- Quick access to all sections

### 🛎️ Order Management
- View all orders with detailed information
- Filter by status (placed, accepted, preparing, ready, completed, cancelled)
- View individual order details
- Process refunds
- Real-time order updates

### 📋 Menu Management
- View all menu items in grid layout
- Enable/disable items
- Edit item details
- Delete items
- Add new items
- Category and branch filtering

### 👥 User Management
- View all users (students, cooks, managers)
- Check user balances and loyalty points
- View user details
- Manage user accounts

### 👨‍🍳 Cook Management
- View all cooks
- Check cook performance
- View cook details
- Branch management

### 💬 Feedback
- View customer feedback
- Rating system display
- Feedback analytics

### 📈 Analytics & Reports
- Revenue analytics
- Order statistics
- Performance metrics
- Comprehensive reporting

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Backend server running on http://localhost:3001

### Installation

1. Navigate to the admin-desktop folder:
```bash
cd admin-desktop
```

2. Install dependencies:
```bash
npm install
```

3. Start the application:
```bash
npm start
```

### Development Mode
To run with DevTools open:
```bash
npm run dev
```

### Building for Production

**Windows:**
```bash
npm run build:win
```

**macOS:**
```bash
npm run build:mac
```

**Linux:**
```bash
npm run build:linux
```

The built application will be in the `dist` folder.

## 🎨 Design

The application follows the Chilly Chills brand design:
- **Color Scheme:** Black background with orange accent (#FF7B2F)
- **Typography:** Outfit for UI, Pacifico for branding
- **Theme:** Modern dark theme with glassmorphism effects
- **Layout:** Sidebar navigation with main content area

## 🔑 Default Credentials

### Manager Accounts:
- **Username:** `manager_test_001` | **Password:** `manager123`
- **Username:** `admin_jack` | **Password:** `manager123`

## 📡 API Endpoints

The application connects to the following backend endpoints:

- `POST /api/auth/login` - Authentication
- `GET /api/orders` - Get all orders
- `PUT /api/orders/:id` - Update order
- `GET /api/users` - Get all users
- `PUT /api/users/:id` - Update user
- `GET /api/menu` - Get menu items
- `POST /api/menu` - Add menu item
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item
- `GET /api/analytics` - Get analytics data
- `GET /api/feedback` - Get feedback
- `GET /api/cooks` - Get cooks
- `PUT /api/cooks/:id` - Update cook
- `POST /api/payments/refund` - Process refund

## 📁 Project Structure

```
admin-desktop/
├── main.js              # Electron main process
├── preload.js           # Preload script (API bridge)
├── index.html           # Main HTML file
├── styles.css           # Complete styling
├── app.js               # Application logic
├── package.json         # Dependencies and scripts
├── assets/              # Application assets
│   └── icon.png        # Application icon
└── README.md           # This file
```

## 🔧 Technologies Used

- **Electron 28** - Desktop application framework
- **Vanilla JavaScript** - No framework dependencies
- **HTML5 & CSS3** - Modern web standards
- **Axios** - HTTP client for API calls
- **Node.js IPC** - Secure communication between processes

## 🛠️ Development

### Key Files:

- **main.js**: Electron main process, creates window and handles IPC
- **preload.js**: Security bridge between renderer and main process
- **app.js**: All application logic and UI management
- **styles.css**: Complete styling matching Chilly Chills theme
- **index.html**: Application structure and layout

### Adding New Features:

1. Add API handler in `main.js`
2. Expose API in `preload.js`
3. Call API from `app.js`
4. Update UI in `index.html` and `styles.css`

## 🔒 Security

- **No Node Integration:** `nodeIntegration: false`
- **Context Isolation:** `contextIsolation: true`
- **Secure IPC:** All API calls through secure IPC bridge
- **Preload Script:** Safe API exposure using contextBridge

## 📝 Notes

- Ensure backend server is running before starting the app
- Default API URL is http://localhost:3001/api
- Only manager role accounts can access the admin panel
- Application automatically saves window size and position

## 🎯 Future Enhancements

- [ ] Real-time Socket.io integration
- [ ] Export reports to PDF/Excel
- [ ] Advanced analytics with charts
- [ ] Dark/Light theme toggle
- [ ] Keyboard shortcuts
- [ ] Multi-language support
- [ ] Automatic updates
- [ ] Database backup/restore
- [ ] Advanced search and filtering
- [ ] Notification system

## 📞 Support

For issues or questions, check the main project documentation or contact the development team.

## 📄 License

MIT License - See main project for details.

---

**Version:** 1.0.0
**Last Updated:** February 2026
**Developed for:** Chilly Chills Food Ordering System
