const crypto = require('crypto');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const { Passport } = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const DB = require('./db');

const passport = new Passport();
const production = process.env.NODE_ENV === 'production' || process.env.RENDER === 'true';
const baseUrl = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const providers = {
  google: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
  github: Boolean(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET)
};

// Keep only the identity needed for this app, never the provider's access token.
function verifiedIdentity(provider) {
  return function(accessToken, refreshToken, profile, done) {
    if (!profile || !profile.id) return done(new Error('The account could not be verified.'));
    done(null, {
      id: provider + ':' + profile.id,
      name: profile.displayName || profile.username || 'StudySpot member'
    });
  };
}
if (providers.google) {
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: baseUrl + '/auth/google/callback',
    state: true
  }, verifiedIdentity('google')));
}
if (providers.github) {
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: baseUrl + '/auth/github/callback',
    state: true
  }, verifiedIdentity('github')));
}
passport.serializeUser(function(user, done) { done(null, user); });
passport.deserializeUser(function(user, done) { done(null, user); });

function setupAuthentication(app) {
  if (production && (!process.env.SESSION_SECRET || !DB.URI)) {
    throw new Error('SESSION_SECRET and MONGODB_URI are required in production.');
  }
  if (production) app.set('trust proxy', 1);
  const options = {
    name: 'studyspot.sid',
    secret: process.env.SESSION_SECRET || crypto.randomBytes(48).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', secure: production, maxAge: 24 * 60 * 60 * 1000 }
  };
  if (DB.URI && process.env.NODE_ENV !== 'test') {
    options.store = MongoStore.create({
      mongoUrl: DB.URI,
      collectionName: 'sessions',
      ttl: 24 * 60 * 60,
      mongoOptions: { maxPoolSize: 5 }
    });
    options.store.on('error', function() { console.error('The login session store is unavailable.'); });
  }
  app.use(session(options));
  app.use(passport.initialize());
  app.use(passport.session());
  app.use(function(req, res, next) {
    res.locals.currentUser = req.isAuthenticated() ? req.user : null;
    res.locals.authProviders = providers;
    if (res.locals.currentUser && !req.session.csrfToken) {
      req.session.csrfToken = crypto.randomBytes(32).toString('hex');
    }
    res.locals.csrfToken = req.session.csrfToken || '';
    next();
  });
}

function requireUser(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.redirect(303, '/login');
}

// Protect every form that changes data, including sign-out.
function checkCsrf(req, res, next) {
  const supplied = typeof req.body._csrf === 'string' ? req.body._csrf : '';
  const expected = req.session.csrfToken || '';
  const suppliedBuffer = Buffer.from(supplied);
  const expectedBuffer = Buffer.from(expected);
  const valid = expected && suppliedBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(suppliedBuffer, expectedBuffer);
  if (valid) return next();
  const error = new Error('This form expired. Reload the page and try again.');
  error.status = 403;
  next(error);
}

module.exports = { passport, providers, setupAuthentication, requireUser, checkCsrf };
