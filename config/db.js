// Read the database URI from .env so the password stays out of the source code.
require('dotenv').config({ quiet: true });
module.exports = { URI: process.env.MONGODB_URI };
