// Main application logic
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

function initializePage() {
    // Add floating elements to home page
    // if (document.querySelector('.interactive-elements')) {
    //     startFloatingElements();
    // }
    
    // Initialize typewriter effect on home page
    if (document.querySelector('.tagline')) {
        typeWriter();
    }
    
    // Initialize menu functionality on menu page
    if (document.querySelector('.menu-grid')) {
        initializeMenu();
    }
    
    // Initialize booking form
    if (document.querySelector('.booking-form')) {
        initializeBooking();
    }
    
    // Initialize contact form
    if (document.querySelector('.message-form')) {
        initializeContact();
    }
    
    // Initialize dashboard if present
    if (document.querySelector('.dashboard-content')) {
        initializeDashboard();
    }
    
    // Initialize admin panel if present
    if (document.querySelector('.admin-content')) {
        initializeAdmin();
    }
    
    // Add smooth scrolling
    addSmoothScrolling();
    
    // Add interactive animations
    addInteractiveAnimations();
}

// Floating elements animation
function startFloatingElements() {
    function createFloatingElement() {
        const elements = ['🍃', '🌿', '🍽️', '🥗', '🍛'];
        const element = document.createElement('div');
        element.className = 'floating-element';
        element.textContent = elements[Math.floor(Math.random() * elements.length)];
        element.style.left = Math.random() * 100 + 'vw';
        element.style.animationDuration = (Math.random() * 5 + 5) + 's';
        
        document.querySelector('.interactive-elements').appendChild(element);
        
        setTimeout(() => {
            element.remove();
        }, 10000);
    }

    setInterval(createFloatingElement, 2000);
}

// Typewriter effect
function typeWriter() {
    const tagline = document.querySelector('.tagline');
    const text = 'Crafted with Love, Served with Soul';
    tagline.textContent = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            tagline.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    
    setTimeout(type, 1000);
}

// Food image animation
// function animateFood(element) {
//     element.style.transform = 'scale(1.2) rotate(360deg)';
//     element.style.background = 'linear-gradient(45deg, #ff6b35, #d4a017, #f7931e)';
//     setTimeout(() => {
//         element.style.transform = 'scale(1) rotate(0deg)';
//         element.style.background = 'linear-gradient(45deg, #ff6b35, #f7931e)';
//     }, 500);
// }

// Menu Page Functionality
async function initializeMenu() {
    try {
        await loadCategories();
        await loadMenuItems();
        setupMenuFilters();
    } catch (error) {
        console.error('Error initializing menu:', error);
        showNotification('Error loading menu data', 'error');
    }
}

async function loadCategories() {
    try {
        const categories = await CategoryAPI.getCategories();
        const categoryList = document.querySelector('.category-list');
        
        if (categoryList && categories.length > 0) {
            // Keep the "All Items" category and add API categories
            const existingAllItems = categoryList.querySelector('.category-item');
            categoryList.innerHTML = '';
            
            // Add "All Items" back
            if (existingAllItems) {
                categoryList.appendChild(existingAllItems);
            }
            
            // Add categories from API
            categories.forEach(category => {
                const categoryElement = document.createElement('div');
                categoryElement.className = 'category-item';
                categoryElement.onclick = () => filterMenu(category.name.toLowerCase(), categoryElement);
                categoryElement.innerHTML = `
                    <div class="category-image">${getCategoryIcon(category.name)}</div>
                    <span>${category.name}</span>
                `;
                categoryList.appendChild(categoryElement);
            });
        }
    } catch (error) {
        console.error('Error loading categories:', error);
    }
}

async function loadMenuItems() {
    try {
        const response = await MenuAPI.getMenuItems();
        const menuItems = response.content || response; // Handle paginated response
        const menuGrid = document.querySelector('.menu-grid');
        
        if (menuGrid && menuItems.length > 0) {
            menuGrid.innerHTML = menuItems.map(item => `
                <div class="menu-item" data-category="${item.category?.name?.toLowerCase() || 'other'}" data-price="${item.price}">
                    <button class="add-btn" onclick="addToCartFromMenu(${item.id}, '${item.name}', ${item.price})">+</button>
                    <div class="menu-item-image">${getMenuItemIcon(item.category?.name)}</div>
                    <h3>${item.name}</h3>
                    <p class="description">${item.description || ''}</p>
                    <p class="price">$${item.price.toFixed(2)}</p>
                    <div class="rating-display" id="rating-${item.id}">Loading...</div>
                </div>
            `).join('');
            
            // Load ratings for each item
            menuItems.forEach(item => loadItemRating(item.id));
        }
    } catch (error) {
        console.error('Error loading menu items:', error);
    }
}

async function loadItemRating(itemId) {
    try {
        const rating = await MenuAPI.getMenuItemRating(itemId);
        const ratingElement = document.getElementById(`rating-${itemId}`);
        if (ratingElement && rating) {
            ratingElement.innerHTML = `⭐ ${rating.toFixed(1)}`;
        } else if (ratingElement) {
            ratingElement.innerHTML = '⭐ New';
        }
    } catch (error) {
        const ratingElement = document.getElementById(`rating-${itemId}`);
        if (ratingElement) {
            ratingElement.innerHTML = '⭐ New';
        }
    }
}

function addToCartFromMenu(id, name, price) {
    const menuItem = { id, name, price };
    CartManager.addItem(menuItem);
    
    // Visual feedback
    const btn = event.target;
    btn.textContent = '✓';
    btn.style.background = '#4CAF50';
    setTimeout(() => {
        btn.textContent = '+';
        btn.style.background = '#f4a500';
    }, 1000);
}

function setupMenuFilters() {
    // Add event listeners to filter checkboxes
    document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', applyFilters);
    });
}

function filterMenu(category, element) {
    // Remove active class from all categories
    document.querySelectorAll('.category-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to clicked category
    if (element) {
        element.classList.add('active');
    }
    
    // Filter menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 10);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

function applyFilters() {
    const priceFilters = Array.from(document.querySelectorAll('input[name="price"]:checked')).map(cb => cb.value);
    const dietaryFilters = Array.from(document.querySelectorAll('input[name="dietary"]:checked')).map(cb => cb.value);
    
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        const price = parseFloat(item.dataset.price);
        let showItem = true;
        
        // Apply price filters
        if (priceFilters.length > 0) {
            let priceMatch = false;
            priceFilters.forEach(filter => {
                if (filter === 'under-10' && price < 10) priceMatch = true;
                if (filter === '10-20' && price >= 10 && price <= 20) priceMatch = true;
            });
            if (!priceMatch) showItem = false;
        }
        
        if (showItem) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 10);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Booking functionality
function initializeBooking() {
    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleBookingSubmit);
    }
}

async function handleBookingSubmit(event) {
    event.preventDefault();
    
    if (!AuthManager.requireAuth()) return;
    
    const formData = new FormData(event.target);
    const bookingData = {
        customerName: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        bookingDate: formData.get('date'),
        bookingTime: formData.get('time'),
        numberOfGuests: parseInt(formData.get('guests')),
        specialRequests: formData.get('requests') || null
    };
    
    try {
        await BookingAPI.createBooking(bookingData);
        showNotification('Booking confirmed successfully!');
        event.target.reset();
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

// Contact functionality
function initializeContact() {
    const contactForm = document.querySelector('.message-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // FAQ functionality
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            faqItem.classList.toggle('active');
        });
    });
}

function handleContactSubmit(event) {
    event.preventDefault();
    showNotification('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

// Dashboard functionality
async function initializeDashboard() {
    if (!AuthManager.requireAuth()) return;
    
    try {
        await loadUserOrders();
        await loadUserBookings();
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

async function loadUserOrders() {
    try {
        const orders = await OrderAPI.getMyOrders();
        const ordersContainer = document.getElementById('user-orders');
        
        if (ordersContainer) {
            if (orders.length === 0) {
                ordersContainer.innerHTML = '<p>No orders found.</p>';
            } else {
                ordersContainer.innerHTML = orders.map(order => `
                    <div class="order-card">
                        <h4>Order #${order.id}</h4>
                        <p>Status: <span class="status ${order.status.toLowerCase()}">${order.status}</span></p>
                        <p>Total: $${order.totalAmount.toFixed(2)}</p>
                        <p>Date: ${new Date(order.orderDate).toLocaleDateString()}</p>
                    </div>
                `).join('');
            }
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

async function loadUserBookings() {
    try {
        const bookings = await BookingAPI.getMyBookings();
        const bookingsContainer = document.getElementById('user-bookings');
        
        if (bookingsContainer) {
            if (bookings.length === 0) {
                bookingsContainer.innerHTML = '<p>No bookings found.</p>';
            } else {
                bookingsContainer.innerHTML = bookings.map(booking => `
                    <div class="booking-card">
                        <h4>${booking.customerName}</h4>
                        <p>Date: ${new Date(booking.bookingDate).toLocaleDateString()}</p>
                        <p>Time: ${booking.bookingTime}</p>
                        <p>Guests: ${booking.numberOfGuests}</p>
                        <button onclick="cancelBooking(${booking.id})" class="cancel-btn">Cancel</button>
                    </div>
                `).join('');
            }
        }
    } catch (error) {
        console.error('Error loading bookings:', error);
    }
}

async function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        try {
            await BookingAPI.cancelBooking(bookingId);
            showNotification('Booking cancelled successfully');
            loadUserBookings();
        } catch (error) {
            showNotification(error.message, 'error');
        }
    }
}

// Admin functionality
async function initializeAdmin() {
    if (!AuthManager.requireAdmin()) return;
    
    try {
        await loadAllOrders();
        await loadAllBookings();
        setupAdminForms();
    } catch (error) {
        console.error('Error loading admin panel:', error);
    }
}

async function loadAllOrders() {
    try {
        const orders = await OrderAPI.getAllOrders();
        const ordersContainer = document.getElementById('admin-orders');
        
        if (ordersContainer) {
            ordersContainer.innerHTML = orders.map(order => `
                <div class="admin-order-card">
                    <h4>Order #${order.id}</h4>
                    <p>Customer: ${order.user.username}</p>
                    <p>Status: 
                        <select onchange="updateOrderStatus(${order.id}, this.value)">
                            <option value="PENDING" ${order.status === 'PENDING' ? 'selected' : ''}>Pending</option>
                            <option value="CONFIRMED" ${order.status === 'CONFIRMED' ? 'selected' : ''}>Confirmed</option>
                            <option value="PREPARING" ${order.status === 'PREPARING' ? 'selected' : ''}>Preparing</option>
                            <option value="READY" ${order.status === 'READY' ? 'selected' : ''}>Ready</option>
                            <option value="DELIVERED" ${order.status === 'DELIVERED' ? 'selected' : ''}>Delivered</option>
                            <option value="CANCELLED" ${order.status === 'CANCELLED' ? 'selected' : ''}>Cancelled</option>
                        </select>
                    </p>
                    <p>Total: $${order.totalAmount.toFixed(2)}</p>
                    <p>Date: ${new Date(order.orderDate).toLocaleDateString()}</p>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading admin orders:', error);
    }
}

async function updateOrderStatus(orderId, status) {
    try {
        await OrderAPI.updateOrderStatus(orderId, status);
        showNotification('Order status updated successfully');
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

async function loadAllBookings() {
    try {
        const bookings = await BookingAPI.getAllBookings();
        const bookingsContainer = document.getElementById('admin-bookings');
        
        if (bookingsContainer) {
            bookingsContainer.innerHTML = bookings.map(booking => `
                <div class="admin-booking-card">
                    <h4>${booking.customerName}</h4>
                    <p>Email: ${booking.email}</p>
                    <p>Phone: ${booking.phone}</p>
                    <p>Date: ${new Date(booking.bookingDate).toLocaleDateString()}</p>
                    <p>Time: ${booking.bookingTime}</p>
                    <p>Guests: ${booking.numberOfGuests}</p>
                    ${booking.specialRequests ? `<p>Requests: ${booking.specialRequests}</p>` : ''}
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading admin bookings:', error);
    }
}

function setupAdminForms() {
    // Setup menu item form
    const menuForm = document.getElementById('menu-item-form');
    if (menuForm) {
        menuForm.addEventListener('submit', handleMenuItemSubmit);
    }
    
    // Setup category form
    const categoryForm = document.getElementById('category-form');
    if (categoryForm) {
        categoryForm.addEventListener('submit', handleCategorySubmit);
    }
}

async function handleMenuItemSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const menuItemData = {
        name: formData.get('name'),
        description: formData.get('description'),
        price: parseFloat(formData.get('price')),
        categoryId: parseInt(formData.get('categoryId')),
        available: formData.get('available') === 'on'
    };
    
    try {
        await MenuAPI.createMenuItem(menuItemData);
        showNotification('Menu item created successfully');
        event.target.reset();
        if (document.querySelector('.menu-grid')) {
            loadMenuItems();
        }
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

async function handleCategorySubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const categoryData = {
        name: formData.get('name'),
        description: formData.get('description')
    };
    
    try {
        await CategoryAPI.createCategory(categoryData);
        showNotification('Category created successfully');
        event.target.reset();
        if (document.querySelector('.category-list')) {
            loadCategories();
        }
    } catch (error) {
        showNotification(error.message, 'error');
    }
}

// Utility functions
function getCategoryIcon(categoryName) {
    const icons = {
        'starters': '🥗',
        'main course': '🍛',
        'desserts': '🍰',
        'beverages': '🥤',
        'appetizers': '🍤',
        'soups': '🍜',
        'salads': '🥙'
    };
    return icons[categoryName.toLowerCase()] || '🍽️';
}

function getMenuItemIcon(categoryName) {
    return getCategoryIcon(categoryName || 'other');
}

function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function addInteractiveAnimations() {
    // Process step interactions
    document.querySelectorAll('.process-step').forEach(step => {
        step.addEventListener('click', function() {
            this.style.transform = 'scale(1.05) translateY(-20px)';
            this.style.background = 'linear-gradient(135deg, #fff, #f4e4a6)';
            setTimeout(() => {
                this.style.transform = 'translateY(-15px)';
                this.style.background = 'white';
            }, 300);
        });
    });

    // Food image ripple effect
    document.querySelectorAll('.food-image').forEach((img, index) => {
        img.addEventListener('mouseenter', function() {
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(212, 160, 23, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
            `;
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Add ripple animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Logo color animation
    const logo = document.querySelector('.restaurant-logo');
    if (logo) {
        setInterval(() => {
            const colors = ['#ff6b35', '#d4a017', '#2c4a1e', '#f7931e'];
            logo.style.background = colors[Math.floor(Math.random() * colors.length)];
        }, 2000);
    }
}