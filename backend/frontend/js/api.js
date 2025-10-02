// API Configuration
const API_BASE_URL = 'http://localhost:8080/api/v1';

// API utility functions
class API {
    static async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const token = localStorage.getItem('token');
        
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    static async get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    }

    static async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    static async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    static async delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }

    static async patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    }
}

// Authentication API
class AuthAPI {
    static async login(credentials) {
        return API.post('/auth/login', credentials);
    }

    static async register(userData) {
        return API.post('/auth/register', userData);
    }

    static logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.reload();
    }
}

// Menu API
class MenuAPI {
    static async getMenuItems(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        return API.get(`/menu${queryString ? '?' + queryString : ''}`);
    }

    static async getMenuItem(id) {
        return API.get(`/menu/${id}`);
    }

    static async createMenuItem(data) {
        return API.post('/menu', data);
    }

    static async updateMenuItem(id, data) {
        return API.put(`/menu/${id}`, data);
    }

    static async deleteMenuItem(id) {
        return API.delete(`/menu/${id}`);
    }

    static async getMenuItemRating(id) {
        return API.get(`/menu/${id}/rating`);
    }
}

// Category API
class CategoryAPI {
    static async getCategories() {
        return API.get('/categories');
    }

    static async createCategory(data) {
        return API.post('/categories', data);
    }

    static async updateCategory(id, data) {
        return API.put(`/categories/${id}`, data);
    }

    static async deleteCategory(id) {
        return API.delete(`/categories/${id}`);
    }
}

// Order API
class OrderAPI {
    static async createOrder(orderData) {
        return API.post('/orders', orderData);
    }

    static async getOrder(id) {
        return API.get(`/orders/${id}`);
    }

    static async getMyOrders() {
        return API.get('/orders/my');
    }

    static async getAllOrders() {
        return API.get('/orders');
    }

    static async updateOrderStatus(id, status) {
        return API.patch(`/orders/${id}/status`, { status });
    }

    static async getOrdersByStatus(status) {
        return API.get(`/orders/status/${status}`);
    }
}

// Booking API
class BookingAPI {
    static async createBooking(bookingData) {
        return API.post('/bookings', bookingData);
    }

    static async getMyBookings() {
        return API.get('/bookings/my');
    }

    static async getAllBookings() {
        return API.get('/bookings');
    }

    static async cancelBooking(id) {
        return API.delete(`/bookings/${id}`);
    }
}

// Review API
class ReviewAPI {
    static async createReview(reviewData) {
        return API.post('/reviews', reviewData);
    }

    static async getMenuItemReviews(menuItemId) {
        return API.get(`/reviews/menu-item/${menuItemId}`);
    }

    static async getMyReviews() {
        return API.get('/reviews/my');
    }

    static async updateReview(id, reviewData) {
        return API.put(`/reviews/${id}`, reviewData);
    }

    static async deleteReview(id) {
        return API.delete(`/reviews/${id}`);
    }

    static async getReviewStats(menuItemId) {
        return API.get(`/reviews/menu-item/${menuItemId}/stats`);
    }
}

// Utility functions
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);