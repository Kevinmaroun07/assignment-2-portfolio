"use strict";
const mongoose = require('mongoose');
const connectDatabase = require('../config/mongoose');
const { Space } = require('../models/space');
const samples = require('../data/sample-spaces.json');
async function seed() {
  await connectDatabase();
  // Add sample spaces that aren't there yet. Don't change ones that are already saved.
  for (const sample of samples) {
    await Space.updateOne({ name: sample.name, sampleData: true }, { $setOnInsert: sample }, { upsert: true, runValidators: true });
  }
  console.log("Sample study spaces are ready. Records that were already saved weren't changed.");
}
seed().catch(() => { console.error('Could not add the samples. Check the database login and network access.'); process.exitCode = 1; }).finally(() => mongoose.disconnect());
