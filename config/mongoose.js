const mongoose = require('mongoose');
const DB = require('./db');

// Keep the database code in its own file, like in the MongoDB slides.
async function connectDatabase(uri = DB.URI) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Copy .env.example to .env and add the Atlas connection string.');
  }
  mongoose.set('bufferCommands', false);
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  return mongoose.connection;
}
module.exports = connectDatabase;
