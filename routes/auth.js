const express = require('express');
const { passport, providers, requireUser, checkCsrf } = require('../config/auth');
const router = express.Router();

router.get('/login', function(req, res) {
  if (req.isAuthenticated()) return res.redirect('/spaces');
  res.render('login', { title: 'Sign in', loginFailed: req.query.error === '1' });
});

function configured(provider) {
  return function(req, res, next) {
    if (providers[provider]) return next();
    res.redirect(303, '/login');
  };
}

router.get('/auth/google', configured('google'), passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/auth/github', configured('github'), passport.authenticate('github'));

function finishLogin(provider) {
  return function(req, res, next) {
    passport.authenticate(provider, function(error, user) {
      if (error || !user) return res.redirect(303, '/login?error=1');
      req.logIn(user, function(loginError) {
        if (loginError) return next(loginError);
        res.redirect(303, '/spaces');
      });
    })(req, res, next);
  };
}
router.get('/auth/google/callback', configured('google'), finishLogin('google'));
router.get('/auth/github/callback', configured('github'), finishLogin('github'));

router.post('/logout', requireUser, checkCsrf, function(req, res, next) {
  req.logout(function(error) {
    if (error) return next(error);
    req.session.destroy(function(sessionError) {
      if (sessionError) return next(sessionError);
      res.clearCookie('studyspot.sid', { path: '/' });
      res.redirect(303, '/spaces');
    });
  });
});

module.exports = router;
