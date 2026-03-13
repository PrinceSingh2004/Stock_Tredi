const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

async function test() {
  try {
    console.log("Starting MongoMemoryServer...");
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    console.log("URI:", uri);

    console.log("Connecting mongoose...");
    await mongoose.connect(uri);
    console.log("Connected. Status:", mongoose.connection.readyState);

    const User = require('./backend/models/User');
    console.log("Creating user...");
    const user = await User.create({
      name: "Test",
      email: "test@test.com",
      password: "password"
    });
    console.log("User created:", user.email);

    await mongoose.disconnect();
    await mongoServer.stop();
    console.log("Done.");
  } catch (err) {
    console.error("Test failed:", err);
  }
}

test();
