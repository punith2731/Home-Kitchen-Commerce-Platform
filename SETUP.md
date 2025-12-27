# Mama's Kitchen - Quick Start Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Git

## Step 1: Clone and Install

### Backend
```bash
cd server
npm install
```

### Frontend
```bash
cd client
npm install
```

## Step 2: Environment Configuration

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/mamas-kitchen
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
ADMIN_PASSWORD=admin123
CLIENT_URL=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_GOOGLE_MAPS_KEY=your_google_maps_api_key
```

## Step 3: MongoDB Setup

### Option 1: Local MongoDB
```bash
mongod
```

### Option 2: MongoDB Atlas (Cloud)
Replace MONGO_URI in .env with your Atlas connection string

## Step 4: Database Seeding

```bash
cd server
npm run seed
```

This creates:
- Admin account: admin@mamasKitchen.com / admin123
- Test users
- 4 sample restaurants
- 10 sample food items

## Step 5: Start Applications

### Terminal 1 - Backend
```bash
cd server
npm run dev
```
Server runs on: http://localhost:5000

### Terminal 2 - Frontend
```bash
cd client
npm start
```
App runs on: http://localhost:3000

## Test Accounts

**Admin Dashboard**
- Email: admin@mamasKitchen.com
- Password: admin123

**Regular User**
- Email: john@example.com
- Password: password123

## API Documentation

All API calls are centralized in `client/src/utils/api.js`

### Example API Call
```javascript
import { restaurantAPI } from './utils/api';

// Get all restaurants
const data = await restaurantAPI.getAll({ limit: 10 });
```

## Common Issues

### "Cannot connect to MongoDB"
- Ensure MongoDB is running
- Check MONGO_URI in .env

### "CORS error"
- Verify CLIENT_URL in server .env
- Backend CORS is configured for this URL

### "Razorpay not working"
- In development, test mode credentials are used
- Add your test mode keys to .env

## Troubleshooting

### Clear Node Modules and Reinstall
```bash
# Frontend
cd client
rm -rf node_modules
npm install

# Backend
cd server
rm -rf node_modules
npm install
```

### Reset Database
```bash
# In MongoDB:
use mamas-kitchen
db.dropDatabase()

# Reseed:
npm run seed
```

### Port Already in Use
```bash
# Change PORT in server/.env or:
# Kill process using port 5000 (on Windows):
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

## Next Steps

1. Test all functionality locally
2. Set up production environment variables
3. Configure Cloudinary and Razorpay accounts
4. Deploy backend to Heroku/Railway
5. Deploy frontend to Vercel/Netlify
6. Configure custom domain

## Support

- Check README.md for detailed documentation
- Review API endpoints in server/routes/
- Check error messages in browser console (Frontend) and terminal (Backend)

---

Happy development! 🚀
