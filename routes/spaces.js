const express = require('express');
const mongoose = require('mongoose');
const createError = require('http-errors');
const { Space, CATEGORIES, NOISE_LEVELS } = require('../models/space');
const { readSpaceInput, validationErrors } = require('../lib/forms');
const { requireUser, checkCsrf } = require('../config/auth');
const router = express.Router();

// The class book router uses async, try/catch, find() and res.render().
// The add, view, edit and delete routes use that same setup.
function escapeRegex(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

async function loadSpace(id) {
  if (!mongoose.isValidObjectId(id)) throw createError(404, 'We couldn\'t find that study space.');
  const space = await Space.findById(id);
  if (!space) throw createError(404, 'We couldn\'t find that study space.');
  return space;
}

/* READ: get all spaces, or the ones picked by the filters. */
router.get('/', async function(req, res, next) {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
    const category = CATEGORIES.includes(req.query.category) ? req.query.category : '';
    const noiseLevel = NOISE_LEVELS.includes(req.query.noiseLevel) ? req.query.noiseLevel : '';
    const filter = {};
    if (q) {
      const pattern = new RegExp(escapeRegex(q), 'i');
      filter.$or = [{ name: pattern }, { location: pattern }, { description: pattern }];
    }
    if (category) filter.category = category;
    if (noiseLevel) filter.noiseLevel = noiseLevel;
    const spaces = await Space.find(filter).sort({ name: 1, _id: 1 }).lean();
    const notices = { created: 'Space added.', updated: 'Changes saved.', deleted: 'Space deleted.' };
    const notice = typeof req.query.notice === 'string' ? notices[req.query.notice] || '' : '';
    res.render('spaces/list', { title: 'Study spaces', spaces: spaces, filters: { q: q, category: category, noiseLevel: noiseLevel }, notice: notice });
  } catch (error) { next(error); }
});

/* CREATE: open the add form, then save what was filled in. */
router.get('/new', requireUser, function(req, res) {
  res.render('spaces/form', { title: 'Add a study space', space: { noiseLevel: 'Quiet' }, errors: {}, editing: false });
});
router.post('/', requireUser, checkCsrf, async function(req, res, next) {
  const values = readSpaceInput(req.body);
  try {
    const space = new Space(values);
    await space.save();
    res.redirect(303, '/spaces/' + space._id + '?notice=created');
  } catch (error) {
    const errors = validationErrors(error);
    if (!errors) return next(error);
    res.status(422).render('spaces/form', { title: 'Add a study space', space: values, errors: errors, editing: false });
  }
});

/* READ ONE: use the space ID to show its details. */
router.get('/:id', async function(req, res, next) {
  try {
    const space = await loadSpace(req.params.id);
    const notices = { created: 'Space added.', updated: 'Changes saved.' };
    const notice = typeof req.query.notice === 'string' ? notices[req.query.notice] || '' : '';
    res.render('spaces/detail', { title: space.name, space: space, notice: notice });
  } catch (error) { next(error); }
});

/* UPDATE: show the saved details in the form, then check and save the changes. */
router.get('/:id/edit', requireUser, async function(req, res, next) {
  try {
    const space = await loadSpace(req.params.id);
    res.render('spaces/form', { title: 'Edit study space', space: space, errors: {}, editing: true });
  } catch (error) { next(error); }
});
router.post('/:id/edit', requireUser, checkCsrf, async function(req, res, next) {
  const values = readSpaceInput(req.body);
  try {
    const space = await loadSpace(req.params.id);
    space.set(values);
    await space.save();
    res.redirect(303, '/spaces/' + space._id + '?notice=updated');
  } catch (error) {
    const errors = validationErrors(error);
    if (!errors) return next(error);
    values._id = req.params.id;
    res.status(422).render('spaces/form', { title: 'Edit study space', space: values, errors: errors, editing: true });
  }
});

/* DELETE: show the delete question first. The POST request deletes the space. */
router.get('/:id/delete', requireUser, async function(req, res, next) {
  try {
    const space = await loadSpace(req.params.id);
    res.render('spaces/delete', { title: 'Delete study space', space: space });
  } catch (error) { next(error); }
});
router.post('/:id/delete', requireUser, checkCsrf, async function(req, res, next) {
  try {
    const space = await loadSpace(req.params.id);
    await Space.deleteOne({ _id: space._id });
    res.redirect(303, '/spaces?notice=deleted');
  } catch (error) { next(error); }
});

module.exports = router;
