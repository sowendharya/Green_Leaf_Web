// Shopping cart management
class CartManager {
    static init() {
        this.loadCart();
        this.updateCartDisplay();
    }

    static loadCart() {
        const savedCart = localStorage.getItem('cart');
        this.cart = savedCart ? JSON.parse(savedCart) : [];
    }

    static saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    static addItem(menuItem, quantity = 1) {
        const existingItem = this.cart.find(item => item.id === menuItem.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                id: menuItem.id,
                name: menuItem.name,
                price: menuItem.price,
                quantity: quantity,
                image: menuItem.image || '🍽️'
            });
        }
        
        this.saveCart();
        this.updateCartDisplay();
        showNotification(`${menuItem.name} added to cart!`);
    }

    static removeItem(itemId) {
        this.cart = this.cart.filter(item => item.id !== itemId);
        this.saveCart();
        this.updateCartDisplay();
    }

    static updateQuantity(itemId, quantity) {
        const item = this.cart.find(item => item.id === itemId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(itemId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.updateCartDisplay();
            }
        }
    }

    static clearCart() {
        this.cart = [];
        this.saveCart();
        this.updateCartDisplay();
    }

    static getTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    static getItemCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    static updateCartDisplay() {
        this.updateCartCount();
        this.updateCartItems();
        this.updateCartTotal();
    }

    static updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            const count = this.getItemCount();
            cartCount.textContent = count;
            cartCount.style.display = count > 0 ? 'inline' : 'none';
        }
    }

    static updateCartItems() {
        const cartItems = document.getElementById('cart-items');
        if (!cartItems) return;

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
            return;
        }

        cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} each</p>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="CartManager.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="CartManager.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="CartManager.removeItem(${item.id})">🗑️</button>
                </div>
            </div>
        `).join('');
    }

    static updateCartTotal() {
        const cartTotal = document.getElementById('cart-total');
        if (cartTotal) {
            cartTotal.textContent = this.getTotal().toFixed(2);
        }
    }

    static async checkout() {
        if (!AuthManager.isAuthenticated()) {
            showNotification('Please login to place an order', 'error');
            handleAuth();
            return;
        }

        if (this.cart.length === 0) {
            showNotification('Your cart is empty', 'error');
            return;
        }

        try {
            const orderData = {
                orderItems: this.cart.map(item => ({
                    menuItemId: item.id,
                    quantity: item.quantity
                })),
                address: this.getDeliveryAddress()
            };

            const response = await OrderAPI.createOrder(orderData);
            
            showNotification('Order placed successfully!');
            this.clearCart();
            toggleCart();
            
            // Redirect to orders page
            setTimeout(() => {
                window.location.href = 'orders.html';
            }, 1500);
            
        } catch (error) {
            showNotification(error.message, 'error');
        }
    }

    static getDeliveryAddress() {
        const user = AuthManager.getCurrentUser();
        return user ? user.address : 'Default address';
    }
}

// Global functions for HTML onclick handlers
function toggleCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
    }
}

function checkout() {
    CartManager.checkout();
}

function addToCart(menuItem, quantity = 1) {
    CartManager.addItem(menuItem, quantity);
}

// Initialize cart when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    CartManager.init();
});

// Add styles for cart item controls
const cartStyles = document.createElement('style');
cartStyles.textContent = `
    .cart-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem;
        border-bottom: 1px solid #eee;
    }

    .cart-item-info h4 {
        margin-bottom: 0.5rem;
        color: var(--text-dark);
    }

    .cart-item-info p {
        color: var(--text-light);
        font-size: 0.9rem;
    }

    .cart-item-controls {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 0.5rem;
    }

    .quantity-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .quantity-btn {
        background: var(--primary-color);
        color: var(--white);
        border: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        cursor: pointer;
        font-weight: bold;
        transition: background 0.3s ease;
    }

    .quantity-btn:hover {
        background: #d4940d;
    }

    .quantity {
        min-width: 30px;
        text-align: center;
        font-weight: bold;
    }

    .remove-btn {
        background: #ff4444;
        color: white;
        border: none;
        padding: 0.3rem 0.5rem;
        border-radius: 4px;
        cursor: pointer;
        font-size: 0.8rem;
        transition: background 0.3s ease;
    }

    .remove-btn:hover {
        background: #cc0000;
    }

    .empty-cart {
        text-align: center;
        color: var(--text-light);
        font-style: italic;
        padding: 2rem;
    }
`;
document.head.appendChild(cartStyles);