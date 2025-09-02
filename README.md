# Foody - Online Food Ordering Web Application

A full-stack web application for online food ordering built with React.js frontend and Node.js backend, featuring a complete admin panel for managing restaurants, dishes, and orders.

## Features

### Customer Features
- User registration and login with session-based authentication
- Browse restaurants and their menus
- Add items to cart and place orders
- View order history and track order status
- Cancel orders (if in pending/confirmed status)

### Admin Features
- Admin dashboard with comprehensive statistics
- Manage restaurants (Create, Read, Update, Delete)
- Manage dishes for each restaurant
- View and update order status
- Manage users and their roles
- Real-time order management

### Technical Features
- Session-based authentication
- MongoDB database with Mongoose ODM
- RESTful API architecture
- Responsive design
- Shopping cart functionality with localStorage
- CRUD operations for all entities
- Role-based access control

## Tech Stack

### Frontend
- React.js 19.1.1
- React Router DOM for navigation
- Axios for API calls
- Context API for state management
- CSS3 for styling

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- Express Session for authentication
- bcrypt for password hashing
- CORS for cross-origin requests
- Multer for file uploads (ready for image upload feature)

## Project Structure

```
foody/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Dish.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── restaurants.js
│   │   ├── dishes.js
│   │   ├── orders.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── uploads/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   └── Loading.jsx
    │   ├── contexts/
    │   │   ├── AuthContext.jsx
    │   │   └── CartContext.jsx
    │   ├── pages/
    │   │   ├── admin/
    │   │   │   ├── AdminDashboard.jsx
    │   │   │   ├── AdminOrders.jsx
    │   │   │   ├── AdminRestaurants.jsx
    │   │   │   ├── AdminDishes.jsx
    │   │   │   └── AdminUsers.jsx
    │   │   ├── Home.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Restaurants.jsx
    │   │   ├── RestaurantDetail.jsx
    │   │   ├── Cart.jsx
    │   │   └── Orders.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Make sure MongoDB is running on your local machine at `mongodb://localhost:27017/foody`

4. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

### Getting Started

1. Register a new account (choose "Admin" role to access admin features)
2. Login with your credentials
3. If you're an admin, you can access the admin panel to:
   - Add restaurants
   - Add dishes for restaurants
   - Manage orders
   - Manage users

### Sample Data Creation (Admin)

1. Login as admin
2. Go to Admin Panel → Manage Restaurants
3. Add a few restaurants with details like:
   - Name: "Pizza Palace"
   - Cuisine: "Italian"
   - Address: "123 Main St, City"
   - Phone: "+1234567890"
   - Email: "info@pizzapalace.com"
   - Hours: 10:00 - 22:00

4. Go to Admin Panel → Manage Dishes
5. Add dishes for each restaurant:
   - Name: "Margherita Pizza"
   - Description: "Fresh tomatoes, mozzarella, basil"
   - Price: 12.99
   - Category: "Main Course"
   - Prep Time: 15 minutes

### Customer Flow

1. Register as a customer
2. Browse restaurants on the home page
3. Click on a restaurant to view its menu
4. Add items to cart
5. Go to cart and place an order
6. View your orders in "My Orders" section

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Restaurants
- `GET /api/restaurants` - Get all active restaurants
- `GET /api/restaurants/:id` - Get restaurant by ID
- `POST /api/restaurants` - Create restaurant (Admin)
- `PUT /api/restaurants/:id` - Update restaurant (Admin)
- `DELETE /api/restaurants/:id` - Delete restaurant (Admin)

### Dishes
- `GET /api/dishes` - Get all dishes with filters
- `GET /api/dishes/restaurant/:restaurantId` - Get dishes by restaurant
- `GET /api/dishes/:id` - Get dish by ID
- `POST /api/dishes` - Create dish (Admin)
- `PUT /api/dishes/:id` - Update dish (Admin)
- `DELETE /api/dishes/:id` - Delete dish (Admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `PUT /api/orders/:id/cancel` - Cancel order

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/restaurants` - Get all restaurants
- `GET /api/admin/dishes` - Get all dishes
- `PUT /api/admin/users/:id/role` - Update user role
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/recent-orders` - Get recent orders

## Key Features Explained

### Session-Based Authentication
- Uses express-session for maintaining user sessions
- Secure password hashing with bcrypt
- Role-based access control (admin/user)

### Shopping Cart
- Client-side cart management with localStorage persistence
- Prevents mixing items from different restaurants
- Real-time cart updates

### Order Management
- Complete order lifecycle (pending → confirmed → preparing → ready → delivered)
- Order cancellation functionality
- Admin order status updates

### Admin Panel
- Comprehensive dashboard with statistics
- Full CRUD operations for all entities
- User role management

## Future Enhancements

- Image upload functionality for restaurants and dishes
- Payment integration
- Real-time notifications
- Order tracking with estimated delivery time
- Restaurant ratings and reviews
- Search and filtering capabilities
- Email notifications
- Mobile responsiveness improvements

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
