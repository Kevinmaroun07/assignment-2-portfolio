// This setup follows the supplied CRUD Part-1/WebProject/config/app.js.
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const { CATEGORIES, NOISE_LEVELS, categoryIcon } = require('../models/space');
const indexRouter = require('../routes/index');
const spacesRouter = require('../routes/spaces');
const app = express();

app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');
app.disable('x-powered-by');
// Every EJS page can use these values, including the error page.
app.use(function(req, res, next) {
  res.locals.currentPath = req.path;
  res.locals.categories = CATEGORIES;
  res.locals.noiseLevels = NOISE_LEVELS;
  res.locals.categoryIcon = categoryIcon;
  res.locals.year = new Date().getFullYear();
  next();
});
if (process.env.NODE_ENV !== 'test') app.use(logger('dev'));
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));
// Use the Bootstrap and Font Awesome paths shown in the class header.
app.use('/bootstrap', express.static(path.join(__dirname, '../node_modules/bootstrap')));
app.use('/@fortawesome/fontawesome-free', express.static(path.join(__dirname, '../node_modules/@fortawesome/fontawesome-free')));
app.use('/', indexRouter);
app.use('/spaces', spacesRouter);
app.use(function(req, res, next) { next(createError(404, 'This page could not be found.')); });
app.use(function(err, req, res, next) {
  const status = err.status || 500;
  // Keep private connection details and stack traces off the page.
  if (status >= 500 && process.env.NODE_ENV !== 'test') console.error('Request failed:', err.name || 'Error');
  res.status(status).render('error', {
    title: status === 404 ? 'Page not found' : 'Something went wrong',
    status: status,
    message: status < 500 ? err.message : 'Something went wrong while loading this page. Please try again.'
  });
});
module.exports = app;
