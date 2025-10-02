-- Restaurant Management System - Sample Data
-- Run these queries after the Spring Boot application creates the tables

USE restaurant_db;

-- Insert Users (Admin and Test Users)
INSERT INTO users (username, email, password, phone, address, role, created_at) VALUES
('admin', 'admin@restaurant.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+1234567890', '123 Admin St, City, State', 'ADMIN', NOW()),
('testuser', 'test@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+1234567891', '456 User Ave, City, State', 'USER', NOW()),
('john_doe', 'john@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+1234567892', '789 Main St, City, State', 'USER', NOW()),
('jane_smith', 'jane@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '+1234567893', '321 Oak Rd, City, State', 'USER', NOW());

-- Insert Categories
INSERT INTO categories (name, description, created_at) VALUES
('Starters', 'Delicious appetizers to start your meal', NOW()),
('Main Course', 'Hearty main dishes for your satisfaction', NOW()),
('Desserts', 'Sweet treats to end your meal perfectly', NOW()),
('Beverages', 'Refreshing drinks and beverages', NOW()),
('Salads', 'Fresh and healthy salad options', NOW()),
('Soups', 'Warm and comforting soup varieties', NOW());

-- Insert Menu Items
INSERT INTO menu_items (name, description, price, category_id, available, created_at) VALUES
-- Starters
('Garlic Bread', 'Crispy bread with garlic butter and herbs', 8.99, 1, true, NOW()),
('Chicken Wings', 'Spicy buffalo wings with ranch dip', 12.99, 1, true, NOW()),
('Mozzarella Sticks', 'Golden fried mozzarella with marinara sauce', 9.99, 1, true, NOW()),
('Nachos Supreme', 'Loaded nachos with cheese, jalapeños, and sour cream', 11.99, 1, true, NOW()),

-- Main Course
('Grilled Chicken', 'Herb-seasoned grilled chicken breast with vegetables', 18.99, 2, true, NOW()),
('Beef Burger', 'Juicy beef patty with lettuce, tomato, and fries', 15.99, 2, true, NOW()),
('Pasta Carbonara', 'Creamy pasta with bacon and parmesan cheese', 16.99, 2, true, NOW()),
('Fish and Chips', 'Beer-battered fish with crispy fries', 17.99, 2, true, NOW()),
('Vegetable Stir Fry', 'Fresh vegetables in savory sauce with rice', 14.99, 2, true, NOW()),
('BBQ Ribs', 'Tender pork ribs with BBQ sauce and coleslaw', 22.99, 2, true, NOW()),

-- Desserts
('Chocolate Cake', 'Rich chocolate cake with vanilla ice cream', 7.99, 3, true, NOW()),
('Cheesecake', 'New York style cheesecake with berry sauce', 8.99, 3, true, NOW()),
('Ice Cream Sundae', 'Three scoops with toppings and whipped cream', 6.99, 3, true, NOW()),
('Apple Pie', 'Homemade apple pie with cinnamon', 7.49, 3, true, NOW()),

-- Beverages
('Fresh Orange Juice', 'Freshly squeezed orange juice', 4.99, 4, true, NOW()),
('Coffee', 'Premium roasted coffee', 3.99, 4, true, NOW()),
('Iced Tea', 'Refreshing iced tea with lemon', 3.49, 4, true, NOW()),
('Soft Drinks', 'Coca-Cola, Pepsi, Sprite, etc.', 2.99, 4, true, NOW()),
('Milkshake', 'Thick vanilla, chocolate, or strawberry milkshake', 5.99, 4, true, NOW()),

-- Salads
('Caesar Salad', 'Crisp romaine with caesar dressing and croutons', 10.99, 5, true, NOW()),
('Greek Salad', 'Fresh vegetables with feta cheese and olives', 11.99, 5, true, NOW()),
('Garden Salad', 'Mixed greens with seasonal vegetables', 9.99, 5, true, NOW()),

-- Soups
('Tomato Soup', 'Creamy tomato soup with basil', 6.99, 6, true, NOW()),
('Chicken Noodle Soup', 'Classic chicken soup with noodles', 7.99, 6, true, NOW()),
('Mushroom Soup', 'Rich mushroom soup with cream', 7.49, 6, true, NOW());

-- Insert Sample Orders
INSERT INTO orders (user_id, total_amount, status, address, order_date, created_at) VALUES
(2, 45.97, 'DELIVERED', '456 User Ave, City, State', '2024-01-15 12:30:00', '2024-01-15 12:30:00'),
(3, 32.98, 'PREPARING', '789 Main St, City, State', '2024-01-16 18:45:00', '2024-01-16 18:45:00'),
(4, 28.97, 'CONFIRMED', '321 Oak Rd, City, State', '2024-01-16 19:15:00', '2024-01-16 19:15:00');

-- Insert Order Items
INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES
-- Order 1 items
(1, 2, 1, 12.99), -- Chicken Wings
(1, 5, 1, 18.99), -- Grilled Chicken
(1, 11, 1, 7.99),  -- Chocolate Cake
(1, 16, 1, 3.99),  -- Coffee

-- Order 2 items
(2, 1, 2, 8.99),  -- Garlic Bread x2
(2, 6, 1, 15.99), -- Beef Burger

-- Order 3 items
(3, 9, 1, 14.99), -- Vegetable Stir Fry
(3, 20, 1, 10.99), -- Caesar Salad
(3, 15, 1, 2.99);  -- Soft Drinks

-- Insert Sample Bookings
INSERT INTO bookings (user_id, customer_name, email, phone, booking_date, booking_time, number_of_guests, special_requests, created_at) VALUES
(2, 'Test User', 'test@example.com', '+1234567891', '2024-01-20', '19:00:00', 4, 'Window seat preferred', NOW()),
(3, 'John Doe', 'john@example.com', '+1234567892', '2024-01-21', '20:00:00', 2, 'Anniversary dinner', NOW()),
(4, 'Jane Smith', 'jane@example.com', '+1234567893', '2024-01-22', '18:30:00', 6, 'Birthday celebration', NOW());

-- Insert Sample Reviews
INSERT INTO reviews (user_id, menu_item_id, rating, comment, created_at) VALUES
(2, 5, 5, 'Excellent grilled chicken! Perfectly seasoned and cooked.', NOW()),
(2, 11, 4, 'Delicious chocolate cake, very rich and satisfying.', NOW()),
(3, 6, 4, 'Great burger, juicy and flavorful. Fries were crispy.', NOW()),
(3, 1, 5, 'Best garlic bread in town! Will definitely order again.', NOW()),
(4, 9, 5, 'Amazing vegetable stir fry, fresh ingredients and great taste.', NOW()),
(4, 20, 4, 'Fresh caesar salad with perfect dressing.', NOW());

-- Note: Password for all users is 'password123' (BCrypt encoded)
-- You can create new users through the registration form on the frontend