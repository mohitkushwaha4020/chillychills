// ===== Global State =====
let currentUser = null;
let currentSection = 'overview';
let allOrders = [];
let allUsers = [];
let allMenu = [];
let allCooks = [];

// ===== Utility Functions =====
function showLoading() {
    document.getElementById('loadingOverlay').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.add('hidden');
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function formatCurrency(amount) {
    return `₹${amount.toFixed(2)}`;
}

function formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getStatusClass(status) {
    return `status-${status.toLowerCase()}`;
}

// ===== Screen Management =====
function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function switchSection(sectionName) {
    currentSection = sectionName;

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-section="${sectionName}"]`)?.classList.add('active');

    // Update sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(`${sectionName}Section`)?.classList.add('active');

    // Load section data
    loadSectionData(sectionName);
}

// ===== Authentication =====
async function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const loginBtn = document.getElementById('loginBtn');
    const loginBtnText = document.getElementById('loginBtnText');
    const loginSpinner = document.getElementById('loginSpinner');
    const loginError = document.getElementById('loginError');

    loginBtnText.classList.add('hidden');
    loginSpinner.classList.remove('hidden');
    loginBtn.disabled = true;
    loginError.classList.add('hidden');

    try {
        const result = await window.api.login({ username, password });

        if (result.success && result.data.user) {
            const user = result.data.user;

            // Check if user is manager
            if (user.role !== 'manager') {
                throw new Error('Access denied. Only managers can login to admin panel.');
            }

            currentUser = user;
            document.getElementById('adminName').textContent = user.name || user.username;

            switchScreen('dashboardScreen');
            loadSectionData('overview');
            showToast('Welcome back, ' + (user.name || user.username) + '!', 'success');
        } else {
            throw new Error(result.error || 'Login failed');
        }
    } catch (error) {
        loginError.textContent = error.message || 'Login failed. Please try again.';
        loginError.classList.remove('hidden');
    } finally {
        loginBtnText.classList.remove('hidden');
        loginSpinner.classList.add('hidden');
        loginBtn.disabled = false;
    }
}

function handleLogout() {
    currentUser = null;
    switchScreen('loginScreen');
    document.getElementById('loginForm').reset();
    showToast('Logged out successfully', 'info');
}

// ===== Data Loading Functions =====
async function loadSectionData(section) {
    switch (section) {
        case 'overview':
            await loadOverview();
            break;
        case 'orders':
            await loadOrders();
            break;
        case 'menu':
            await loadMenu();
            break;
        case 'users':
            await loadUsers();
            break;
        case 'cooks':
            await loadCooks();
            break;
        case 'feedback':
            await loadFeedback();
            break;
        case 'analytics':
            await loadAnalytics();
            break;
    }
}

async function loadOverview() {
    showLoading();
    try {
        const [ordersResult, usersResult, menuResult] = await Promise.all([
            window.api.getOrders(),
            window.api.getUsers(),
            window.api.getMenu()
        ]);

        if (ordersResult.success) {
            allOrders = ordersResult.data;
            const totalRevenue = allOrders.reduce((sum, order) =>
                order.status === 'completed' ? sum + order.totalAmount : sum, 0
            );
            document.getElementById('totalRevenue').textContent = formatCurrency(totalRevenue);
            document.getElementById('totalOrders').textContent = allOrders.length;
            document.getElementById('ordersBadge').textContent =
                allOrders.filter(o => o.status === 'placed').length;

            // Show recent orders
            renderRecentOrders(allOrders.slice(0, 5));
        }

        if (usersResult.success) {
            allUsers = usersResult.data;
            document.getElementById('activeUsers').textContent = allUsers.length;
        }

        if (menuResult.success) {
            allMenu = menuResult.data;
            document.getElementById('menuItems').textContent = allMenu.length;
        }
    } catch (error) {
        showToast('Failed to load overview data', 'error');
    } finally {
        hideLoading();
    }
}

function renderRecentOrders(orders) {
    const container = document.getElementById('recentOrdersList');

    if (orders.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); padding: 2rem; text-align: center;">No orders yet</p>';
        return;
    }

    container.innerHTML = `
        <div class="table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Token</th>
                        <th>Customer</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Time</th>
                    </tr>
                </thead>
                <tbody>
                    ${orders.map(order => `
                        <tr>
                            <td><strong>${order.token}</strong></td>
                            <td>${order.userId || 'Guest'}</td>
                            <td><strong>${formatCurrency(order.totalAmount)}</strong></td>
                            <td><span class="status-badge ${getStatusClass(order.status)}">${order.status}</span></td>
                            <td>${formatDate(order.createdAt)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

async function loadOrders() {
    showLoading();
    try {
        const result = await window.api.getOrders();
        if (result.success) {
            allOrders = result.data;
            renderOrders(allOrders);
        }
    } catch (error) {
        showToast('Failed to load orders', 'error');
    } finally {
        hideLoading();
    }
}

function renderOrders(orders) {
    const container = document.getElementById('ordersContent');

    if (orders.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); padding: 2rem; text-align: center;">No orders found</p>';
        return;
    }

    container.innerHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Token</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Time</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${orders.map(order => `
                    <tr data-order-id="${order.id}">
                        <td><strong>${order.token}</strong></td>
                        <td>${order.userId || 'Guest'}</td>
                        <td>${order.items?.length || 0} items</td>
                        <td><strong>${formatCurrency(order.totalAmount)}</strong></td>
                        <td>${order.paymentMethod || 'N/A'}</td>
                        <td><span class="status-badge ${getStatusClass(order.status)}">${order.status}</span></td>
                        <td>${formatDate(order.createdAt)}</td>
                        <td>
                            <button class="btn-sm btn-edit" onclick="viewOrderDetails('${order.id}')">View</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function viewOrderDetails(orderId) {
    const order = allOrders.find(o => o.id === orderId);
    if (!order) return;

    const details = `
Order Token: ${order.token}
Customer: ${order.userId || 'Guest'}
Status: ${order.status}
Amount: ${formatCurrency(order.totalAmount)}
Payment: ${order.paymentMethod || 'N/A'}
Branch: ${order.branch || 'N/A'}
Time: ${formatDate(order.createdAt)}

Items:
${order.items?.map(item => `- ${item.name} x${item.quantity} - ${formatCurrency(item.price * item.quantity)}`).join('\n') || 'No items'}

${order.rejectionReason ? `\nRejection Reason: ${order.rejectionReason}` : ''}
${order.feedback ? `\nFeedback: ${order.feedback.rating}/5 - ${order.feedback.comment || ''}` : ''}
    `.trim();

    await window.api.showMessage('info', 'Order Details', details);
}

async function loadMenu() {
    showLoading();
    try {
        const result = await window.api.getMenu();
        if (result.success) {
            allMenu = result.data;
            renderMenu(allMenu);
        }
    } catch (error) {
        showToast('Failed to load menu', 'error');
    } finally {
        hideLoading();
    }
}

function renderMenu(menuItems) {
    const container = document.getElementById('menuContent');

    if (menuItems.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); padding: 2rem; text-align: center;">No menu items found</p>';
        return;
    }

    container.innerHTML = menuItems.map(item => `
        <div class="menu-card">
            <img class="menu-card-image" src="${item.image || 'https://via.placeholder.com/280x180?text=No+Image'}" alt="${item.name}">
            <div class="menu-card-content">
                <h3 class="menu-card-name">${item.name}</h3>
                <p class="menu-card-price">${formatCurrency(item.price)}</p>
                <p style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: var(--space-md);">
                    ${item.category} • ${item.branch || 'All'} • ${item.available ? '✅ Available' : '❌ Unavailable'}
                </p>
                <div class="menu-card-actions">
                    <button class="btn-sm btn-toggle" onclick="toggleMenuItem('${item.id}', ${!item.available})">
                        ${item.available ? 'Disable' : 'Enable'}
                    </button>
                    <button class="btn-sm btn-edit" onclick="editMenuItem('${item.id}')">Edit</button>
                    <button class="btn-sm btn-delete" onclick="deleteMenuItem('${item.id}')">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

async function toggleMenuItem(id, available) {
    try {
        const result = await window.api.updateMenuItem(id, { available });
        if (result.success) {
            showToast(`Item ${available ? 'enabled' : 'disabled'} successfully`, 'success');
            await loadMenu();
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        showToast('Failed to update item', 'error');
    }
}

async function editMenuItem(id) {
    const item = allMenu.find(m => m.id === id);
    if (!item) return;

    showToast('Edit functionality - Coming soon!', 'info');
}

async function deleteMenuItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
        const result = await window.api.deleteMenuItem(id);
        if (result.success) {
            showToast('Item deleted successfully', 'success');
            await loadMenu();
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        showToast('Failed to delete item', 'error');
    }
}

async function loadUsers() {
    showLoading();
    try {
        const result = await window.api.getUsers();
        if (result.success) {
            allUsers = result.data;
            renderUsers(allUsers);
        }
    } catch (error) {
        showToast('Failed to load users', 'error');
    } finally {
        hideLoading();
    }
}

function renderUsers(users) {
    const container = document.getElementById('usersContent');

    if (users.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); padding: 2rem; text-align: center;">No users found</p>';
        return;
    }

    container.innerHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Username</th>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Balance</th>
                    <th>Points</th>
                    <th>Email</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${users.map(user => `
                    <tr>
                        <td><strong>${user.username}</strong></td>
                        <td>${user.name || 'N/A'}</td>
                        <td><span class="status-badge ${getStatusClass(user.role)}">${user.role}</span></td>
                        <td>${formatCurrency(user.balance || 0)}</td>
                        <td>${user.loyaltyPoints || 0}</td>
                        <td>${user.email || 'N/A'}</td>
                        <td>
                            <button class="btn-sm btn-edit" onclick="viewUserDetails('${user.id}')">View</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function viewUserDetails(userId) {
    const user = allUsers.find(u => u.id === userId);
    if (!user) return;

    const details = `
Username: ${user.username}
Name: ${user.name || 'N/A'}
Role: ${user.role}
Balance: ${formatCurrency(user.balance || 0)}
Loyalty Points: ${user.loyaltyPoints || 0}
Email: ${user.email || 'N/A'}
Phone: ${user.phone || 'N/A'}
    `.trim();

    await window.api.showMessage('info', 'User Details', details);
}

async function loadCooks() {
    showLoading();
    try {
        const result = await window.api.getCooks();
        if (result.success) {
            allCooks = result.data;
            renderCooks(allCooks);
        }
    } catch (error) {
        showToast('Failed to load cooks', 'error');
    } finally {
        hideLoading();
    }
}

function renderCooks(cooks) {
    const container = document.getElementById('cooksContent');

    if (cooks.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); padding: 2rem; text-align: center;">No cooks found</p>';
        return;
    }

    container.innerHTML = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Branch</th>
                    <th>Orders Completed</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${cooks.map(cook => `
                    <tr>
                        <td><strong>${cook.name || cook.username}</strong></td>
                        <td>${cook.branch || 'N/A'}</td>
                        <td>${cook.ordersCompleted || 0}</td>
                        <td><span class="status-badge status-ready">Active</span></td>
                        <td>
                            <button class="btn-sm btn-edit" onclick="viewCookDetails('${cook.id}')">View</button>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

async function viewCookDetails(cookId) {
    const cook = allCooks.find(c => c.id === cookId);
    if (!cook) return;

    const details = `
Name: ${cook.name || cook.username}
Branch: ${cook.branch || 'N/A'}
Username: ${cook.username}
Orders Completed: ${cook.ordersCompleted || 0}
    `.trim();

    await window.api.showMessage('info', 'Cook Details', details);
}

async function loadFeedback() {
    showLoading();
    try {
        const result = await window.api.getFeedback();
        if (result.success) {
            renderFeedback(result.data);
        }
    } catch (error) {
        showToast('Failed to load feedback', 'error');
    } finally {
        hideLoading();
    }
}

function renderFeedback(feedback) {
    const container = document.getElementById('feedbackContent');

    if (feedback.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted); padding: 2rem; text-align: center;">No feedback yet</p>';
        return;
    }

    container.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--space-lg);">
            ${feedback.map(item => `
                <div class="menu-card">
                    <div class="menu-card-content">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-md);">
                            <span style="font-size: 1.5rem;">${'⭐'.repeat(item.rating || 0)}</span>
                            <span class="status-badge status-completed">${item.rating || 0}/5</span>
                        </div>
                        <p style="color: var(--text-secondary); margin-bottom: var(--space-sm);">${item.comment || 'No comment'}</p>
                        <p style="font-size: 0.75rem; color: var(--text-muted);">${formatDate(item.createdAt || Date.now())}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

async function loadAnalytics() {
    showLoading();
    try {
        const result = await window.api.getAnalytics();
        if (result.success && result.data) {
            renderAnalytics(result.data);
        } else {
            // Fallback if no analytics endpoint
            renderAnalytics({
                totalRevenue: allOrders.reduce((sum, o) => o.status === 'completed' ? sum + o.totalAmount : sum, 0),
                totalOrders: allOrders.length,
                averageOrderValue: allOrders.length > 0 ? allOrders.reduce((sum, o) => sum + o.totalAmount, 0) / allOrders.length : 0
            });
        }
    } catch (error) {
        showToast('Failed to load analytics', 'error');
    } finally {
        hideLoading();
    }
}

function renderAnalytics(data) {
    const container = document.getElementById('analyticsContent');

    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">💰</div>
                <div class="stat-details">
                    <p class="stat-label">Total Revenue</p>
                    <h3 class="stat-value">${formatCurrency(data.totalRevenue || 0)}</h3>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">🛎️</div>
                <div class="stat-details">
                    <p class="stat-label">Total Orders</p>
                    <h3 class="stat-value">${data.totalOrders || 0}</h3>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">📊</div>
                <div class="stat-details">
                    <p class="stat-label">Average Order Value</p>
                    <h3 class="stat-value">${formatCurrency(data.averageOrderValue || 0)}</h3>
                </div>
            </div>
        </div>
        <div style="margin-top: var(--space-2xl); padding: var(--space-xl); background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md);">
            <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: var(--space-lg);">📈 Performance Metrics</h2>
            <p style="color: var(--text-muted);">Detailed analytics coming soon...</p>
        </div>
    `;
}

// ===== Event Listeners =====
document.addEventListener('DOMContentLoaded', () => {
    // Login form
    document.getElementById('loginForm').addEventListener('submit', handleLogin);

    // Quick login buttons
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('username').value = btn.dataset.user;
            document.getElementById('password').value = 'manager123';
        });
    });

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);

    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            if (section) switchSection(section);
        });
    });

    // Refresh buttons
    document.getElementById('refreshOverview')?.addEventListener('click', () => loadOverview());
    document.getElementById('refreshOrders')?.addEventListener('click', () => loadOrders());
    document.getElementById('refreshUsers')?.addEventListener('click', () => loadUsers());
    document.getElementById('refreshCooks')?.addEventListener('click', () => loadCooks());
    document.getElementById('refreshFeedback')?.addEventListener('click', () => loadFeedback());
    document.getElementById('refreshAnalytics')?.addEventListener('click', () => loadAnalytics());

    // Order status filter
    document.getElementById('orderStatusFilter')?.addEventListener('change', (e) => {
        const status = e.target.value;
        const filtered = status === 'all' ? allOrders : allOrders.filter(o => o.status === status);
        renderOrders(filtered);
    });

    // Add menu item button
    document.getElementById('addMenuItemBtn')?.addEventListener('click', () => {
        showToast('Add item functionality - Coming soon!', 'info');
    });
});

console.log('✅ Admin Panel JavaScript loaded');
