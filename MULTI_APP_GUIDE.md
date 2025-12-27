# Mama's Kitchen - Complete Application Suite

## 📱 Three Applications

1. **Customer App** (`client/`) - For customers to browse, order food
2. **Restaurant Dashboard** (`restaurant-dashboard/`) - For restaurant owners to manage menu and orders  
3. **Delivery Partner App** - For delivery personnel (will be created similarly to restaurant dashboard)

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js v14+
- MongoDB (local or Atlas)
- 3 terminal windows

### Setup Instructions

#### 1. Backend Server (Port 5000)
```bash
cd server
npm install
# Create .env file (already exists)
npm run seed  # Add sample data
npm run dev
```

#### 2. Customer App (Port 3000)
```bash
cd client
npm install
npm start
```

#### 3. Restaurant Dashboard (Port 3001)
```bash
cd restaurant-dashboard
npm install
PORT=3001 npm start
```

---

## 🔑 Test Credentials

### Admin/Restaurant Owner
- Email: `admin@mamasKitchen.com`
- Password: `admin123`
- Use for: Restaurant Dashboard login

### Regular Customer
- Email: `john@example.com`
- Password: `password123`
- Use for: Customer App login

---

## 🏪 Restaurant Dashboard Features

### Dashboard Page
- Total orders count
- Today's orders
- Total revenue
- Restaurant rating
- Popular menu items

### Menu Management
- Add new menu items
- Edit existing items
- Delete items
- Toggle item availability (on/off)
- Category organization

### Order Management
- View all orders
- Filter by status (confirmed, preparing, ready, out for delivery)
- Update order status
- View customer details
- View delivery address
- Payment method tracking

### Usage Flow
1. Login with admin credentials
2. Go to "Menu" → Add your menu items
3. Go to "Orders" → View incoming orders
4. Update order status as you prepare food

---

## 🚚 Delivery Partner Features (Backend Ready)

### API Endpoints Available

#### Registration & Authentication
- `POST /api/delivery/register` - Register as delivery partner
- `POST /api/delivery/login` - Login

#### Profile Management
- `GET /api/delivery/me` - Get profile
- `PUT /api/delivery/profile` - Update profile
- `PUT /api/delivery/status` - Update status (offline/available/busy)
- `PUT /api/delivery/location` - Update current location

#### Order Management
- `GET /api/delivery/orders/available` - View available orders
- `POST /api/delivery/orders/:orderId/accept` - Accept order
- `PUT /api/delivery/orders/:orderId/status` - Update delivery status
- `GET /api/delivery/orders/my` - View my orders
- `GET /api/delivery/earnings` - View earnings

### Registration Example
```bash
curl -X POST http://localhost:5000/api/delivery/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Delivery",
    "lastName": "Partner",
    "email": "delivery@example.com",
    "phone": "9999999999",
    "password": "delivery123",
    "vehicleType": "bike",
    "vehicleNumber": "DL01AB1234",
    "drivingLicense": "DL1234567890",
    "aadharNumber": "123456789012"
  }'
```

---

## 📊 Database Models

### New Models Added

#### DeliveryPartner
- Personal info (name, email, phone, password)
- Vehicle details (type, number, license)
- Documents (Aadhar)
- Current location (lat, long)
- Status (offline, available, busy, inactive)
- Verification status
- Ratings and total deliveries
- Earnings (total, pending, withdrawn)
- Bank details
- Working hours and availability

#### Updated Order Model
- Added `deliveryPartner` field (reference to DeliveryPartner)
- Tracks which delivery person is assigned

---

## 🔄 Order Workflow

### Complete Order Lifecycle

1. **Customer Places Order** (Customer App)
   - Status: `pending` → `confirmed`
   
2. **Restaurant Receives Order** (Restaurant Dashboard)
   - Restaurant sees order in Orders page
   - Updates to: `preparing`
   - Updates to: `ready_for_pickup`
   
3. **Delivery Partner Accepts** (Delivery API/App)
   - Delivery partner sees available orders
   - Accepts order
   - Status: `out_for_delivery`
   
4. **Order Delivered**
   - Delivery partner marks: `delivered`
   - Earnings updated automatically
   - Customer can rate the order

---

## 🛠️ API Documentation

### Restaurant Owner Endpoints

```http
# Get My Restaurant
GET /api/restaurant-owner/my-restaurant
Authorization: Bearer <admin_token>

# Update Restaurant
PUT /api/restaurant-owner/restaurant
Authorization: Bearer <admin_token>
{
  "deliveryTime": 25,
  "deliveryCharge": 45,
  "isOpen": true
}

# Get Menu
GET /api/restaurant-owner/menu
Authorization: Bearer <admin_token>

# Add Menu Item
POST /api/restaurant-owner/menu
Authorization: Bearer <admin_token>
{
  "name": "Butter Chicken",
  "description": "Delicious creamy curry",
  "price": 320,
  "category": "Main Course",
  "isVegetarian": false,
  "isAvailable": true
}

# Update Menu Item
PUT /api/restaurant-owner/menu/:id
Authorization: Bearer <admin_token>
{
  "price": 350,
  "isAvailable": false
}

# Delete Menu Item
DELETE /api/restaurant-owner/menu/:id
Authorization: Bearer <admin_token>

# Toggle Availability
PATCH /api/restaurant-owner/menu/:id/availability
Authorization: Bearer <admin_token>

# Get Orders
GET /api/restaurant-owner/orders?status=confirmed
Authorization: Bearer <admin_token>

# Update Order Status
PUT /api/restaurant-owner/orders/:id/status
Authorization: Bearer <admin_token>
{
  "status": "preparing"
}

# Get Analytics
GET /api/restaurant-owner/analytics
Authorization: Bearer <admin_token>
```

### Delivery Partner Endpoints

```http
# Register
POST /api/delivery/register
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "delivery@example.com",
  "phone": "9999999999",
  "password": "password123",
  "vehicleType": "bike",
  "vehicleNumber": "DL01AB1234",
  "drivingLicense": "DL1234567890",
  "aadharNumber": "123456789012"
}

# Login
POST /api/delivery/login
{
  "email": "delivery@example.com",
  "password": "password123"
}

# Update Status
PUT /api/delivery/status
Authorization: Bearer <delivery_token>
{
  "status": "available"
}

# Get Available Orders
GET /api/delivery/orders/available
Authorization: Bearer <delivery_token>

# Accept Order
POST /api/delivery/orders/:orderId/accept
Authorization: Bearer <delivery_token>

# Update Delivery Status
PUT /api/delivery/orders/:orderId/status
Authorization: Bearer <delivery_token>
{
  "status": "out_for_delivery"
}

# Get My Orders
GET /api/delivery/orders/my?status=delivered
Authorization: Bearer <delivery_token>

# Get Earnings
GET /api/delivery/earnings
Authorization: Bearer <delivery_token>
```

---

## 📁 Project Structure

```
mama's kitchen/
├── server/                          # Backend API
│   ├── models/
│   │   ├── DeliveryPartner.js      # NEW: Delivery partner model
│   │   └── ... (other models)
│   ├── controllers/
│   │   ├── deliveryPartnerController.js    # NEW
│   │   ├── restaurantOwnerController.js    # NEW
│   │   └── ... (other controllers)
│   ├── routes/
│   │   ├── deliveryPartnerRoutes.js        # NEW
│   │   ├── restaurantOwnerRoutes.js        # NEW
│   │   └── ... (other routes)
│   └── server.js                   # Updated with new routes
│
├── client/                         # Customer App (Port 3000)
│   └── ... (existing structure)
│
└── restaurant-dashboard/           # Restaurant Dashboard (Port 3001)
    ├── src/
    │   ├── pages/
    │   │   ├── Login.js           # Restaurant login
    │   │   ├── Dashboard.js       # Analytics dashboard
    │   │   ├── Menu.js            # Menu management
    │   │   └── Orders.js          # Order management
    │   ├── context/
    │   │   └── AuthContext.js     # Auth state
    │   ├── utils/
    │   │   └── api.js             # API calls
    │   ├── App.js                 # Main app
    │   └── index.js               # Entry point
    └── package.json
```

---

## 🧪 Testing the Apps

### Test Restaurant Dashboard

1. Start backend: `cd server && npm run dev`
2. Start restaurant dashboard: `cd restaurant-dashboard && PORT=3001 npm start`
3. Open: http://localhost:3001
4. Login with: `admin@mamasKitchen.com` / `admin123`
5. Navigate to "Menu" and add items
6. Navigate to "Orders" to see incoming orders

### Test Customer Flow

1. Start customer app: `cd client && npm start`
2. Open: http://localhost:3000
3. Login with: `john@example.com` / `password123`
4. Browse restaurants
5. Add items to cart
6. Place order
7. Check order in Restaurant Dashboard

### Test Delivery Partner (Using API)

1. Register a delivery partner (see API example above)
2. Login and get token
3. Update status to "available"
4. Get available orders
5. Accept an order
6. Update status to "out_for_delivery"
7. Update status to "delivered"
8. Check earnings

---

## 🔧 Environment Variables

### Server (.env)
```env
MONGO_URI=mongodb://localhost:27017/mamas-kitchen
PORT=5000
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### Client (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Restaurant Dashboard (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🚀 Deployment

### Backend (Heroku/Railway)
- Deploy server folder
- Set environment variables
- Ensure MongoDB Atlas connection

### Customer App (Vercel/Netlify)
- Deploy client folder
- Set REACT_APP_API_URL

### Restaurant Dashboard (Vercel/Netlify)
- Deploy restaurant-dashboard folder
- Set REACT_APP_API_URL
- Use different subdomain (e.g., restaurant.mamaKitchen.com)

---

## 🎯 Next Steps

1. **Build Delivery Partner React App** (similar to restaurant-dashboard)
   - Registration page
   - Login page  
   - Available orders page
   - My deliveries page
   - Earnings page
   - Profile page

2. **Add Real-time Features**
   - WebSocket for order notifications
   - Live order status updates
   - Real-time location tracking

3. **Add Payment Integration**
   - Complete Razorpay integration
   - Test mode payment flow
   - Earnings withdrawal for delivery partners

4. **Add More Features**
   - Order ratings and reviews
   - Restaurant analytics charts
   - Delivery partner leaderboard
   - Push notifications

---

## 📞 Support

For issues or questions:
1. Check API.md for endpoint documentation
2. Check TESTING.md for testing procedures
3. Check this file for app-specific guidance

---

**Current Status**: ✅ Backend complete, ✅ Customer app complete, ✅ Restaurant dashboard complete, 🔄 Delivery partner app (backend ready, frontend to be built)
