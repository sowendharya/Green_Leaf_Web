#!/bin/bash

# Restaurant Backend - Quick Fix Script
# This script fixes the main compilation issues

echo "🔧 Fixing Restaurant Backend Compilation Issues..."

# 1. Create the correct main application class in the right location
echo "📁 Creating correct main application class..."
mkdir -p src/main/java/com/restaurant
cat > src/main/java/com/restaurant/RestaurantApplication.java << 'EOF'
package com.restaurant;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories
public class RestaurantApplication {

    public static void main(String[] args) {
        SpringApplication.run(RestaurantApplication.class, args);
    }
}
EOF

# 2. Update application.properties with better defaults
echo "⚙️ Updating application.properties..."
cat > src/main/resources/application.properties << 'EOF'
# Application Configuration
spring.application.name=Restaurant-Backend
server.port=8080

# Database Configuration - UPDATE THESE CREDENTIALS!
spring.datasource.url=jdbc:mysql://localhost:3306/restaurant_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect

# JWT Configuration - CHANGE THIS SECRET IN PRODUCTION!
jwt.secret=mySecretKey12345678901234567890123456789012345678901234567890
jwt.expiration=86400000

# CORS Configuration
cors.allowed.origins=http://localhost:3000,http://localhost:3001

# File Upload Configuration
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB

# Logging
logging.level.com.restaurant=DEBUG
logging.level.org.springframework.security=WARN
EOF

# 3. Create a simple test script
echo "🧪 Creating test script..."
cat > test-api.sh << 'EOF'
#!/bin/bash
echo "Testing Restaurant API..."

BASE_URL="http://localhost:8080"

echo "1. Testing health endpoint..."
curl -s "$BASE_URL/api/v1/menu" | head -c 100

echo -e "\n2. Testing admin login..."
curl -X POST "$BASE_URL/api/v1/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"usernameOrEmail": "admin", "password": "admin123"}' | head -c 100

echo -e "\n\nAPI test complete!"
EOF
chmod +x test-api.sh

# 4. Create database setup script
echo "🗄️ Creating database setup script..."
cat > setup-database.sql << 'EOF'
-- Restaurant Database Setup Script
-- Run this in MySQL to set up the database

CREATE DATABASE IF NOT EXISTS restaurant_db;
USE restaurant_db;

-- Create a dedicated user (optional but recommended)
CREATE USER IF NOT EXISTS 'restaurant_user'@'localhost' IDENTIFIED BY 'restaurant_pass';
GRANT ALL PRIVILEGES ON restaurant_db.* TO 'restaurant_user'@'localhost';
FLUSH PRIVILEGES;

-- Verify setup
SHOW DATABASES;
SELECT User, Host FROM mysql.user WHERE User = 'restaurant_user';
EOF

echo "✅ Quick fixes applied!"
echo ""
echo "📋 Next Steps:"
echo "1. Update database credentials in application.properties"
echo "2. Run: ./mvnw clean compile (or use IDE)"
echo "3. Run: ./mvnw spring-boot:run"
echo "4. Test with: ./test-api.sh"
echo ""
echo "📖 See SETUP_GUIDE.md for detailed instructions"
EOF
