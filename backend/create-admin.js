const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const createAdmin = async () => {
  try {
    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@furniture.com' });
    if (existingAdmin) {
      console.log('✅ Admin user already exists');
      process.exit(0);
    }

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@furniture.com',
      password: 'admin@123',
      phone: '9876543210',
      role: 'admin',
      isActive: true,
    });

    console.log(`✅ Admin user created successfully!`);
    console.log(`Email: ${adminUser.email}`);
    console.log(`Password: admin@123`);
    console.log(`Role: ${adminUser.role}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error.message);
    process.exit(1);
  }
};

createAdmin();
