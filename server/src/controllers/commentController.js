const Article = require('../models/Article');
const Comment = require('../models/Comment');
const { sendError } = require('./articleController');

async function list(req, res) {
  try {
    const comments = await Comment.find({ article: req.params.id }).sort({ createdAt: 1 });
    res.status(200).json(comments);
  } catch (error) {
    sendError(res, error);
  }
}

async function create(req, res) {
  try {
    const article = await Article.exists({ _id: req.params.id });
    if (!article) return res.status(404).json({ error: 'Статья не найдена' });
    const { author, text } = req.body ?? {};
    const comment = await Comment.create({ article: req.params.id, author, text });
    return res.status(201).json(comment);
  } catch (error) {
    return sendError(res, error);
  }
}

module.exports = { list, create };
