"use strict";
// Only read the expected form fields. Do not use the submitted body as a query.
function readSpaceInput(body) {
  const result = {};
  for (const field of ['name', 'category', 'location', 'description', 'noiseLevel', 'hours', 'website', 'seats']) result[field] = typeof body[field] === 'string' ? body[field].trim() : '';
  for (const field of ['wifi', 'outlets', 'accessible']) result[field] = body[field] === 'on';
  return result;
}
function validationErrors(error) {
  if (error.name !== 'ValidationError') return null;
  const errors = {};
  for (const [key, value] of Object.entries(error.errors)) errors[key] = value.name === 'CastError' && key === 'seats' ? 'Enter a whole number of seats.' : value.message;
  return errors;
}
module.exports = { readSpaceInput, validationErrors };
