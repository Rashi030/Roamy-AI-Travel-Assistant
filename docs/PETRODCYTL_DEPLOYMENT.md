# 🚀 Petrodcytl Panel Deployment Guide

Complete guide for deploying Roamy frontend and backend separately on Petrodcytl panel.

## 📋 Prerequisites

- Petrodcytl panel account
- Domain names for frontend and backend (optional)
- MongoDB database (local or cloud)
- Node.js 18+ support on the server

## 🔧 Backend Deployment

### 1. Prepare Backend Project

1. **Navigate to backend directory**:
   ```bash
   cd roamy-backend
   ```

2. **Install production dependencies**:
   ```bash
   npm install --production
   ```

3. **Create production environment file**:
   ```bash
   # Create config.env with production values
   NODE_ENV=production
   MONGO_URI=mongodb://your-mongodb-connection-string
   JWT_SECRET=your_secure_jwt_secret_key_here
   PAYU_KEY=your_production_payu_key
   PAYU_SALT=your_production_payu_salt
   PAYU_BASE_URL=https://secure.payu.in
   PORT=5000
   ```

### 2. Upload to Petrodcytl Panel

1. **Compress the backend folder**:
   - Create a ZIP file of the `roamy-backend` folder
   - Exclude `node_modules` if you want to install fresh

2. **Upload via Petrodcytl Panel**:
   - Login to your Petrodcytl panel
   - Go to "File Manager" or "Upload Files"
   - Upload the ZIP file
   - Extract it in your desired directory (e.g., `/public_html/api/`)

3. **Install dependencies on server**:
   ```bash
   cd /path/to/roamy-backend
   npm install --production
   ```

### 3. Configure Backend

1. **Set up environment variables**:
   - Create `config.env` file with production values
   - Ensure MongoDB connection string is correct
   - Set secure JWT secret

2. **Configure server settings**:
   - Update port if needed (default: 5000)
   - Configure CORS for your frontend domain
   - Set up SSL if using HTTPS

3. **Test the backend**:
   ```bash
   node server.js
   ```

### 4. Set up Process Manager (PM2)

1. **Install PM2 globally**:
   ```bash
   npm install -g pm2
   ```

2. **Create PM2 ecosystem file**:
   ```javascript
   // ecosystem.config.js
   module.exports = {
     apps: [{
       name: 'roamy-backend',
       script: 'server.js',
       instances: 1,
       autorestart: true,
       watch: false,
       max_memory_restart: '1G',
       env: {
         NODE_ENV: 'production',
         PORT: 5000
       }
     }]
   };
   ```

3. **Start with PM2**:
   ```bash
   pm2 start ecosystem.config.js
   pm2 save
   pm2 startup
   ```

## 🎨 Frontend Deployment

### 1. Prepare Frontend Project

1. **Navigate to frontend directory**:
   ```bash
   cd roamy-frontend
   ```

2. **Create production environment file**:
   ```bash
   # Create .env.production
   REACT_APP_API_URL=https://your-backend-domain.com
   REACT_APP_PAYU_KEY=your_production_payu_key
   REACT_APP_PAYU_SALT=your_production_payu_salt
   REACT_APP_PAYU_BASE_URL=https://secure.payu.in
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

### 2. Upload to Petrodcytl Panel

1. **Compress the build folder**:
   - The `build` folder contains all production files
   - Create a ZIP file of the `build` folder contents

2. **Upload via Petrodcytl Panel**:
   - Login to your Petrodcytl panel
   - Go to "File Manager"
   - Navigate to your domain's public directory (e.g., `/public_html/`)
   - Upload and extract the ZIP file

3. **Set up web server**:
   - Configure your web server to serve the React app
   - Set up proper routing for single-page application

### 3. Configure Web Server

#### For Apache (.htaccess)
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QR,L]
```

#### For Nginx
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## 🔗 Domain Configuration

### 1. Backend Domain Setup

1. **Create subdomain** (e.g., `api.yourdomain.com`):
   - Point to your backend server
   - Configure SSL certificate
   - Set up proper CORS headers

2. **Update frontend API URL**:
   ```bash
   # In frontend .env.production
   REACT_APP_API_URL=https://api.yourdomain.com
   ```

### 2. Frontend Domain Setup

1. **Configure main domain** (e.g., `yourdomain.com`):
   - Point to your frontend files
   - Configure SSL certificate
   - Set up proper caching headers

## 🔒 Security Configuration

### 1. Backend Security

1. **Environment Variables**:
   - Never commit `.env` files
   - Use strong, unique secrets
   - Rotate secrets regularly

2. **CORS Configuration**:
   ```javascript
   // In server.js
   app.use(cors({
     origin: ['https://yourdomain.com', 'https://www.yourdomain.com'],
     credentials: true
   }));
   ```

3. **Rate Limiting**:
   ```javascript
   const rateLimit = require('express-rate-limit');
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use('/api/', limiter);
   ```

### 2. Frontend Security

1. **Content Security Policy**:
   ```html
   <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline';">
   ```

2. **HTTPS Only**:
   - Force HTTPS redirects
   - Use secure cookies
   - Enable HSTS headers

## 📊 Monitoring & Maintenance

### 1. Backend Monitoring

1. **PM2 Monitoring**:
   ```bash
   pm2 status
   pm2 logs roamy-backend
   pm2 monit
   ```

2. **Log Management**:
   ```bash
   pm2 logs --lines 100
   ```

3. **Restart Services**:
   ```bash
   pm2 restart roamy-backend
   ```

### 2. Frontend Monitoring

1. **Error Tracking**:
   - Set up error tracking (Sentry, LogRocket)
   - Monitor user interactions
   - Track performance metrics

2. **Analytics**:
   - Google Analytics
   - User behavior tracking
   - Conversion tracking

## 🔄 Updates & Maintenance

### 1. Backend Updates

1. **Update code**:
   ```bash
   # Pull latest changes
   git pull origin main
   
   # Install new dependencies
   npm install --production
   
   # Restart application
   pm2 restart roamy-backend
   ```

2. **Database migrations**:
   ```bash
   # Run any database migrations
   node scripts/migrate.js
   ```

### 2. Frontend Updates

1. **Update code**:
   ```bash
   # Pull latest changes
   git pull origin main
   
   # Install dependencies
   npm install
   
   # Build for production
   npm run build
   
   # Upload new build files
   ```

## 🚨 Troubleshooting

### Common Issues

1. **Backend not starting**:
   - Check environment variables
   - Verify MongoDB connection
   - Check port availability
   - Review PM2 logs

2. **Frontend not loading**:
   - Check API URL configuration
   - Verify CORS settings
   - Check browser console for errors
   - Verify file permissions

3. **Database connection issues**:
   - Verify MongoDB connection string
   - Check network connectivity
   - Verify database credentials
   - Check firewall settings

### Debug Commands

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs roamy-backend --lines 50

# Restart services
pm2 restart all

# Check disk space
df -h

# Check memory usage
free -h

# Check running processes
ps aux | grep node
```

## 📞 Support

If you encounter issues:

1. Check the logs first
2. Verify all configurations
3. Test locally before deploying
4. Contact Petrodcytl support if needed
5. Check our documentation

---

**Happy Deploying! 🚀**
