// This setup follows the class file CRUD Part-1/WebProject/config/app.js.
const createError = require('http-errors');
const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const { CATEGORIES, NOISE_LEVELS } = require('../models/space');
const indexRouter = require('../routes/index');
const spacesRouter = require('../routes/spaces');
const authRouter = require('../routes/auth');
const { setupAuthentication } = require('./auth');
const app = express();
app.locals.currentUser = null;
app.locals.csrfToken = '';

app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');
app.disable('x-powered-by');
// Every EJS page can use these values, including the error page.
app.use(function(req, res, next) {
  res.locals.currentPath = req.path;
  res.locals.categories = CATEGORIES;
  res.locals.noiseLevels = NOISE_LEVELS;
  res.locals.year = new Date().getFullYear();
  next();
});
if (process.env.NODE_ENV !== 'test') {
  // OAuth callbacks contain one-use authorization codes; keep them out of logs.
  app.use(logger('dev', { skip: function(req) { return /^\/auth\/(google|github)\/callback$/.test(req.path); } }));
}
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));
// Load the Bootstrap files used by the header.
app.use('/bootstrap', express.static(path.join(__dirname, '../node_modules/bootstrap')));
setupAuthentication(app);
app.use('/', authRouter);
app.use('/', indexRouter);
app.use('/spaces', spacesRouter);
app.use(function(req, res, next) { next(createError(404, "We couldn't find this page.")); });
app.use(function(err, req, res, next) {
  const status = err.status || 500;
  // Don't show the database login or the full error details on the page.
  if (status >= 500 && process.env.NODE_ENV !== 'test') console.error("Couldn't load the page:", err.name || 'Error');
  res.status(status).render('error', {
    title: status === 404 ? 'Page not found' : 'Something went wrong',
    status: status,
    message: status < 500 ? err.message : "We couldn't load this page. Please try again."
  });
});
module.exports = app;
