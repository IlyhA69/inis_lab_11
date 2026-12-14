import { expect, test } from '@playwright/test';

const ID = '6ae860980e2ee59cbac6ef26';

const ARTICLES = [
  {
    _id: ID,
    title: '«Сталкер»: фильм, который не торопится',
    previewText: 'Три человека идут через Зону к комнате, где исполняются желания.',
    content: 'Три человека идут через Зону к комнате, где исполняются желания.\n\nСмотреть стоит на большом экране.',
    author: 'Анна Ковалёва',
    tags: ['классика', 'фантастика'],
    image: 'stalker.webp',
    likes: 48,
    publishedAt: '2026-10-30T18:20:00Z',
  },
];

const COMMENTS = [
  { _id: 'c1', author: 'Олег', text: 'Сцена с дрезиной всё так же лучшая.', createdAt: '2026-10-31T09:00:00Z' },
];

test('Комментирование статьи: читатель оставляет комментарий и видит его под статьёй', async ({ page }) => {
  // Подменяем API: статьи и комментарии отдаются из констант,
  // POST возвращает комментарий так, как это сделал бы сервер.
  const sent = [];
  await page.route('**/api/articles', (route) => route.fulfill({ json: ARTICLES }));
  await page.route(`**/api/articles/${ID}`, (route) => route.fulfill({ json: ARTICLES[0] }));
  await page.route(`**/api/articles/${ID}/comments`, async (route) => {
    const request = route.request();
    if (request.method() === 'GET') {
      await route.fulfill({ json: COMMENTS });
      return;
    }
    const body = request.postDataJSON();
    sent.push(body);
    await route.fulfill({
      status: 201,
      json: { ...body, _id: 'c2', article: ID, createdAt: new Date().toISOString() },
    });
  });

  // 1. С ленты переходим на страницу статьи.
  await page.goto('/');
  await page.getByRole('link', { name: '«Сталкер»: фильм, который не торопится' }).click();
  await expect(page).toHaveURL(new RegExp(`/articles/${ID}$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('«Сталкер»: фильм, который не торопится');

  // 2. Под статьёй один комментарий.
  const comments = page.getByTestId('comments').getByRole('listitem');
  await expect(comments).toHaveCount(1);

  // 3. Вводим текст и отправляем.
  await page.getByPlaceholder('Напишите комментарий').fill('Посмотрел вчера в кинотеатре — согласен с каждым словом.');
  await page.getByRole('button', { name: 'Отправить' }).click();

  // 4. Комментарий ушёл на сервер и появился последним в списке, поле очищено.
  await expect(comments).toHaveCount(2);
  await expect(comments.last()).toContainText('Посмотрел вчера в кинотеатре — согласен с каждым словом.');
  await expect(comments.last()).toContainText('только что');
  await expect(page.getByPlaceholder('Напишите комментарий')).toHaveValue('');
  expect(sent).toEqual([{ author: 'Вы', text: 'Посмотрел вчера в кинотеатре — согласен с каждым словом.' }]);
});
