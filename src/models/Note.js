const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Note', noteSchema);