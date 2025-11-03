#!/bin/bash

# Roamy Backend Deployment Script for Petrodcytl Panel
# Make sure to run this script from the roamy-backend directory

echo "🚀 Starting Roamy Backend Deployment..."

# Check if we're in the right directory
if [ ! -f "server.js" ]; then
    echo "❌ Error: server.js not found. Please run this script from the roamy-backend directory."
    exit 1
fi

# Install production dependencies
echo "📦 Installing production dependencies..."
npm install --production

# Check if config.env exists
if [ ! -f "config.env" ]; then
    echo "⚠️  Warning: config.env not found!"
    echo "Please create config.env with the following variables:"
    echo "NODE_ENV=production"
    echo "MONGO_URI=your_mongodb_connection_string"
    echo "JWT_SECRET=your_secure_jwt_secret"
    echo "PAYU_KEY=your_payu_key"
    echo "PAYU_SALT=your_payu_salt"
    echo "PAYU_BASE_URL=https://secure.payu.in"
    echo "PORT=5000"
    exit 1
fi

# Test the application
echo "🧪 Testing the application..."
node server.js &
SERVER_PID=$!

# Wait a moment for server to start
sleep 5

# Test if server is running
if curl -f http://localhost:5000/api/packages > /dev/null 2>&1; then
    echo "✅ Server is running successfully!"
    kill $SERVER_PID
else
    echo "❌ Server test failed!"
    kill $SERVER_PID
    exit 1
fi

# Install PM2 if not already installed
if ! command -v pm2 &> /dev/null; then
    echo "📦 Installing PM2..."
    npm install -g pm2
fi

# Start with PM2
echo "🔄 Starting application with PM2..."
pm2 start server.js --name "roamy-backend" --env production

# Save PM2 configuration
pm2 save

# Setup PM2 startup
pm2 startup

echo "✅ Deployment completed successfully!"
echo "🌐 Your backend API is now running!"
echo "📊 Use 'pm2 status' to check the status"
echo "📝 Use 'pm2 logs roamy-backend' to view logs"
