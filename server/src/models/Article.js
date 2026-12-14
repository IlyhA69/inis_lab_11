const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Нужен заголовок'],
      trim: true,
      maxlength: [200, 'Заголовок длиннее 200 символов'],
    },
    content: {
      type: String,
      required: [true, 'Нужен текст статьи'],
    },
    author: {
      type: String,
      trim: true,
      default: 'Редакция',
    },
    previewText: { type: String, trim: true, maxlength: 300 },
    tags: { type: [String], default: [] },
    image: { type: String, trim: true },
    film: { type: String, trim: true },
    likes: { type: Number, min: 0, default: 0 },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

module.exports = mongoose.model('Article', articleSchema);
