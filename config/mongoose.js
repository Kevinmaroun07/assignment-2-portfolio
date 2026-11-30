const mongoose = require('mongoose');
const DB = require('./db');

// Keep the Mongoose connection in its own file, as shown in the MongoDB slides.
async function connectDatabase(uri = DB.URI) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Create .env using .env.example.');
  }
  mongoose.set('bufferCommands', false);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  return mongoose.connection;
}
module.exports = connectDatabase;
