const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('api', {
    // Authentication
    login: (credentials) => ipcRenderer.invoke('api:login', credentials),

    // Orders
    getOrders: () => ipcRenderer.invoke('api:getOrders'),
    updateOrder: (id, updates) => ipcRenderer.invoke('api:updateOrder', { id, updates }),

    // Users
    getUsers: () => ipcRenderer.invoke('api:getUsers'),
    updateUser: (id, updates) => ipcRenderer.invoke('api:updateUser', { id, updates }),

    // Menu
    getMenu: () => ipcRenderer.invoke('api:getMenu'),
    addMenuItem: (item) => ipcRenderer.invoke('api:addMenuItem', item),
    updateMenuItem: (id, updates) => ipcRenderer.invoke('api:updateMenuItem', { id, updates }),
    deleteMenuItem: (id) => ipcRenderer.invoke('api:deleteMenuItem', id),

    // Analytics
    getAnalytics: () => ipcRenderer.invoke('api:getAnalytics'),

    // Feedback
    getFeedback: () => ipcRenderer.invoke('api:getFeedback'),

    // Cooks
    getCooks: () => ipcRenderer.invoke('api:getCooks'),
    updateCook: (id, updates) => ipcRenderer.invoke('api:updateCook', { id, updates }),

    // Balance
    getBalanceOps: () => ipcRenderer.invoke('api:getBalanceOps'),

    // Payments
    processRefund: (paymentId, amount) => ipcRenderer.invoke('api:processRefund', { paymentId, amount }),

    // Dialog
    showMessage: (type, title, message) => ipcRenderer.invoke('dialog:showMessage', { type, title, message })
});

console.log('🔒 Preload script loaded - API bridge enabled');
