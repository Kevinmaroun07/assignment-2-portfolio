"use strict";
const mongoose = require('mongoose');
const CATEGORIES = ['Library', 'Quiet room', 'Group space', 'Café', 'Outdoor'];
const NOISE_LEVELS = ['Silent', 'Quiet', 'Collaborative'];
function isSafeWebsite(value) {
  if (!value) return true;
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password; }
  catch { return false; }
}
const schema = new mongoose.Schema({
  name: { type: String, required: [true, 'Enter a space name.'], trim: true, maxlength: [80, 'The name can have up to 80 characters.'] },
  category: { type: String, required: true, enum: { values: CATEGORIES, message: 'Choose a category from the list.' } },
  location: { type: String, required: [true, 'Enter a location.'], trim: true, maxlength: [160, 'The location can have up to 160 characters.'] },
  description: { type: String, required: [true, 'Add a description of the space.'], trim: true, maxlength: [1200, 'The description can have up to 1200 characters.'] },
  noiseLevel: { type: String, required: true, enum: { values: NOISE_LEVELS, message: 'Choose a noise level from the list.' } },
  seats: { type: Number, required: [true, 'Enter the number of seats.'], min: [1, 'Enter at least 1 seat.'], max: [2000, 'Enter no more than 2000 seats.'], validate: { validator: Number.isInteger, message: 'Use a whole number for the seats.' } },
  hours: { type: String, required: [true, 'Enter the opening hours.'], trim: true, maxlength: [100, 'The opening hours can have up to 100 characters.'] },
  website: { type: String, default: '', trim: true, maxlength: 300, validate: { validator: isSafeWebsite, message: 'Use a full http:// or https:// link with no login details in it.' } },
  wifi: { type: Boolean, default: false }, outlets: { type: Boolean, default: false }, accessible: { type: Boolean, default: false }, sampleData: { type: Boolean, default: false }
}, { timestamps: true, collection: 'spaces' });
const icons = { Library: 'fa-book-open', 'Quiet room': 'fa-volume-xmark', 'Group space': 'fa-people-group', 'Café': 'fa-mug-hot', Outdoor: 'fa-leaf' };
function categoryIcon(category) { return icons[category] || 'fa-location-dot'; }
module.exports = { Space: mongoose.model('Space', schema), CATEGORIES, NOISE_LEVELS, categoryIcon };
