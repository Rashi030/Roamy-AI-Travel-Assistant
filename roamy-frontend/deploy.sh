#!/bin/bash

# Roamy Frontend Deployment Script for Petrodcytl Panel
# Make sure to run this script from the roamy-frontend directory

echo "🎨 Starting Roamy Frontend Deployment..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the roamy-frontend directory."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Check if .env.production exists
if [ ! -f ".env.production" ]; then
    echo "⚠️  Warning: .env.production not found!"
    echo "Please create .env.production with the following variables:"
    echo "REACT_APP_API_URL=https://your-backend-domain.com"
    echo "REACT_APP_PAYU_KEY=your_payu_key"
    echo "REACT_APP_PAYU_SALT=your_payu_salt"
    echo "REACT_APP_PAYU_BASE_URL=https://secure.payu.in"
    echo ""
    echo "Creating .env.production with default values..."
    echo "REACT_APP_API_URL=http://localhost:5000" > .env.production
    echo "REACT_APP_PAYU_KEY=your_payu_key" >> .env.production
    echo "REACT_APP_PAYU_SALT=your_payu_salt" >> .env.production
    echo "REACT_APP_PAYU_BASE_URL=https://test.payu.in" >> .env.production
fi

# Build for production
echo "🔨 Building for production..."
npm run build

# Check if build was successful
if [ ! -d "build" ]; then
    echo "❌ Build failed! build directory not found."
    exit 1
fi

# Create deployment package
echo "📦 Creating deployment package..."
cd build
tar -czf ../roamy-frontend-build.tar.gz .
cd ..

echo "✅ Frontend build completed successfully!"
echo "📁 Build files are in the 'build' directory"
echo "📦 Deployment package created: roamy-frontend-build.tar.gz"
echo ""
echo "🚀 Next steps:"
echo "1. Upload the contents of the 'build' directory to your web server"
echo "2. Configure your web server to serve the React app"
echo "3. Set up proper routing for single-page application"
echo "4. Update .env.production with your production API URL"
echo ""
echo "📝 For Apache, add this to your .htaccess file:"
echo "Options -MultiViews"
echo "RewriteEngine On"
echo "RewriteCond %{REQUEST_FILENAME} !-f"
echo "RewriteRule ^ index.html [QR,L]"
