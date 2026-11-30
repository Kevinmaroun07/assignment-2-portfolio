// Get the Atlas connection string from .env so the password isn't in the code.
require('dotenv').config({ quiet: true });
module.exports = { URI: process.env.MONGODB_URI };
