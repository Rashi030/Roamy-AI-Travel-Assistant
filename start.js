#!/usr/bin/env node

const { spawn, exec } = require('child_process');
const path = require('path');
const fs = require('fs');
const readline = require('readline');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

const log = (message, color = 'reset') => {
  console.log(`${colors[color]}${message}${colors.reset}`);
};

const logSuccess = (message) => log(message, 'green');
const logInfo = (message) => log(message, 'blue');
const logWarning = (message) => log(message, 'yellow');
const logError = (message) => log(message, 'red');

// Check if directories exist
const checkDirectories = () => {
  const backendExists = fs.existsSync(path.join(__dirname, 'backend'));
  const frontendExists = fs.existsSync(path.join(__dirname, 'frontend'));
  
  if (!backendExists) {
    logError('❌ Backend directory not found!');
    process.exit(1);
  }
  
  if (!frontendExists) {
    logError('❌ Frontend directory not found!');
    process.exit(1);
  }
  
  return true;
};

// Install dependencies
const installDependencies = async (type = 'all') => {
  return new Promise((resolve, reject) => {
    logInfo(`📦 Installing ${type} dependencies...`);
    
    if (type === 'all' || type === 'backend') {
      logInfo('Installing backend dependencies...');
      const backendInstall = spawn('npm', ['install'], {
        cwd: path.join(__dirname, 'backend'),
        stdio: 'inherit',
        shell: true
      });
      
      backendInstall.on('close', (code) => {
        if (code !== 0) {
          logError('❌ Backend dependencies installation failed!');
          reject(new Error('Backend install failed'));
          return;
        }
        logSuccess('✅ Backend dependencies installed!');
        
        if (type === 'backend') {
          resolve();
          return;
        }
        
        // Install frontend dependencies
        logInfo('Installing frontend dependencies...');
        const frontendInstall = spawn('npm', ['install'], {
          cwd: path.join(__dirname, 'frontend'),
          stdio: 'inherit',
          shell: true
        });
        
        frontendInstall.on('close', (code) => {
          if (code !== 0) {
            logError('❌ Frontend dependencies installation failed!');
            reject(new Error('Frontend install failed'));
            return;
          }
          logSuccess('✅ Frontend dependencies installed!');
          resolve();
        });
      });
    } else if (type === 'frontend') {
      logInfo('Installing frontend dependencies...');
      const frontendInstall = spawn('npm', ['install'], {
        cwd: path.join(__dirname, 'frontend'),
        stdio: 'inherit',
        shell: true
      });
      
      frontendInstall.on('close', (code) => {
        if (code !== 0) {
          logError('❌ Frontend dependencies installation failed!');
          reject(new Error('Frontend install failed'));
          return;
        }
        logSuccess('✅ Frontend dependencies installed!');
        resolve();
      });
    }
  });
};

// Start services
const startServices = async (mode = 'start') => {
  const processes = [];
  
  try {
    // Start backend
    logInfo('🚀 Starting backend server...');
    const backendProcess = spawn('npm', [mode === 'dev' ? 'run' : 'start', mode === 'dev' ? 'dev' : ''].filter(Boolean), {
      cwd: path.join(__dirname, 'backend'),
      stdio: 'pipe',
      shell: true
    });
    
    backendProcess.stdout.on('data', (data) => {
      const output = data.toString();
      if (output.includes('Server running on port')) {
        logSuccess('✅ Backend server started on http://localhost:5000');
      }
      process.stdout.write(`[Backend] ${output}`);
    });
    
    backendProcess.stderr.on('data', (data) => {
      process.stderr.write(`[Backend Error] ${data}`);
    });
    
    processes.push(backendProcess);
    
    // Wait a bit for backend to start
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Start frontend
    logInfo('🚀 Starting frontend application...');
    const frontendProcess = spawn('npm', ['start'], {
      cwd: path.join(__dirname, 'frontend'),
      stdio: 'pipe',
      shell: true
    });
    
    frontendProcess.stdout.on('data', (data) => {
      const output = data.toString();
      if (output.includes('Local:')) {
        logSuccess('✅ Frontend started on http://localhost:3000');
        // Open browser after a delay
        setTimeout(() => {
          openBrowser();
        }, 3000);
      }
      process.stdout.write(`[Frontend] ${output}`);
    });
    
    frontendProcess.stderr.on('data', (data) => {
      process.stderr.write(`[Frontend Error] ${data}`);
    });
    
    processes.push(frontendProcess);
    
    logSuccess('🎉 Both services are now running!');
    logInfo('Press Ctrl+C to stop all services');
    
    // Handle process termination
    const cleanup = () => {
      logWarning('\n🛑 Stopping all services...');
      processes.forEach(proc => {
        if (!proc.killed) {
          proc.kill('SIGTERM');
        }
      });
      process.exit(0);
    };
    
    process.on('SIGINT', cleanup);
    process.on('SIGTERM', cleanup);
    
  } catch (error) {
    logError(`❌ Error starting services: ${error.message}`);
    processes.forEach(proc => {
      if (!proc.killed) {
        proc.kill('SIGTERM');
      }
    });
    process.exit(1);
  }
};

// Open browser
const openBrowser = () => {
  const url = 'http://localhost:3000';
  const platform = process.platform;
  
  let command;
  if (platform === 'darwin') {
    command = `open "${url}"`;
  } else if (platform === 'win32') {
    command = `start "${url}"`;
  } else {
    command = `xdg-open "${url}"`;
  }
  
  exec(command, (error) => {
    if (error) {
      logWarning('⚠️  Could not open browser automatically');
      logInfo(`Please open: ${url}`);
    } else {
      logSuccess('🌐 Browser opened automatically!');
    }
  });
};

// Stop all Node.js processes
const stopServices = () => {
  const platform = process.platform;
  
  if (platform === 'win32') {
    exec('taskkill /f /im node.exe', (error) => {
      if (error) {
        logWarning('⚠️  No Node.js processes found or could not stop them');
      } else {
        logSuccess('✅ All Node.js processes stopped!');
      }
    });
  } else {
    exec('pkill -f "node.*(start|dev)"', (error) => {
      if (error) {
        logWarning('⚠️  No Node.js processes found or could not stop them');
      } else {
        logSuccess('✅ All Node.js processes stopped!');
      }
    });
  }
};

// Clean node_modules
const cleanProject = () => {
  logInfo('🧹 Cleaning project files...');
  
  const dirs = ['backend', 'frontend'];
  const files = ['package-lock.json', 'yarn.lock'];
  
  dirs.forEach(dir => {
    const nodeModulesPath = path.join(__dirname, dir, 'node_modules');
    const packageLockPath = path.join(__dirname, dir, 'package-lock.json');
    const yarnLockPath = path.join(__dirname, dir, 'yarn.lock');
    
    if (fs.existsSync(nodeModulesPath)) {
      fs.rmSync(nodeModulesPath, { recursive: true, force: true });
      logSuccess(`✅ Cleaned ${dir}/node_modules`);
    }
    
    files.forEach(file => {
      const filePath = path.join(__dirname, dir, file);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        logSuccess(`✅ Cleaned ${dir}/${file}`);
      }
    });
  });
  
  logSuccess('🎉 Cleanup completed!');
};

// Database operations
const seedDatabase = () => {
  logInfo('🌱 Seeding database with sample data...');
  const seederPath = path.join(__dirname, 'backend', 'seeder.js');
  
  if (!fs.existsSync(seederPath)) {
    logError('❌ Seeder file not found!');
    return;
  }
  
  const seederProcess = spawn('node', ['seeder.js'], {
    cwd: path.join(__dirname, 'backend'),
    stdio: 'inherit',
    shell: true
  });
  
  seederProcess.on('close', (code) => {
    if (code === 0) {
      logSuccess('✅ Database seeded successfully!');
    } else {
      logError('❌ Database seeding failed!');
    }
  });
};

// Show help
const showHelp = () => {
  log('🚀 Roamy Travel & E-commerce Website - Available Commands:', 'bright');
  log('');
  log('  node start.js install    - Install dependencies for both frontend and backend');
  log('  node start.js start      - Start both frontend and backend simultaneously');
  log('  node start.js dev        - Start both in development mode with nodemon');
  log('  node start.js backend    - Start only the backend server (port 5000)');
  log('  node start.js frontend   - Start only the frontend (port 3000)');
  log('  node start.js stop       - Stop all running processes');
  log('  node start.js clean      - Clean node_modules and package-lock files');
  log('  node start.js seed       - Seed database with sample data');
  log('  node start.js setup      - Complete setup for new developers');
  log('  node start.js help       - Show this help message');
  log('');
  log('Examples:', 'cyan');
  log('  node start.js start      # Start both services');
  log('  node start.js dev        # Start in development mode');
  log('  node start.js install    # Install all dependencies');
  log('');
};

// Setup for new developers
const setup = async () => {
  log('🎯 Setting up Roamy for new developers...', 'bright');
  
  try {
    // Check if config.env exists
    const configPath = path.join(__dirname, 'backend', 'config.env');
    if (!fs.existsSync(configPath)) {
      logWarning('⚠️  backend/config.env not found!');
      logInfo('Please create backend/config.env with required environment variables:');
      log('MONGO_URI=mongodb://localhost:27017/roamyApp', 'cyan');
      log('JWT_SECRET=your_secret_key', 'cyan');
      log('PAYU_KEY=your_payu_key', 'cyan');
      log('PAYU_SALT=your_payu_salt', 'cyan');
      log('PAYU_BASE_URL=https://test.payu.in', 'cyan');
      log('PORT=5000', 'cyan');
      log('NODE_ENV=development', 'cyan');
      log('');
    }
    
    // Install dependencies
    await installDependencies('all');
    
    // Start services
    logInfo('Starting the application...');
    await startServices('start');
    
  } catch (error) {
    logError(`❌ Setup failed: ${error.message}`);
    process.exit(1);
  }
};

// Main function
const main = async () => {
  const command = process.argv[2] || 'help';
  
  log('🌟 Welcome to Roamy!', 'bright');
  log('');
  
  try {
    switch (command) {
      case 'install':
        await installDependencies('all');
        break;
        
      case 'install-backend':
        await installDependencies('backend');
        break;
        
      case 'install-frontend':
        await installDependencies('frontend');
        break;
        
      case 'start':
        checkDirectories();
        await startServices('start');
        break;
        
      case 'dev':
        checkDirectories();
        await startServices('dev');
        break;
        
      case 'backend':
        checkDirectories();
        await startServices('start');
        break;
        
      case 'frontend':
        checkDirectories();
        await startServices('start');
        break;
        
      case 'stop':
        stopServices();
        break;
        
      case 'clean':
        cleanProject();
        break;
        
      case 'seed':
        seedDatabase();
        break;
        
      case 'setup':
        checkDirectories();
        await setup();
        break;
        
      case 'help':
      default:
        showHelp();
        break;
    }
  } catch (error) {
    logError(`❌ Command failed: ${error.message}`);
    process.exit(1);
  }
};

// Run if this file is executed directly
if (require.main === module) {
  main();
}

module.exports = {
  installDependencies,
  startServices,
  stopServices,
  cleanProject,
  seedDatabase,
  setup
};














