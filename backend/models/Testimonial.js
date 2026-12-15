const { Schema, model } = require('mongoose');

module.exports = model(
  'Testimonial',
  new Schema({
    name: { type: String, required: true },
    place: String,
    text: { type: String, required: true },
    order: { type: Number, default: 0 },
  })
);
