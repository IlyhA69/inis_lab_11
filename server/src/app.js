const path = require('node:path');
const express = require('express');
const helmet = require('helmet');
const articles = require('./routes/articles');

/** Приложение Express отдельно от запуска — так его удобно подключать в тестах. */
const app = express();

// Заголовки безопасности и Content Security Policy для всех ответов,
// в том числе для HTML-страниц клиента.
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        fontSrc: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
      },
    },
  }),
);

app.use(express.json({ limit: '100kb' }));

app.use('/api/articles', articles);

// Собранный клиент: страницы отдаёт этот же сервер.
const CLIENT_DIST = path.resolve(__dirname, '../../client/dist');
app.use(express.static(CLIENT_DIST));
app.get(/^\/(?!api\/).*/, (req, res) => res.sendFile(path.join(CLIENT_DIST, 'index.html')));

app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

// Битый JSON в теле запроса — ошибка клиента, а не сервера.
app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Тело запроса — не JSON' });
  }
  console.error(error);
  return res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

module.exports = app;
