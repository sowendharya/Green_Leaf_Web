# Restaurant Management System Backend

A complete Spring Boot backend application for restaurant management with JWT authentication, real-time order tracking, and comprehensive REST APIs.

## 🚀 Features

### Core Features
- **User Management**: Registration, login with JWT authentication, role-based access (USER/ADMIN)
- **Menu Management**: CRUD operations for categories and menu items with search and filtering
- **Order System**: Complete order lifecycle management with real-time status updates
- **Table Booking**: Reserve tables with availability checking
- **Reviews & Ratings**: Rate and review menu items with average rating calculation
- **Real-time Updates**: WebSocket integration for live order status updates

### Technical Features
- Spring Boot 3.5.6 with Java 17
- JWT-based authentication with BCrypt password hashing
- MySQL database with JPA/Hibernate
- RESTful API design with pagination
- WebSocket (STOMP) for real-time communication
- Global exception handling
- CORS configuration for frontend integration
- Comprehensive validation

## 📋 Prerequisites

- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+
- IDE (IntelliJ IDEA, Eclipse, VS Code)

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd restaurant-backend
```

### 2. Database Setup
```sql
CREATE DATABASE restaurant_db;
CREATE USER 'restaurant_user'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON restaurant_db.* TO 'restaurant_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Configure Application Properties
Update `src/main/resources/application.properties`:
```properties
# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/restaurant_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_mysql_password

# JWT Configuration
jwt.secret=your_jwt_secret_key_here_minimum_256_bits
jwt.expiration=86400000
```

### 4. Build and Run
```bash
# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## 📚 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user

### Menu Management
- `GET /api/v1/menu` - Get all menu items (with pagination, search, category filter)
- `GET /api/v1/menu/{id}` - Get menu item by ID
- `POST /api/v1/menu` - Create menu item (ADMIN only)
- `PUT /api/v1/menu/{id}` - Update menu item (ADMIN only)
- `DELETE /api/v1/menu/{id}` - Delete menu item (ADMIN only)
- `GET /api/v1/menu/{id}/rating` - Get average rating

### Categories
- `GET /api/v1/categories` - Get all categories
- `POST /api/v1/categories` - Create category (ADMIN only)
- `PUT /api/v1/categories/{id}` - Update category (ADMIN only)
- `DELETE /api/v1/categories/{id}` - Delete category (ADMIN only)

### Orders
- `POST /api/v1/orders` - Create new order
- `GET /api/v1/orders/{id}` - Get order by ID
- `GET /api/v1/orders/my` - Get user's orders
- `GET /api/v1/orders` - Get all orders (ADMIN only)
- `PATCH /api/v1/orders/{id}/status` - Update order status (ADMIN only)
- `GET /api/v1/orders/status/{status}` - Get orders by status (ADMIN only)

### Bookings
- `POST /api/v1/bookings` - Create table booking
- `GET /api/v1/bookings/my` - Get user's bookings
- `GET /api/v1/bookings` - Get all upcoming bookings (ADMIN only)
- `DELETE /api/v1/bookings/{id}` - Cancel booking

### Reviews
- `POST /api/v1/reviews` - Create review
- `GET /api/v1/reviews/menu-item/{id}` - Get reviews for menu item
- `GET /api/v1/reviews/my` - Get user's reviews
- `PUT /api/v1/reviews/{id}` - Update review
- `DELETE /api/v1/reviews/{id}` - Delete review
- `GET /api/v1/reviews/menu-item/{id}/stats` - Get review statistics

### WebSocket
- `WS /ws/orders` - Real-time order status updates

## 📝 Sample API Usage

### Register User
```bash
curl -X POST http://localhost:8080/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "phone": "+1234567890",
    "address": "123 Main St, City, State"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "usernameOrEmail": "john_doe",
    "password": "password123"
  }'
```

### Create Order
```bash
curl -X POST http://localhost:8080/api/v1/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "orderItems": [
      {
        "menuItemId": 1,
        "quantity": 2
      },
      {
        "menuItemId": 3,
        "quantity": 1
      }
    ],
    "address": "123 Delivery St, City, State"
  }'
```

## 🗄️ Database Schema

The application uses the following main entities:
- **Users**: User accounts with roles (USER/ADMIN)
- **Categories**: Food categories (Starters, Main Course, etc.)
- **Menu Items**: Restaurant menu with prices and availability
- **Orders**: Customer orders with status tracking
- **Order Items**: Individual items within orders
- **Bookings**: Table reservations
- **Reviews**: Customer reviews and ratings

## 🔧 Default Credentials

The application comes with sample data:

**Admin Account:**
- Username: `admin`
- Email: `admin@restaurant.com`
- Password: `admin123`

**Test User Account:**
- Username: `testuser`
- Email: `test@example.com`
- Password: `password123`

## 🌐 Frontend Integration

The backend is configured for CORS and ready to integrate with frontend applications:
- Allowed origins: `http://localhost:3000`, `http://localhost:3001`
- JWT tokens should be sent in Authorization header: `Bearer TOKEN`
- WebSocket connection available at `/ws/orders`

## 🔒 Security

- JWT-based authentication with configurable expiration
- BCrypt password hashing
- Role-based access control (USER/ADMIN)
- CORS configuration for cross-origin requests
- Input validation on all endpoints

## 🧪 Testing

Run the tests using:
```bash
mvn test
```

## 🚀 Deployment

For production deployment:
1. Update database credentials in application-prod.properties
2. Set strong JWT secret key
3. Configure proper CORS origins
4. Build production JAR: `mvn clean package -Pprod`
5. Run: `java -jar target/restaurant-backend.jar`

## 📞 Support

For issues and questions, please create an issue in the repository or contact the development team.

## 📄 License

This project is licensed under the MIT License.
