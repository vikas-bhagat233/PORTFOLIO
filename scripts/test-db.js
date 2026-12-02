require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB, disconnectDB, isPlaceholderUri, isValidMongoScheme } = require('../config/db');

async function verifyAtlasConnection() {
  console.log('--- MongoDB Atlas Connection Diagnostic ---');
  const uri = process.env.MONGODB_URI;

  if (isPlaceholderUri(uri)) {
    console.error('FAIL: MONGODB_URI in .env still uses placeholder values.');
    console.error(
      'Action: Edit .env and paste your real Atlas connection string, e.g.:\n' +
        'MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/portfolio_db?retryWrites=true&w=majority'
    );
    process.exit(1);
  }

  if (!isValidMongoScheme(uri)) {
    console.error('FAIL: MONGODB_URI must start with "mongodb+srv://" or "mongodb://".');
    process.exit(1);
  }

  const result = await connectDB();
  if (!result.connected) {
    console.error('FAIL: Could not connect to MongoDB Atlas.');
    process.exit(1);
  }

  try {
    // Ping the Atlas deployment
    await mongoose.connection.db.admin().ping();
    console.log('PASS: MongoDB Atlas ping succeeded!');
    console.log(`PASS: Host: ${mongoose.connection.host}`);
    console.log(`PASS: Database: ${mongoose.connection.name}`);
  } catch (err) {
    console.error('FAIL: Connected, but ping command failed:', err.message);
    await disconnectDB();
    process.exit(1);
  }

  await disconnectDB();
  console.log('--- Diagnostic Complete: Ready for Production ---');
  process.exit(0);
}

verifyAtlasConnection();
