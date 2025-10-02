-- Sample data for Restaurant Management System
-- Note: Password for admin is 'admin123' and for testuser is 'password123'

-- Insert sample categories
INSERT INTO categories (name) VALUES
('Starters'),
('Main Course'),
('Desserts'),
('Drinks'),
('Appetizers'),
('Soups');

-- Insert admin user (password: admin123)
INSERT INTO users (username, email, password_hash, role, phone, address) VALUES
('admin', 'admin@restaurant.com', '$2a$10$X5wFWMLUrqXbNdVr8.6oWOvG8VU3UWKXjZ9F4Q4Y8YWE4lXuFHU6e', 'ADMIN', '+1234567890', '123 Admin Street, City, State');

-- Insert test user (password: password123)
INSERT INTO users (username, email, password_hash, role, phone, address) VALUES
('testuser', 'test@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'USER', '+1987654321', '456 User Avenue, City, State');

-- Insert sample menu items
INSERT INTO menu_items (name, description, price, image_url, category_id, is_available) VALUES
-- Starters
('Caesar Salad', 'Fresh romaine lettuce with caesar dressing, croutons and parmesan cheese', 12.99, 'https://example.com/caesar-salad.jpg', 1, true),
('Chicken Wings', 'Spicy buffalo wings served with ranch dip', 14.99, 'https://example.com/chicken-wings.jpg', 1, true),
('Mozzarella Sticks', 'Golden fried mozzarella with marinara sauce', 9.99, 'https://example.com/mozzarella-sticks.jpg', 1, true),

-- Main Course
('Grilled Salmon', 'Fresh Atlantic salmon with lemon herb butter', 24.99, 'https://example.com/grilled-salmon.jpg', 2, true),
('Ribeye Steak', 'Premium ribeye steak cooked to perfection', 32.99, 'https://example.com/ribeye-steak.jpg', 2, true),
('Chicken Alfredo', 'Creamy alfredo pasta with grilled chicken', 18.99, 'https://example.com/chicken-alfredo.jpg', 2, true),
('Margherita Pizza', 'Classic pizza with fresh mozzarella, basil and tomato sauce', 16.99, 'https://example.com/margherita-pizza.jpg', 2, true),

-- Desserts
('Chocolate Brownie', 'Rich chocolate brownie with vanilla ice cream', 8.99, 'https://example.com/chocolate-brownie.jpg', 3, true),
('Cheesecake', 'New York style cheesecake with berry compote', 7.99, 'https://example.com/cheesecake.jpg', 3, true),
('Tiramisu', 'Classic Italian tiramisu with espresso and mascarpone', 9.99, 'https://example.com/tiramisu.jpg', 3, true),

-- Drinks
('Fresh Orange Juice', 'Freshly squeezed orange juice', 4.99, 'https://example.com/orange-juice.jpg', 4, true),
('Cappuccino', 'Italian cappuccino with steamed milk', 5.99, 'https://example.com/cappuccino.jpg', 4, true),
('House Wine Red', 'Our signature red wine blend', 8.99, 'https://example.com/red-wine.jpg', 4, true),
('Craft Beer', 'Local craft beer on tap', 6.99, 'https://example.com/craft-beer.jpg', 4, true),

-- Appetizers
('Garlic Bread', 'Toasted bread with garlic butter and herbs', 6.99, 'https://example.com/garlic-bread.jpg', 5, true),
('Shrimp Cocktail', 'Fresh shrimp with cocktail sauce', 15.99, 'https://example.com/shrimp-cocktail.jpg', 5, true),

-- Soups
('Tomato Basil Soup', 'Creamy tomato soup with fresh basil', 7.99, 'https://example.com/tomato-soup.jpg', 6, true),
('Chicken Noodle Soup', 'Homemade chicken soup with vegetables', 8.99, 'https://example.com/chicken-soup.jpg', 6, true);

-- Insert sample reviews
INSERT INTO reviews (user_id, menu_item_id, rating, comment) VALUES
(2, 1, 5, 'Excellent Caesar salad! Fresh and crispy.'),
(2, 4, 4, 'The salmon was cooked perfectly, very flavorful.'),
(2, 8, 5, 'Best chocolate brownie I have ever had!');

-- Insert sample booking
INSERT INTO bookings (user_id, booking_date, booking_time, guests, notes) VALUES
(2, DATE_ADD(CURDATE(), INTERVAL 7 DAY), '19:00:00', 4, 'Anniversary dinner, window table preferred');
