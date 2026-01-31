const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 10000,
      retryWrites: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('Possible issues:');
    console.error('1. Your IP (106.192.168.169) may not be whitelisted in MongoDB Atlas');
    console.error('2. Network connectivity issues');
    console.error('3. Invalid connection string');
    
    // Retry connection
    setTimeout(() => {
      console.log('Retrying MongoDB connection in 5 seconds...');
      connectDB();
    }, 5000);
  }
};

module.exports = connectDB;
