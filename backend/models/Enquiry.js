const { Schema, model } = require('mongoose');

module.exports = model(
  'Enquiry',
  new Schema(
    {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      email: String,
      service: String,
      country: String,
      message: { type: String, required: true },
    },
    { timestamps: true }
  )
);
