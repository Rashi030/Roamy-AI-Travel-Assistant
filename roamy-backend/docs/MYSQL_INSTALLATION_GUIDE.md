# MySQL Installation Guide for Windows

## Option 1: XAMPP (Recommended - Easiest)

### Download and Install XAMPP
1. Go to https://www.apachefriends.org/download.html
2. Download XAMPP for Windows
3. Run the installer as Administrator
4. During installation, select:
   - Apache
   - MySQL
   - PHP
   - phpMyAdmin

### Start XAMPP
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. MySQL will run on port 3306 with:
   - Username: `root`
   - Password: (empty)

### Configure for Roamy
Update your `config.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=roamyApp
DB_PORT=3306
```

## Option 2: WAMP Server

### Download and Install WAMP
1. Go to https://www.wampserver.com/
2. Download WAMP Server
3. Install and start the service

### Configure for Roamy
Same configuration as XAMPP above.

## Option 3: Standalone MySQL

### Download MySQL
1. Go to https://dev.mysql.com/downloads/mysql/
2. Download MySQL Community Server
3. Install with these settings:
   - Username: `root`
   - Set a password (remember it!)

### Configure for Roamy
Update your `config.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=roamyApp
DB_PORT=3306
```

## Option 4: Docker (Advanced)

### Install Docker Desktop
1. Download Docker Desktop for Windows
2. Install and start Docker

### Run MySQL Container
```bash
docker run --name roamy-mysql -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=roamyApp -p 3306:3306 -d mysql:8.0
```

### Configure for Roamy
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=roamyApp
DB_PORT=3306
```

## Quick Setup Commands

After installing MySQL (any option above):

```bash
# Navigate to backend directory
cd backend

# Test connection
node test-connection.js

# Setup database
node setup-mysql.js

# Seed with sample data
node seeder.js

# Start the server
npm run dev
```

## Troubleshooting

### If MySQL won't start:
1. Check if port 3306 is already in use
2. Run as Administrator
3. Check Windows Firewall settings
4. Restart your computer

### If connection fails:
1. Make sure MySQL service is running
2. Check credentials in config.env
3. Try different ports (3307, 3308)
4. Check if antivirus is blocking the connection

## Testing Your Setup

1. **Test Connection**: `node test-connection.js`
2. **Setup Database**: `node setup-mysql.js`
3. **Seed Data**: `node seeder.js`
4. **Start Server**: `npm run dev`

## Default Credentials After Seeding

- **Admin**: admin@roamy.com / admin123
- **User**: john@example.com / password123

## Next Steps

Once MySQL is working:
1. Run the setup script
2. Seed the database
3. Start the backend server
4. Test login/signup in the frontend







