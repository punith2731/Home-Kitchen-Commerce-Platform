# Mama's Kitchen - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### User Signup
```http
POST /auth/signup
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "password": "password123",
  "confirmPassword": "password123"
}

Response: 201
{
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "64abc123...",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### User Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "64abc123...",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Admin Login
```http
POST /auth/admin/login
Content-Type: application/json

{
  "email": "admin@mamasKitchen.com",
  "password": "admin123"
}

Response: 200
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>

Response: 200
{
  "user": {
    "id": "64abc123...",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "addresses": [...],
    "defaultAddress": {...}
  }
}
```

### Update Profile
```http
PUT /auth/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "Johnny",
  "lastName": "Doe",
  "phone": "9876543211"
}

Response: 200
```

---

## 🏪 Restaurant Endpoints

### Get All Restaurants
```http
GET /restaurants?city=New Delhi&minRating=4&cuisine=Chinese&limit=10&page=1

Response: 200
{
  "restaurants": [
    {
      "_id": "64abc123...",
      "name": "Dragon Palace",
      "description": "Authentic Chinese cuisine",
      "cuisine": ["Chinese", "Fast Food"],
      "rating": 4.5,
      "deliveryTime": 25,
      "deliveryCharge": 30,
      "address": "456 Main Street, New Delhi",
      "latitude": 28.6245,
      "longitude": 77.189
    }
  ],
  "pagination": {
    "total": 45,
    "pages": 5,
    "currentPage": 1
  }
}
```

### Get Restaurant by ID
```http
GET /restaurants/64abc123...

Response: 200
{
  "restaurant": {
    "_id": "64abc123...",
    "name": "Dragon Palace",
    "description": "Authentic Chinese cuisine",
    "cuisine": ["Chinese", "Fast Food"],
    "rating": 4.5,
    "reviewCount": 127,
    "totalOrders": 890,
    "deliveryTime": 25,
    "deliveryCharge": 30,
    "minOrderValue": 150,
    "openingTime": "10:00",
    "closingTime": "23:00",
    "isOpen": true,
    "address": "456 Main Street, New Delhi",
    "latitude": 28.6245,
    "longitude": 77.189,
    "city": "New Delhi",
    "pincode": "110015",
    "phone": "9876543221",
    "email": "dragonpalace@example.com"
  }
}
```

### Get Nearby Restaurants
```http
GET /restaurants/nearby?latitude=28.6245&longitude=77.189&radius=5

Response: 200
{
  "restaurants": [...]
}
```

### Create Restaurant (Admin Only)
```http
POST /restaurants
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "New Restaurant",
  "description": "Description of the restaurant",
  "cuisine": ["Chinese", "Fast Food"],
  "phone": "9876543220",
  "email": "restaurant@example.com",
  "address": "123 Food Street, New Delhi",
  "latitude": 28.6139,
  "longitude": 77.209,
  "city": "New Delhi",
  "pincode": "110001",
  "deliveryTime": 30,
  "deliveryCharge": 40,
  "minOrderValue": 200
}

Response: 201
{
  "message": "Restaurant created successfully",
  "restaurant": {...}
}
```

### Update Restaurant (Admin Only)
```http
PUT /restaurants/64abc123...
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "rating": 4.8,
  "deliveryTime": 25
}

Response: 200
```

### Delete Restaurant (Admin Only)
```http
DELETE /restaurants/64abc123...
Authorization: Bearer <admin_token>

Response: 200
{
  "message": "Restaurant deleted successfully"
}
```

---

## 🍽️ Food Item Endpoints

### Get All Food Items
```http
GET /food?restaurantId=64abc123...&category=Main Course&isVegetarian=true&limit=20&page=1

Response: 200
{
  "foodItems": [
    {
      "_id": "64abc456...",
      "name": "Butter Chicken",
      "description": "Creamy tomato-based gravy",
      "category": "Main Course",
      "price": 320,
      "isVegetarian": false,
      "isSpicy": true,
      "spicyLevel": 2,
      "rating": 4.8,
      "orderCount": 850,
      "image": {
        "url": "https://...",
        "publicId": "..."
      },
      "restaurant": {
        "_id": "64abc123...",
        "name": "Spice Route"
      }
    }
  ],
  "pagination": {...}
}
```

### Get Food Item by ID
```http
GET /food/64abc456...

Response: 200
{
  "foodItem": {
    "_id": "64abc456...",
    "name": "Butter Chicken",
    "description": "Creamy tomato-based gravy",
    "category": "Main Course",
    "price": 320,
    "isVegetarian": false,
    "isSpicy": true,
    "spicyLevel": 2,
    "ingredients": ["Chicken", "Butter", "Cream"],
    "calories": 450,
    "protein": 35,
    "carbs": 20,
    "fat": 28,
    "rating": 4.8,
    "reviewCount": 125,
    "orderCount": 850,
    "customizations": [
      {
        "name": "Spice Level",
        "options": [
          { "name": "Mild", "price": 0 },
          { "name": "Medium", "price": 0 }
        ]
      }
    ]
  }
}
```

### Get Popular Food Items
```http
GET /food/popular/list?limit=10

Response: 200
{
  "foodItems": [...]
}
```

### Create Food Item (Admin Only)
```http
POST /food
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "name": "Tandoori Chicken",
  "description": "Marinated in yogurt and spices",
  "category": "Main Course",
  "price": 350,
  "isVegetarian": false,
  "isSpicy": true,
  "spicyLevel": 2,
  "ingredients": ["Chicken", "Yogurt", "Spices"],
  "restaurantId": "64abc123...",
  "calories": 400,
  "protein": 40,
  "carbs": 5,
  "fat": 15,
  "customizations": []
}

Response: 201
```

### Update Food Item (Admin Only)
```http
PUT /food/64abc456...
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "price": 380,
  "isAvailable": true
}

Response: 200
```

### Delete Food Item (Admin Only)
```http
DELETE /food/64abc456...
Authorization: Bearer <admin_token>

Response: 200
```

---

## 🛒 Cart Endpoints

### Get Cart
```http
GET /cart
Authorization: Bearer <token>

Response: 200
{
  "cart": {
    "_id": "64abc789...",
    "user": "64abc123...",
    "restaurant": "64abc456...",
    "items": [
      {
        "foodItem": "64abc789...",
        "name": "Butter Chicken",
        "quantity": 2,
        "price": 320,
        "specialInstructions": "Less spicy",
        "selectedCustomizations": []
      }
    ],
    "subtotal": 640,
    "deliveryCharge": 30,
    "platformFee": 0,
    "discount": 0,
    "total": 670
  }
}
```

### Add Item to Cart
```http
POST /cart/add
Authorization: Bearer <token>
Content-Type: application/json

{
  "foodItemId": "64abc789...",
  "quantity": 1,
  "restaurantId": "64abc456...",
  "selectedCustomizations": [
    {
      "name": "Spice Level",
      "option": "Medium",
      "price": 0
    }
  ],
  "specialInstructions": "Less oil"
}

Response: 200
```

### Update Cart Item Quantity
```http
PUT /cart/update
Authorization: Bearer <token>
Content-Type: application/json

{
  "foodItemId": "64abc789...",
  "quantity": 3
}

Response: 200
```

### Remove Item from Cart
```http
DELETE /cart/remove
Authorization: Bearer <token>
Content-Type: application/json

{
  "foodItemId": "64abc789..."
}

Response: 200
```

### Clear Cart
```http
DELETE /cart
Authorization: Bearer <token>

Response: 200
{
  "message": "Cart cleared",
  "cart": {...}
}
```

### Apply Coupon
```http
POST /cart/coupon
Authorization: Bearer <token>
Content-Type: application/json

{
  "couponCode": "SAVE50"
}

Response: 200
{
  "message": "Coupon applied",
  "cart": {...}
}
```

---

## 📦 Order Endpoints

### Create Order
```http
POST /orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "deliveryAddressId": "64abc111...",
  "paymentMethod": "online",
  "deliveryInstructions": "Please call before delivery"
}

Response: 201
{
  "message": "Order created successfully",
  "order": {
    "orderId": "ORD-1234567890-abc123def",
    "razorpayOrderId": "order_abc123...",
    "total": 670,
    "paymentMethod": "online"
  }
}
```

### Get User's Orders
```http
GET /orders?limit=10&page=1
Authorization: Bearer <token>

Response: 200
{
  "orders": [
    {
      "_id": "64abc222...",
      "orderId": "ORD-1234567890-abc123def",
      "user": "64abc123...",
      "restaurant": {
        "_id": "64abc456...",
        "name": "Spice Route"
      },
      "items": [...],
      "subtotal": 640,
      "total": 670,
      "orderStatus": "preparing",
      "paymentStatus": "completed",
      "createdAt": "2024-01-15T10:30:00Z",
      "estimatedDeliveryTime": "2024-01-15T11:15:00Z"
    }
  ],
  "pagination": {...}
}
```

### Get Order by ID
```http
GET /orders/ORD-1234567890-abc123def
Authorization: Bearer <token>

Response: 200
{
  "order": {
    "_id": "64abc222...",
    "orderId": "ORD-1234567890-abc123def",
    "user": {
      "_id": "64abc123...",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "9876543210"
    },
    "restaurant": {...},
    "items": [...],
    "subtotal": 640,
    "deliveryCharge": 30,
    "total": 670,
    "orderStatus": "preparing",
    "paymentStatus": "completed",
    "paymentMethod": "online",
    "statusHistory": [
      {
        "status": "pending",
        "timestamp": "2024-01-15T10:30:00Z",
        "notes": "Order placed"
      },
      {
        "status": "confirmed",
        "timestamp": "2024-01-15T10:35:00Z",
        "notes": "Payment received"
      }
    ],
    "estimatedDeliveryTime": "2024-01-15T11:15:00Z"
  }
}
```

### Verify Payment
```http
POST /orders/verify-payment
Authorization: Bearer <token>
Content-Type: application/json

{
  "razorpayOrderId": "order_abc123...",
  "razorpayPaymentId": "pay_abc123...",
  "razorpaySignature": "signature_abc123..."
}

Response: 200
{
  "message": "Payment verified successfully",
  "order": {...}
}
```

### Cancel Order
```http
PUT /orders/ORD-1234567890-abc123def/cancel
Authorization: Bearer <token>
Content-Type: application/json

{
  "cancellationReason": "Changed my mind"
}

Response: 200
{
  "message": "Order cancelled successfully",
  "order": {...}
}
```

### Update Order Status (Admin Only)
```http
PUT /orders/ORD-1234567890-abc123def/status
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "status": "out-for-delivery",
  "notes": "Order on the way"
}

Response: 200
```

### Add Review to Order
```http
POST /orders/ORD-1234567890-abc123def/review
Authorization: Bearer <token>
Content-Type: application/json

{
  "rating": 5,
  "review": "Excellent food and fast delivery!"
}

Response: 200
{
  "message": "Review added successfully",
  "order": {...}
}
```

---

## 📍 Address Endpoints

### Get All Addresses
```http
GET /addresses
Authorization: Bearer <token>

Response: 200
{
  "addresses": [
    {
      "_id": "64abc111...",
      "label": "Home",
      "addressLine1": "123 Main St",
      "city": "New Delhi",
      "state": "Delhi",
      "pincode": "110001",
      "latitude": 28.6139,
      "longitude": 77.209,
      "isDefault": true
    }
  ]
}
```

### Add Address
```http
POST /addresses
Authorization: Bearer <token>
Content-Type: application/json

{
  "label": "Home",
  "addressLine1": "123 Main St",
  "addressLine2": "Apt 5B",
  "city": "New Delhi",
  "state": "Delhi",
  "pincode": "110001",
  "latitude": 28.6139,
  "longitude": 77.209,
  "instructions": "Through the main gate"
}

Response: 201
```

### Update Address
```http
PUT /addresses/64abc111...
Authorization: Bearer <token>
Content-Type: application/json

{
  "label": "Work",
  "addressLine1": "456 Business Ave"
}

Response: 200
```

### Delete Address
```http
DELETE /addresses/64abc111...
Authorization: Bearer <token>

Response: 200
```

### Set Default Address
```http
PUT /addresses/64abc111.../default
Authorization: Bearer <token>

Response: 200
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Required fields missing"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided"
}
```

### 403 Forbidden
```json
{
  "error": "Access denied. Admin privileges required."
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## Notes
- All timestamps are in ISO 8601 format
- All prices are in INR (Indian Rupees)
- Phone numbers must be 10 digits
- Pincodes must be 6 digits
- Pagination defaults: limit=10, page=1
