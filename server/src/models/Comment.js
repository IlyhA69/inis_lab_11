const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    article: { type: mongoose.Schema.Types.ObjectId, ref: 'Article', required: true, index: true },
    author: { type: String, trim: true, default: 'Гость', maxlength: 60 },
    text: {
      type: String,
      required: [true, 'Нужен текст комментария'],
      trim: true,
      maxlength: [500, 'Комментарий длиннее 500 символов'],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Comment', commentSchema);
