const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;
    
    if (!uri) {
      console.log("No MONGO_URI provided. Attempting to start In-Memory MongoDB Server...");
      try {
        const mongoServer = await MongoMemoryServer.create({
          instance: {
            ip: '127.0.0.1'
          }
        });
        uri = mongoServer.getUri();
        console.log(`In-Memory MongoDB Server started at: ${uri}`);
      } catch (memErr) {
        console.error("Failed to start In-Memory MongoDB:", memErr.message);
        uri = 'mongodb://127.0.0.1:27017/stock_tredi';
      }
    }

    console.log(`Mongoose connecting to: ${uri}`);
    await mongoose.connect(uri, {
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      serverSelectionTimeoutMS: 10000,
    });
    
    if (mongoose.connection.readyState === 1) {
      console.log(`MongoDB Connected successfully to ${mongoose.connection.host}`);
    } else {
      console.warn(`MongoDB connection established but readyState is ${mongoose.connection.readyState}`);
    }
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
