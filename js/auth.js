// Authentication management
class AuthManager {
    static init() {
        this.checkAuthStatus();
        this.setupEventListeners();
    }

    static checkAuthStatus() {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        
        if (token && user) {
            this.showUserMenu(user);
        } else {
            this.showLoginButton();
        }
    }

    static showUserMenu(user) {
        const authBtn = document.getElementById('auth-btn');
        const userMenu = document.getElementById('user-menu');
        const userName = document.getElementById('user-name');
        
        if (authBtn) authBtn.style.display = 'none';
        if (userMenu) {
            userMenu.style.display = 'flex';
            userName.textContent = user.username;
        }
    }

    static showLoginButton() {
        const authBtn = document.getElementById('auth-btn');
        const userMenu = document.getElementById('user-menu');
        
        if (authBtn) authBtn.style.display = 'block';
        if (userMenu) userMenu.style.display = 'none';
    }

    static setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', this.handleLogin.bind(this));
        }

        // Register form
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', this.handleRegister.bind(this));
        }
    }

    static async handleLogin(event) {
        event.preventDefault();
        
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        
        try {
            const response = await AuthAPI.login({
                usernameOrEmail: username,
                password: password
            });
            
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            
            showNotification('Login successful!');
            closeModal('login-modal');
            this.checkAuthStatus();
            
            // Redirect to dashboard if admin
            if (response.user.role === 'ADMIN') {
                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 1000);
            }
            
        } catch (error) {
            showNotification(error.message, 'error');
        }
    }

    static async handleRegister(event) {
        event.preventDefault();
        
        const username = document.getElementById('register-username').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const phone = document.getElementById('register-phone').value;
        const address = document.getElementById('register-address').value;
        
        try {
            const response = await AuthAPI.register({
                username,
                email,
                password,
                phone,
                address
            });
            
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            
            showNotification('Registration successful!');
            closeModal('register-modal');
            this.checkAuthStatus();
            
        } catch (error) {
            showNotification(error.message, 'error');
        }
    }

    static logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('cart');
        showNotification('Logged out successfully!');
        this.checkAuthStatus();
        
        // Redirect to home if on protected page
        if (window.location.pathname.includes('dashboard') || 
            window.location.pathname.includes('admin') ||
            window.location.pathname.includes('orders')) {
            window.location.href = 'index.html';
        }
    }

    static getCurrentUser() {
        return JSON.parse(localStorage.getItem('user') || 'null');
    }

    static isAuthenticated() {
        return !!localStorage.getItem('token');
    }

    static isAdmin() {
        const user = this.getCurrentUser();
        return user && user.role === 'ADMIN';
    }

    static requireAuth() {
        if (!this.isAuthenticated()) {
            showNotification('Please login to continue', 'error');
            handleAuth();
            return false;
        }
        return true;
    }

    static requireAdmin() {
        if (!this.isAdmin()) {
            showNotification('Admin access required', 'error');
            window.location.href = 'index.html';
            return false;
        }
        return true;
    }
}

// Global functions for HTML onclick handlers
function handleAuth() {
    if (AuthManager.isAuthenticated()) {
        // Show user menu or redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        openModal('login-modal');
    }
}

function logout() {
    AuthManager.logout();
}

function switchToRegister() {
    closeModal('login-modal');
    openModal('register-modal');
}

function switchToLogin() {
    closeModal('register-modal');
    openModal('login-modal');
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

// Initialize auth when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    AuthManager.init();
});