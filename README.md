# Кадр — блог о кино: безопасность

Продолжение ЛР-10. Найдено место, где ввод пользователя попадает на страницу
как HTML, — текст комментария к статье. Показана XSS-атака через это поле и
внедрена защита:

- на сервере текст комментария очищается `sanitize-html` в цепочке
  `express-validator` до сохранения в базу: остаются только `<b>`, `<i>`,
  `<strong>`, `<em>`, все атрибуты удаляются; из имени автора удаляются все теги;
- `helmet` ставит заголовки безопасности на все ответы, в том числе на HTML-страницы;
- Content Security Policy через Helmet: `script-src 'self'`, `object-src 'none'`,
  `frame-ancestors 'none'` и другие;
- на клиенте перед выводом текст ещё раз проходит через DOMPurify.

## Запуск

Нужны Node.js 20 или новее и Docker. Сервер отдаёт и API, и собранный клиент,
поэтому заголовки безопасности приходят вместе со страницей.

```bash
docker compose up -d
cd client && npm install && npm run build && cd ..
cd server && npm install && cp .env.example .env && npm run seed && npm run dev
```

Приложение: <http://localhost:5000/>. Режим разработки клиента с
автообновлением — `npm run dev` в `client` (порт 5173, запросы `/api` уходят
на 5000, но заголовки Helmet в этом режиме есть только у ответов API).

## Проверка

```bash
curl -sI http://localhost:5000/
curl -s -X POST http://localhost:5000/api/articles/<id>/comments \
  -H 'Content-Type: application/json' \
  -d '{"text":"<b>Отличный</b><img src=x onerror=alert(1)>"}'
```

В ответе на первый запрос есть `Content-Security-Policy` и другие заголовки
Helmet, во втором ответе текст комментария — `<b>Отличный</b>`.

Тесты клиента — как в ЛР-9: `npm test` и `npm run test:e2e` в `client`.
