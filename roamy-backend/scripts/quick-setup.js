#!/usr/bin/env node

const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Roamy Quick Setup');
console.log('==================');

const checkMySQL = () => {
  return new Promise((resolve) => {
    exec('mysql --version', (error) => {
      resolve(!error);
    });
  });
};

const checkXAMPP = () => {
  const xamppPaths = [
    'C:\\xampp\\mysql\\bin\\mysql.exe',
    'C:\\Program Files\\xampp\\mysql\\bin\\mysql.exe'
  ];
  
  return xamppPaths.some(path => fs.existsSync(path));
};

const setupSQLite = async () => {
  console.log('📦 Setting up SQLite (no server required)...');
  
  // Install SQLite dependencies
  exec('npm install sqlite3', (error) => {
    if (error) {
      console.error('❌ Failed to install SQLite:', error.message);
      return;
    }
    
    console.log('✅ SQLite installed successfully!');
    console.log('📝 Update your config.env:');
    console.log('   DB_TYPE=sqlite');
    console.log('   DB_STORAGE=./database.sqlite');
    console.log('');
    console.log('🔧 Then run:');
    console.log('   node setup-mysql.js');
    console.log('   node seeder.js');
    console.log('   npm run dev');
  });
};

const setupMySQL = async () => {
  console.log('📦 Setting up MySQL...');
  console.log('🔧 Run these commands:');
  console.log('   node setup-mysql.js');
  console.log('   node seeder.js');
  console.log('   npm run dev');
};

const main = async () => {
  console.log('🔍 Checking for MySQL installations...');
  
  const hasMySQL = await checkMySQL();
  const hasXAMPP = checkXAMPP();
  
  if (hasMySQL || hasXAMPP) {
    console.log('✅ MySQL found! Using MySQL setup.');
    await setupMySQL();
  } else {
    console.log('❌ MySQL not found.');
    console.log('');
    console.log('💡 Options:');
    console.log('1. Install XAMPP (easiest): https://www.apachefriends.org/');
    console.log('2. Use SQLite (no server needed)');
    console.log('');
    
    const readline = require('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });
    
    rl.question('Choose option (1 for XAMPP, 2 for SQLite): ', (answer) => {
      if (answer === '2') {
        setupSQLite();
      } else {
        console.log('📖 Please install XAMPP from: https://www.apachefriends.org/');
        console.log('   Then run this script again.');
      }
      rl.close();
    });
  }
};

main();







