const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const axios = require('axios');

let mainWindow;

// API Base URL
const API_URL = 'http://localhost:3001/api';

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1200,
        minHeight: 700,
        backgroundColor: '#000000',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        },
        icon: path.join(__dirname, 'assets', 'icon.png'),
        show: false,
        titleBarStyle: 'default',
        frame: true
    });

    mainWindow.loadFile('index.html');

    // Show window when ready to prevent visual flash
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
    });

    // Open DevTools in development
    if (process.argv.includes('--dev')) {
        mainWindow.webContents.openDevTools();
    }

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

// IPC Handlers for API calls

// Authentication
ipcMain.handle('api:login', async (event, credentials) => {
    try {
        const response = await axios.post(`${API_URL}/auth/login`, credentials);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Get all orders
ipcMain.handle('api:getOrders', async () => {
    try {
        const response = await axios.get(`${API_URL}/orders`);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Update order
ipcMain.handle('api:updateOrder', async (event, { id, updates }) => {
    try {
        const response = await axios.put(`${API_URL}/orders/${id}`, updates);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Get all users
ipcMain.handle('api:getUsers', async () => {
    try {
        const response = await axios.get(`${API_URL}/users`);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Update user
ipcMain.handle('api:updateUser', async (event, { id, updates }) => {
    try {
        const response = await axios.put(`${API_URL}/users/${id}`, updates);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Get menu items
ipcMain.handle('api:getMenu', async () => {
    try {
        const response = await axios.get(`${API_URL}/menu`);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Add menu item
ipcMain.handle('api:addMenuItem', async (event, item) => {
    try {
        const response = await axios.post(`${API_URL}/menu`, item);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Update menu item
ipcMain.handle('api:updateMenuItem', async (event, { id, updates }) => {
    try {
        const response = await axios.put(`${API_URL}/menu/${id}`, updates);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Delete menu item
ipcMain.handle('api:deleteMenuItem', async (event, id) => {
    try {
        const response = await axios.delete(`${API_URL}/menu/${id}`);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Get analytics
ipcMain.handle('api:getAnalytics', async () => {
    try {
        const response = await axios.get(`${API_URL}/analytics`);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Get feedback
ipcMain.handle('api:getFeedback', async () => {
    try {
        const response = await axios.get(`${API_URL}/feedback`);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Get cooks
ipcMain.handle('api:getCooks', async () => {
    try {
        const response = await axios.get(`${API_URL}/cooks`);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Update cook
ipcMain.handle('api:updateCook', async (event, { id, updates }) => {
    try {
        const response = await axios.put(`${API_URL}/cooks/${id}`, updates);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Get balance operations
ipcMain.handle('api:getBalanceOps', async () => {
    try {
        const response = await axios.get(`${API_URL}/balance/operations`);
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Process refund
ipcMain.handle('api:processRefund', async (event, { paymentId, amount }) => {
    try {
        const response = await axios.post(`${API_URL}/payments/refund`, {
            paymentId,
            amount
        });
        return { success: true, data: response.data };
    } catch (error) {
        return { success: false, error: error.response?.data?.error || error.message };
    }
});

// Show dialog
ipcMain.handle('dialog:showMessage', async (event, { type, title, message }) => {
    return await dialog.showMessageBox(mainWindow, {
        type: type || 'info',
        title: title || 'Message',
        message: message || ''
    });
});

console.log('🚀 Chilly Chills Admin Desktop App Started');
