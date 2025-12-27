# Testing Guide - Mama's Kitchen

Complete testing guide for frontend and backend.

---

## 🧪 Manual Testing

### Authentication Flow

#### User Signup
1. Navigate to app
2. Click "Login" button
3. Switch to "Sign Up" tab
4. Fill in all fields:
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Phone: 9876543210
   - Password: password123
   - Confirm: password123
5. Click "Create Account"
6. ✅ Should see success message and redirect to home

#### User Login
1. Fill in email and password
2. Click "Login"
3. ✅ Should see success and redirect to home
4. ✅ Header should show user's name

#### Invalid Credentials
1. Try wrong password
2. ✅ Should show error message
3. Try non-existent email
4. ✅ Should show error message

---

## 🏪 Restaurant Testing

### Browse Restaurants
1. Go to home page
2. ✅ See popular cuisines
3. Click on a cuisine
4. ✅ See filtered restaurants
5. Apply rating filter
6. ✅ See filtered results
7. Use search bar
8. ✅ See search results

### Restaurant Details
1. Click on a restaurant
2. ✅ See full details:
   - Banner image
   - Restaurant name
   - Ratings
   - Delivery time
   - Cuisine types

---

## 🛒 Shopping Cart Testing

### Add to Cart
1. Go to restaurant menu
2. Click "Add" on a food item
3. ✅ See quantity controls
4. Increase quantity
5. ✅ See updated cart count in header
6. Add another item
7. ✅ Both items in cart

### Cart Management
1. Go to cart
2. ✅ See all items with prices
3. Increase quantity
4. ✅ Price updates
5. Remove item
6. ✅ Item disappears
7. Clear cart
8. ✅ Cart is empty

### Price Calculation
1. Add items to cart
2. ✅ Subtotal correct
3. ✅ Delivery charge shown
4. ✅ Total calculated correctly

---

## 💳 Checkout Testing

### Address Selection
1. Go to checkout
2. ✅ See saved addresses
3. Select address
4. ✅ Selected address highlighted

### Payment Methods
1. ✅ See online payment option
2. ✅ See cash on delivery option
3. Select payment method
4. ✅ Method selected

### Order Creation
1. Select address and payment method
2. Click "Place Order"
3. For online payment:
   - ✅ Razorpay modal appears (test mode)
   - ✅ Can complete test payment
4. For COD:
   - ✅ Order placed immediately
5. ✅ Redirected to profile
6. ✅ Order in history with correct status

---

## 📦 Order Management Testing

### View Orders
1. Go to profile
2. ✅ See order history
3. Click on order
4. ✅ See all order details:
   - Order ID
   - Items
   - Total amount
   - Status
   - Delivery address

### Cancel Order
1. Go to order details
2. If status is "pending":
   - ✅ See cancel button
   - Click cancel
   - Enter reason
   - ✅ Order cancelled
3. ✅ Status changes to "cancelled"

### Review Order
1. After delivery:
   - ✅ See review button
   - Add rating (1-5)
   - Add review text
   - Submit
   - ✅ Review saved

---

## 👤 User Profile Testing

### Edit Profile
1. Go to Profile
2. Click "Edit Profile"
3. ✅ Form fields are editable
4. Change values
5. Click save
6. ✅ Changes saved
7. Refresh page
8. ✅ Changes persist

### Manage Addresses
1. Go to addresses section
2. Click "Add Address"
3. ✅ Address form opens
4. Fill in details
5. Save
6. ✅ Address added to list
7. Edit address
8. ✅ Changes saved
9. Delete address
10. ✅ Address removed

---

## 🔧 API Testing

### Using Postman

#### Test Signup
```
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "firstName": "Test",
  "lastName": "User",
  "email": "test@example.com",
  "phone": "9999999999",
  "password": "password123",
  "confirmPassword": "password123"
}
```
✅ Expected: 201 with token

#### Test Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```
✅ Expected: 200 with token

#### Test Get Restaurants
```
GET http://localhost:5000/api/restaurants?limit=10&page=1
```
✅ Expected: 200 with restaurants array

#### Test Get Cart
```
GET http://localhost:5000/api/cart
Authorization: Bearer <token>
```
✅ Expected: 200 with cart object

#### Test Create Order
```
POST http://localhost:5000/api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "deliveryAddressId": "64abc111...",
  "paymentMethod": "cash",
  "deliveryInstructions": "Call before delivery"
}
```
✅ Expected: 201 with order details

---

## ✅ End-to-End Testing Scenarios

### Complete User Journey
1. ✅ User signup
2. ✅ Browse restaurants
3. ✅ Select restaurant
4. ✅ Add items to cart
5. ✅ View cart
6. ✅ Proceed to checkout
7. ✅ Select address
8. ✅ Choose payment method
9. ✅ Place order
10. ✅ See order in profile
11. ✅ Order status updates
12. ✅ Review order

### Admin Journey
1. ✅ Admin login
2. ✅ Create restaurant
3. ✅ Add food items
4. ✅ View orders
5. ✅ Update order status
6. ✅ View analytics

---

## 🔍 Performance Testing

### Frontend Performance
```bash
# Lighthouse analysis in Chrome DevTools
# Performance: > 80
# Accessibility: > 90
# Best Practices: > 90
# SEO: > 90

# Check Time to Interactive (TTI)
# Should be < 3 seconds

# Check First Contentful Paint (FCP)
# Should be < 1.8 seconds
```

### Backend Performance
```bash
# Load testing with Apache Bench
ab -n 1000 -c 10 http://localhost:5000/api/restaurants

# Expected results:
# Requests per second: > 100
# Time per request: < 100ms
```

---

## 🐛 Debugging

### Frontend Debugging
```javascript
// Check console for errors
// Press F12 > Console tab

// Check network requests
// Press F12 > Network tab
// Monitor API calls

// Check state
// Redux DevTools / Context API debugging
// Use React DevTools

// Check performance
// Lighthouse
// Performance tab in DevTools
```

### Backend Debugging
```bash
# Check logs
tail -f /path/to/logs

# Test API endpoint
curl http://localhost:5000/api/health

# Monitor processes
pm2 logs

# Check database
mongosh
use mamas-kitchen
db.users.find()
```

---

## 📋 Test Cases

### Authentication Tests
- [ ] Signup with valid data
- [ ] Signup with invalid email
- [ ] Signup with short password
- [ ] Login with correct credentials
- [ ] Login with wrong password
- [ ] Login with non-existent account
- [ ] JWT token validation
- [ ] Token expiration
- [ ] Protected route access

### Restaurant Tests
- [ ] Get all restaurants
- [ ] Filter by rating
- [ ] Filter by cuisine
- [ ] Search restaurants
- [ ] Get restaurant details
- [ ] Admin create restaurant
- [ ] Admin update restaurant
- [ ] Admin delete restaurant

### Food Tests
- [ ] Get all food items
- [ ] Filter by category
- [ ] Filter by vegetarian
- [ ] Search food items
- [ ] Get food details
- [ ] Admin create food
- [ ] Admin update food
- [ ] Admin delete food

### Cart Tests
- [ ] Get empty cart
- [ ] Add item to cart
- [ ] Add multiple items
- [ ] Update quantity
- [ ] Remove item
- [ ] Clear cart
- [ ] Apply coupon
- [ ] Price calculation

### Order Tests
- [ ] Create order with online payment
- [ ] Create order with COD
- [ ] Get user orders
- [ ] Get order details
- [ ] Cancel order
- [ ] Update order status (admin)
- [ ] Add review to order
- [ ] Verify payment

### Address Tests
- [ ] Add address
- [ ] Update address
- [ ] Delete address
- [ ] Set default address
- [ ] Get all addresses

---

## 🚀 Continuous Integration Testing

### GitHub Actions Test
```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install dependencies
      run: |
        cd server && npm install
        cd ../client && npm install
    
    - name: Run linter
      run: cd client && npm run lint
    
    - name: Build frontend
      run: cd client && npm run build
```

---

## 📊 Test Coverage Goals

- [ ] Frontend: > 80% coverage
- [ ] Backend: > 85% coverage
- [ ] Critical paths: 100% coverage
- [ ] All API endpoints tested
- [ ] All user flows tested
- [ ] Error scenarios tested
- [ ] Edge cases handled

---

## 🎯 Quality Metrics

### Code Quality
- No console errors
- No console warnings
- Clean code (ESLint pass)
- Proper error handling
- Input validation

### Performance
- Page load < 3 seconds
- API response < 500ms
- No memory leaks
- Optimized images
- Minified code

### Security
- No hardcoded secrets
- HTTPS enabled
- Input sanitized
- CSRF protected
- XSS protected

### User Experience
- Responsive design
- Smooth animations
- Clear feedback
- Error messages
- Loading states

---

## 📝 Bug Report Template

```markdown
**Title**: Brief description

**Environment**:
- Browser: Chrome 90
- OS: Windows 10
- Device: Desktop

**Steps to Reproduce**:
1. Go to page X
2. Click button Y
3. See error Z

**Expected Behavior**:
What should happen

**Actual Behavior**:
What actually happened

**Screenshots/Videos**:
Attach media

**Console Errors**:
Any error messages

**Additional Context**:
Any other relevant info
```

---

## ✨ Testing Best Practices

1. **Test Early**: Start testing during development
2. **Test Often**: Run tests frequently
3. **Test Thoroughly**: Cover all scenarios
4. **Automate**: Use automated testing
5. **Document**: Keep test documentation
6. **Prioritize**: Test critical features first
7. **Monitor**: Track test coverage
8. **Improve**: Update tests as code changes

---

**Happy Testing! 🎉**
