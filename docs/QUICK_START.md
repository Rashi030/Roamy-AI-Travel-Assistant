# 🚀 Roamy Quick Start Guide

Get up and running with Roamy in minutes!

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **MongoDB** (local or cloud)
- **Git** (for version control)

## ⚡ Quick Setup

### 1. Clone & Install
```bash
# Clone the repository
git clone <repository-url>
cd roamy

# Install all dependencies
node start.js install
```

### 2. Environment Setup
```bash
# Copy environment template
cp backend/config.env.example backend/config.env

# Edit the configuration
# Update MongoDB URI, JWT secret, and PayU credentials
```

### 3. Database Setup
```bash
# Start MongoDB service
# Then seed the database
node start.js seed
```

### 4. Start Development
```bash
# Start both frontend and backend
node start.js start
```

## 🎯 Available Commands

| Command | Description |
|---------|-------------|
| `node start.js install` | Install all dependencies |
| `node start.js start` | Start both services |
| `node start.js dev` | Start in development mode |
| `node start.js backend` | Start only backend |
| `node start.js frontend` | Start only frontend |
| `node start.js stop` | Stop all services |
| `node start.js clean` | Clean node_modules |
| `node start.js seed` | Seed database |
| `node start.js setup` | Complete setup |

## 🌐 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Admin Panel**: http://localhost:3000/admin

## 🔐 Default Accounts

After seeding:
- **Admin**: admin@roamy.com / admin123
- **User**: john@example.com / user123

## 📁 Project Structure

```
roamy/
├── backend/          # Node.js server
├── frontend/         # React app
├── docs/            # Documentation
└── start.js         # Project launcher
```

## 🛠️ Development Workflow

1. **Backend Changes**: Work in `/backend` directory
2. **Frontend Changes**: Work in `/frontend` directory
3. **Documentation**: Add to `/docs` directory
4. **Testing**: Run tests from respective directories

## 🚨 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill existing processes
node start.js stop
```

**Database Connection Failed**
```bash
# Check MongoDB is running
# Verify config.env settings
```

**Dependencies Issues**
```bash
# Clean and reinstall
node start.js clean
node start.js install
```

### Getting Help

1. Check the [main README](README.md)
2. Review [project structure](PROJECT_STRUCTURE.md)
3. Check existing issues
4. Create a new issue with details

## 🎉 You're Ready!

Your Roamy travel platform is now running! Start building amazing travel experiences.

---

**Happy Coding! 🌍✈️**
