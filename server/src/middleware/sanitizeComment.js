const { body, validationResult } = require('express-validator');
const sanitizeHtml = require('sanitize-html');

/** В комментарии можно выделять текст; всё остальное — теги, атрибуты, скрипты — удаляется. */
const ALLOWED = {
  allowedTags: ['b', 'i', 'strong', 'em'],
  allowedAttributes: {},
  disallowedTagsMode: 'discard',
};

function cleanHtml(value) {
  return sanitizeHtml(value, ALLOWED).trim();
}

/** Проверка и очистка полей комментария до сохранения в базу. */
const sanitizeComment = [
  body('author')
    .optional()
    .isString()
    .customSanitizer((value) => sanitizeHtml(value, { allowedTags: [], allowedAttributes: {} }).trim())
    .isLength({ max: 60 }),
  body('text')
    .isString().withMessage('Нужен текст комментария')
    .customSanitizer(cleanHtml)
    .notEmpty().withMessage('Комментарий пустой после очистки')
    .isLength({ max: 500 }).withMessage('Комментарий длиннее 500 символов'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const details = Object.fromEntries(errors.array().map((e) => [e.path, e.msg]));
      return res.status(400).json({ error: 'Ошибка валидации', details });
    }
    return next();
  },
];

module.exports = { sanitizeComment, cleanHtml };
