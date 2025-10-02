# Green Leaf Restaurant Frontend

A complete frontend application for the Green Leaf Restaurant management system, built with vanilla HTML, CSS, and JavaScript. This frontend integrates seamlessly with the Spring Boot backend API and maintains the beautiful Green Website design.

## 🚀 Features

### User Features
- **Authentication System**: Login/Register with JWT token management
- **Menu Browsing**: Dynamic menu loading with categories and filtering
- **Shopping Cart**: Add items, manage quantities, and checkout
- **Order Management**: Place orders, track status, and view history
- **Table Booking**: Reserve tables with date/time selection
- **User Dashboard**: View orders, bookings, and manage profile
- **Reviews & Ratings**: Rate and review menu items
- **Real-time Updates**: Live order status updates

### Admin Features
- **Admin Dashboard**: Comprehensive management interface
- **Order Management**: Update order status and track all orders
- **Menu Management**: Add, edit, and delete menu items
- **Category Management**: Manage food categories
- **Booking Management**: View and manage table reservations
- **Analytics**: View restaurant statistics and performance

### Design Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Green Website Integration**: Maintains the original beautiful design
- **Interactive Animations**: Smooth transitions and hover effects
- **Modern UI/UX**: Clean, intuitive interface
- **Accessibility**: Keyboard navigation and screen reader support

## 📁 Project Structure

```
frontend/
├── index.html              # Home page
├── menu.html              # Menu browsing page
├── booking.html           # Table booking page
├── about.html             # About us page
├── contact.html           # Contact page
├── dashboard.html         # User dashboard
├── orders.html            # Order history page
├── admin.html             # Admin panel
├── styles.css             # Main stylesheet
├── js/
│   ├── api.js            # API service layer
│   ├── auth.js           # Authentication management
│   ├── cart.js           # Shopping cart functionality
│   └── main.js           # Main application logic
└── README.md             # This file
```

## 🛠️ Setup Instructions

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Spring Boot backend running on `http://localhost:8080`
- Web server (optional, for development)

### Installation

1. **Clone or Download the Frontend**
   ```bash
   # If you have the full project
   cd Web/frontend
   ```

2. **Start the Backend**
   Make sure your Spring Boot backend is running on `http://localhost:8080`

3. **Serve the Frontend**
   
   **Option A: Simple HTTP Server (Python)**
   ```bash
   # Python 3
   python -m http.server 3000
   
   # Python 2
   python -m SimpleHTTPServer 3000
   ```
   
   **Option B: Node.js HTTP Server**
   ```bash
   npx http-server -p 3000
   ```
   
   **Option C: Live Server (VS Code Extension)**
   - Install Live Server extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"

4. **Access the Application**
   Open your browser and navigate to `http://localhost:3000`

## 🔧 Configuration

### API Configuration
The API base URL is configured in `js/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080/api/v1';
```

Update this URL if your backend is running on a different port or domain.

### CORS Configuration
Make sure your Spring Boot backend allows requests from your frontend domain. The backend should be configured to allow:
- `http://localhost:3000`
- `http://127.0.0.1:3000`

## 📱 Pages Overview

### Public Pages
- **Home (`index.html`)**: Landing page with restaurant introduction
- **Menu (`menu.html`)**: Browse menu items with filtering and cart functionality
- **About (`about.html`)**: Restaurant information and team details
- **Contact (`contact.html`)**: Contact form and restaurant location
- **Booking (`booking.html`)**: Table reservation system

### User Pages (Requires Login)
- **Dashboard (`dashboard.html`)**: User profile and overview
- **Orders (`orders.html`)**: Order history and tracking

### Admin Pages (Requires Admin Role)
- **Admin Panel (`admin.html`)**: Complete restaurant management

## 🎨 Design System

### Color Palette
- **Primary**: `#f4a500` (Golden yellow)
- **Secondary**: `#2c2c2c` (Dark gray)
- **Accent**: `#2c4a1e` (Dark green)
- **Background Light**: `#f5f0e8`
- **Background Dark**: `#e8dcc6`

### Typography
- **Font Family**: Georgia, serif
- **Headings**: Bold, various sizes
- **Body Text**: Regular weight, good line height

### Components
- **Cards**: Rounded corners, subtle shadows
- **Buttons**: Rounded, hover effects
- **Forms**: Clean inputs with focus states
- **Modals**: Centered, backdrop blur
- **Navigation**: Sticky header with dropdown menus

## 🔐 Authentication Flow

1. **Registration**: New users can create accounts
2. **Login**: Existing users authenticate with username/email and password
3. **JWT Storage**: Tokens stored in localStorage
4. **Auto-login**: Users stay logged in across sessions
5. **Role-based Access**: Different features for users vs admins
6. **Logout**: Clear tokens and redirect to home

## 🛒 Shopping Cart Features

- **Add Items**: Click + button on menu items
- **Quantity Management**: Increase/decrease quantities
- **Remove Items**: Delete items from cart
- **Persistent Storage**: Cart saved in localStorage
- **Checkout**: Convert cart to order
- **Visual Feedback**: Cart count badge and animations

## 📊 Admin Features

### Order Management
- View all orders with status filtering
- Update order status (Pending → Confirmed → Preparing → Ready → Delivered)
- Search orders by date or customer

### Menu Management
- Add new menu items with categories
- Edit existing items (name, price, description, availability)
- Delete items
- Manage categories

### Analytics
- Total orders and revenue
- Popular items
- Customer statistics

## 🔄 Real-time Features

The frontend is prepared for WebSocket integration for:
- Live order status updates
- Real-time notifications
- Kitchen display updates

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Menu browsing and filtering
- [ ] Add items to cart and checkout
- [ ] Place and track orders
- [ ] Make table reservations
- [ ] Admin panel functionality
- [ ] Responsive design on different devices

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🚀 Deployment

### Production Deployment
1. **Build Optimization**
   - Minify CSS and JavaScript
   - Optimize images
   - Enable gzip compression

2. **Environment Configuration**
   - Update API_BASE_URL to production backend
   - Configure CORS on backend for production domain

3. **Web Server Setup**
   - Deploy to Apache, Nginx, or CDN
   - Configure HTTPS
   - Set up proper caching headers

### Recommended Hosting
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **Traditional Hosting**: Apache, Nginx
- **CDN**: CloudFlare, AWS CloudFront

## 🔧 Customization

### Styling
- Modify CSS variables in `styles.css` for color scheme
- Update fonts and typography
- Customize animations and transitions

### Functionality
- Add new pages by following existing patterns
- Extend API calls in `js/api.js`
- Add new features to `js/main.js`

### Branding
- Replace restaurant name and details
- Update contact information
- Modify about page content

## 🐛 Troubleshooting

### Common Issues

**CORS Errors**
- Ensure backend allows frontend domain
- Check API_BASE_URL configuration

**Authentication Issues**
- Clear localStorage and try again
- Check JWT token expiration
- Verify backend authentication endpoints

**Menu Not Loading**
- Check backend is running
- Verify API endpoints are accessible
- Check browser console for errors

**Cart Issues**
- Clear localStorage
- Check cart.js for errors
- Verify localStorage is enabled

## 📞 Support

For issues and questions:
1. Check browser console for errors
2. Verify backend is running and accessible
3. Check network tab for failed API calls
4. Review this README for configuration steps

## 📄 License

This project is part of the Green Leaf Restaurant management system and follows the same license as the main project.

---

**Happy Coding! 🍽️**