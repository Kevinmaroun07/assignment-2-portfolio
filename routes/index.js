"use strict";
const express = require('express');
const mongoose = require('mongoose');
const { Space } = require('../models/space');
const router = express.Router();
router.get('/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({ status: connected ? 'ok' : 'unavailable', database: connected ? 'connected' : 'disconnected' });
});
router.get('/', async (req, res, next) => {
  try {
    const [spaces, total] = await Promise.all([Space.find().sort({ createdAt: -1, _id: -1 }).limit(3).lean(), Space.countDocuments()]);
    res.render('index', { title: 'Find somewhere to study', spaces, total });
  } catch (error) { next(error); }
});
module.exports = router;
