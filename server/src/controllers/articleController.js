const mongoose = require('mongoose');
const Article = require('../models/Article');

/** Поля, которые клиент может задать; _id и даты ставит база. */
const EDITABLE = ['title', 'content', 'author', 'previewText', 'tags', 'image', 'film', 'publishedAt'];

function pickEditable(body = {}) {
  return Object.fromEntries(EDITABLE.filter((key) => key in body).map((key) => [key, body[key]]));
}

/** Ошибки валидации и неверный id — вина запроса (400), остальное — сбой сервера (500). */
function sendError(res, error) {
  if (error instanceof mongoose.Error.ValidationError) {
    const details = Object.fromEntries(
      Object.entries(error.errors).map(([field, e]) => [field, e.message]),
    );
    return res.status(400).json({ error: 'Ошибка валидации', details });
  }
  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ error: `Неверное значение поля ${error.path}` });
  }
  console.error(error);
  return res.status(500).json({ error: 'Внутренняя ошибка сервера' });
}

async function list(req, res) {
  try {
    const articles = await Article.find().sort({ publishedAt: -1 });
    res.status(200).json(articles);
  } catch (error) {
    sendError(res, error);
  }
}

async function getById(req, res) {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Статья не найдена' });
    return res.status(200).json(article);
  } catch (error) {
    return sendError(res, error);
  }
}

async function create(req, res) {
  try {
    const article = await Article.create(pickEditable(req.body));
    res.status(201).json(article);
  } catch (error) {
    sendError(res, error);
  }
}

async function update(req, res) {
  try {
    const article = await Article.findByIdAndUpdate(req.params.id, pickEditable(req.body), {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!article) return res.status(404).json({ error: 'Статья не найдена' });
    return res.status(200).json(article);
  } catch (error) {
    return sendError(res, error);
  }
}

async function remove(req, res) {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ error: 'Статья не найдена' });
    return res.status(200).json({ message: 'Статья удалена', id: article.id });
  } catch (error) {
    return sendError(res, error);
  }
}

async function like(req, res) {
  try {
    const article = await Article.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { returnDocument: 'after' },
    );
    if (!article) return res.status(404).json({ error: 'Статья не найдена' });
    return res.status(200).json({ likes: article.likes });
  } catch (error) {
    return sendError(res, error);
  }
}

module.exports = { list, getById, create, update, remove, like, sendError };
