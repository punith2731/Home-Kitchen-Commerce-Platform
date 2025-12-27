# Mama's Kitchen - Food Delivery Web Application

A production-ready Swiggy-like food delivery application built with the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Features

### User Features
- **User Authentication**: Secure login/signup with JWT
- **Restaurant Discovery**: Browse restaurants with filters and sorting
- **Menu Browsing**: View restaurant menus with item details
- **Shopping Cart**: Add/remove items with quantity management
- **Order Placement**: Secure checkout with multiple payment options
- **Order Tracking**: View order status and history
- **User Profile**: Manage addresses and view order history
- **Payment Integration**: Razorpay for online payments

### Admin Features
- **Admin Dashboard**: Manage restaurants and food items
- **Order Management**: Update order status
- **Revenue Analytics**: View total orders and revenue
- **Restaurant Management**: Add/edit/delete restaurants
- **Menu Management**: Create and manage food items

## 📋 Tech Stack

### Frontend
- **React.js** - UI library
- **Tailwind CSS** - Styling
- **Context API** - State management
- **Axios** - HTTP client
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Razorpay** - Payment gateway
- **Cloudinary** - Image storage

## 📁 Project Structure

```
mama's kitchen/
├── server/
│   ├── models/              # Mongoose schemas
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── FoodItem.js
│   │   ├── Order.js
│   │   ├── Cart.js
│   │   ├── Address.js
│   │   └── Coupon.js
│   ├── controllers/         # Business logic
│   │   ├── authController.js
│   │   ├── restaurantController.js
│   │   ├── foodController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── routes/              # API endpoints
│   │   ├── authRoutes.js
│   │   ├── restaurantRoutes.js
│   │   ├── foodRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   ├── middleware/          # Custom middleware
│   │   └── authMiddleware.js
│   ├── utils/               # Helper functions
│   │   ├── cloudinary.js
│   │   ├── razorpay.js
│   │   ├── errorHandler.js
│   │   └── seedDatabase.js
│   ├── config/              # Configuration
│   │   └── db.js
│   ├── server.js            # Entry point
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── src/
│   │   ├── pages/           # Page components
│   │   │   ├── Landing.js
│   │   │   ├── RestaurantMenu.js
│   │   │   ├── Menu.js
│   │   │   ├── Cart.js
│   │   │   ├── Checkout.js
│   │   │   ├── Auth.js
│   │   │   └── Profile.js
│   │   ├── components/      # Reusable components
│   │   │   ├── Header.js
│   │   │   └── Footer.js
│   │   ├── context/         # Context API
│   │   │   ├── AuthContext.js
│   │   │   ├── CartContext.js
│   │   │   └── LocationContext.js
│   │   ├── hooks/           # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   └── useCart.js
│   │   ├── utils/           # Helper functions
│   │   │   └── api.js
│   │   ├── App.js           # Main component
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Global styles
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

### Backend Setup

1. **Navigate to server directory**
   ```bash
   cd server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Update `.env` with your credentials**
   ```env
   MONGO_URI=mongodb://localhost:27017/mamas-kitchen
   PORT=5000
   JWT_SECRET=your_secret_key
   RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_KEY_SECRET=your_key_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

5. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

6. **Seed database with dummy data**
   ```bash
   npm run seed
   ```

7. **Start the server**
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory**
   ```bash
   cd client
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file** (if needed)
   ```bash
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

   App will open on `http://localhost:3000`

## 🔐 Test Credentials

After running the seed script:

**Admin Account**
- Email: `admin@mamasKitchen.com`
- Password: `admin123`

**User Account**
- Email: `john@example.com`
- Password: `password123`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/admin/login` - Admin login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant details
- `GET /api/restaurants/nearby` - Get nearby restaurants
- `POST /api/restaurants` - Create restaurant (admin)
- `PUT /api/restaurants/:id` - Update restaurant (admin)
- `DELETE /api/restaurants/:id` - Delete restaurant (admin)

### Food Items
- `GET /api/food` - Get all food items
- `GET /api/food/:id` - Get food item details
- `GET /api/food/popular/list` - Get popular items
- `POST /api/food` - Create food item (admin)
- `PUT /api/food/:id` - Update food item (admin)
- `DELETE /api/food/:id` - Delete food item (admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update item quantity
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart` - Clear cart
- `POST /api/cart/coupon` - Apply coupon

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:orderId` - Get order details
- `POST /api/orders/verify-payment` - Verify payment
- `PUT /api/orders/:orderId/cancel` - Cancel order
- `PUT /api/orders/:orderId/status` - Update status (admin)
- `POST /api/orders/:orderId/review` - Add review

## 🎨 Key Features & Implementation

### Authentication
- JWT-based authentication with secure token storage
- Password hashing using bcryptjs
- Role-based access control (User/Admin)

### Cart Management
- Add/remove items with quantity controls
- Dynamic price calculation
- Coupon application support

### Order Management
- Order creation and tracking
- Multiple payment methods (Online/Cash)
- Razorpay payment integration
- Order status history

### State Management
- AuthContext for user authentication
- CartContext for shopping cart
- LocationContext for delivery location

## 🚀 Deployment

### Backend (Heroku/Railway)
1. Create account and link GitHub repo
2. Set environment variables
3. Deploy with git push

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the build folder to Vercel/Netlify

## 📝 Notes for Development

- Always use `npm run dev` for backend development
- Frontend auto-refreshes on file changes
- Check browser console for frontend errors
- Check server terminal for backend errors
- API calls are made from `src/utils/api.js`
- All protected routes require JWT authentication

## 🔄 Future Enhancements

- Real-time order tracking with WebSockets
- Advanced filtering and recommendations
- Rating and review system
- Loyalty points and rewards
- Multiple language support
- Push notifications
- Progressive Web App (PWA)
- Admin analytics dashboard

## 📞 Support

For issues or questions, please create an issue in the repository or contact the development team.

## 📄 License

MIT License - feel free to use this project

---

**Happy Coding! 🎉**
