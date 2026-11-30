"use strict";
const mongoose = require('mongoose');
const connectDatabase = require('../config/mongoose');
const { Space } = require('../models/space');
const samples = require('../data/sample-spaces.json');
async function seed() {
  await connectDatabase();
  // Add any missing samples. Leave existing records as they are.
  for (const sample of samples) {
    await Space.updateOne({ name: sample.name, sampleData: true }, { $setOnInsert: sample }, { upsert: true, runValidators: true });
  }
  console.log('Sample study spaces are ready. Existing records were left alone.');
}
seed().catch(() => { console.error('Could not add the samples. Check the database login and network access.'); process.exitCode = 1; }).finally(() => mongoose.disconnect());
