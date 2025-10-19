const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    topic: {
      type: String,
      required: [true, 'Topic is required'],
      trim: true,
    },
    notes: {
      type: String,
      required: [true, 'Notes content is required'],
    },
    images: [
      {
        url: {
          type: String,
        },
        caption: {
          type: String,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Blog', blogSchema);
