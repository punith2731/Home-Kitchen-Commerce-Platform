# Deployment Guide - Mama's Kitchen

This guide covers deploying Mama's Kitchen to production environments.

---

## 📋 Pre-Deployment Checklist

- [ ] Environment variables configured
- [ ] Database connection tested
- [ ] API endpoints verified
- [ ] Frontend builds successfully
- [ ] All dependencies installed
- [ ] Error handling implemented
- [ ] Security measures in place
- [ ] Database backups configured
- [ ] API rate limiting configured
- [ ] HTTPS enabled

---

## 🚀 Backend Deployment

### Option 1: Deploy to Heroku

#### Prerequisites
- Heroku account
- Heroku CLI installed
- GitHub repository

#### Steps

1. **Install Heroku CLI**
   ```bash
   # Windows
   choco install heroku-cli
   
   # macOS
   brew tap heroku/brew && brew install heroku
   ```

2. **Create Heroku App**
   ```bash
   cd server
   heroku login
   heroku create mamas-kitchen-api
   ```

3. **Set Environment Variables**
   ```bash
   heroku config:set MONGO_URI=<your_mongodb_url>
   heroku config:set JWT_SECRET=<your_secret_key>
   heroku config:set RAZORPAY_KEY_ID=<your_key>
   heroku config:set RAZORPAY_KEY_SECRET=<your_secret>
   heroku config:set CLOUDINARY_CLOUD_NAME=<your_name>
   heroku config:set CLOUDINARY_API_KEY=<your_key>
   heroku config:set CLOUDINARY_API_SECRET=<your_secret>
   heroku config:set CLIENT_URL=https://your-frontend-url.com
   ```

4. **Deploy**
   ```bash
   git push heroku main
   # or
   git push heroku master
   ```

5. **View Logs**
   ```bash
   heroku logs --tail
   ```

### Option 2: Deploy to Railway.app

1. **Connect GitHub Repository**
   - Visit railway.app
   - Connect your GitHub account
   - Select repository

2. **Configure Environment**
   - Add environment variables in Railway dashboard
   - Set MONGO_URI, API keys, etc.

3. **Deploy**
   - Railway auto-deploys on push to main branch

### Option 3: Deploy to AWS EC2

1. **Launch EC2 Instance**
   ```bash
   # Ubuntu 20.04 LTS recommended
   ```

2. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Install MongoDB**
   ```bash
   sudo apt-get install -y mongodb
   sudo systemctl start mongodb
   ```

4. **Clone Repository**
   ```bash
   git clone <your-repo-url>
   cd server
   npm install
   ```

5. **Create .env file**
   ```bash
   cp .env.example .env
   # Edit with production values
   nano .env
   ```

6. **Setup PM2**
   ```bash
   sudo npm install -g pm2
   pm2 start server.js --name "mamas-kitchen-api"
   pm2 startup
   pm2 save
   ```

7. **Setup Nginx Reverse Proxy**
   ```bash
   sudo apt-get install nginx
   sudo nano /etc/nginx/sites-available/default
   ```

   Add:
   ```nginx
   location / {
       proxy_pass http://localhost:5000;
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection 'upgrade';
       proxy_set_header Host $host;
       proxy_cache_bypass $http_upgrade;
   }
   ```

8. **Enable HTTPS with Let's Encrypt**
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## 🎨 Frontend Deployment

### Option 1: Deploy to Vercel

1. **Connect GitHub**
   - Visit vercel.com
   - Sign up / Log in
   - Connect GitHub account

2. **Import Project**
   - Select `client` directory
   - Configure build command: `npm run build`
   - Output directory: `build`

3. **Set Environment Variables**
   ```
   REACT_APP_API_URL=https://your-api-url.com/api
   REACT_APP_GOOGLE_MAPS_KEY=<your_key>
   ```

4. **Deploy**
   - Vercel auto-deploys on push to main

### Option 2: Deploy to Netlify

1. **Connect Repository**
   - Visit netlify.com
   - Sign up / Log in
   - Connect GitHub

2. **Configure Build**
   - Build command: `npm run build`
   - Publish directory: `build`

3. **Add Environment Variables**
   - In Netlify dashboard > Site settings > Build & deploy
   - Add environment variables

4. **Deploy**
   - Netlify auto-deploys on push

### Option 3: Deploy to AWS S3 + CloudFront

1. **Create S3 Bucket**
   ```bash
   aws s3 mb s3://mamas-kitchen-frontend
   ```

2. **Build Project**
   ```bash
   cd client
   npm run build
   ```

3. **Upload to S3**
   ```bash
   aws s3 sync build/ s3://mamas-kitchen-frontend
   ```

4. **Create CloudFront Distribution**
   - Point to S3 bucket
   - Enable HTTPS
   - Set default root object to index.html

---

## 🗄️ Database Deployment

### Option 1: MongoDB Atlas (Recommended)

1. **Create Account**
   - Visit mongodb.com/cloud/atlas
   - Create free account

2. **Create Cluster**
   - Choose cloud provider and region
   - Create M0 free tier cluster

3. **Get Connection String**
   - Security > Database Access > Add user
   - Security > Network Access > Add IP
   - Clusters > Connect > Get connection string

4. **Update Environment**
   ```
   MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/mamas-kitchen
   ```

### Option 2: Self-Hosted MongoDB

```bash
# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable on startup
sudo systemctl enable mongod

# Verify
mongosh
```

---

## 📊 Monitoring & Logging

### Application Monitoring

```bash
# Install pm2-monitoring
pm2 install pm2-auto-pull
pm2 install pm2-logrotate

# Monit server status
pm2 monit

# View logs
pm2 logs "mamas-kitchen-api"
```

### Error Tracking

```bash
# Install Sentry for error tracking
npm install @sentry/node

# Update server.js
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "your-sentry-dsn"
});
```

---

## 🔒 Security in Production

### HTTPS Configuration
```bash
# Already configured if using Heroku, Vercel, or Netlify
# For EC2, use Let's Encrypt + Certbot
```

### Database Security
- Always use connection strings with authentication
- Restrict database access by IP
- Enable MongoDB authentication
- Regular backups

### API Security
```javascript
// Rate limiting
npm install express-rate-limit

const rateLimit = require("express-rate-limit");
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use("/api/", limiter);
```

### Environment Variables
- Never commit .env to git
- Use .env.example as template
- Rotate secrets regularly
- Use different secrets for dev/production

---

## 🚨 Troubleshooting

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules
npm cache clean --force
npm install
```

### Database Connection Failed
```bash
# Check connection string
# Verify IP whitelist in MongoDB Atlas
# Ensure credentials are correct
```

### Port Already in Use
```bash
# Kill process
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5000 | xargs kill -9
```

### CORS Errors
```bash
# Verify CLIENT_URL in backend .env
# Ensure frontend URL matches exactly
```

### Memory Issues
```bash
# Increase Node.js memory
NODE_OPTIONS=--max-old-space-size=4096 npm start
```

---

## 📈 Performance Optimization

### Frontend
```bash
# Build optimization
npm run build

# Analyze bundle size
npm install --save-dev source-map-explorer
source-map-explorer 'build/static/js/*.js'

# Minification (done by create-react-app)
```

### Backend
```javascript
// Enable compression
const compression = require('compression');
app.use(compression());

// Database indexing already configured in models
// Monitor slow queries
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to Heroku
      uses: akhileshns/heroku-deploy@v3.12.12
      with:
        heroku_api_key: ${{secrets.HEROKU_API_KEY}}
        heroku_app_name: "mamas-kitchen-api"
        heroku_email: "your-email@example.com"
        appdir: "server"
    
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{secrets.VERCEL_TOKEN}}
        vercel-org-id: ${{secrets.VERCEL_ORG_ID}}
        vercel-project-id: ${{secrets.VERCEL_PROJECT_ID}}
        working-directory: client
```

---

## 📱 Post-Deployment

### Testing
- Test all API endpoints
- Test payment flow
- Test authentication
- Test order flow
- Load testing

### Monitoring
- Set up error tracking (Sentry)
- Monitor server performance
- Monitor database performance
- Set up alerts

### Maintenance
- Regular backups
- Update dependencies
- Monitor logs
- Optimize queries
- Plan scaling strategy

---

## 🎯 Deployment Checklist - Final

### Backend
- [ ] Environment variables set
- [ ] Database connected
- [ ] API endpoints working
- [ ] Error handling in place
- [ ] Logging configured
- [ ] Security headers added
- [ ] HTTPS enabled
- [ ] Rate limiting configured
- [ ] Monitoring set up
- [ ] Backups automated

### Frontend
- [ ] Build successful
- [ ] Environment variables set
- [ ] API URL correct
- [ ] All pages working
- [ ] Responsive design tested
- [ ] Performance optimized
- [ ] Error boundaries added
- [ ] Analytics configured
- [ ] Robots.txt added
- [ ] Sitemap added

---

## 📞 Support

- Check logs for errors
- Verify environment variables
- Test API with Postman
- Check browser console
- Monitor server performance

---

**Deployment Complete! 🎉**
