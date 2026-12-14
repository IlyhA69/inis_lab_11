import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ArticlePage from '../../src/pages/ArticlePage.jsx';
import * as api from '../../src/api/articles.js';

// Сервер не нужен: модуль API подменяется целиком.
jest.mock('../../src/api/articles.js');
jest.mock('../../src/data/previews.js', () => ({ previewUrl: () => 'preview.webp' }));

const ARTICLE = {
  _id: 'a1',
  title: '«Сталкер»: фильм, который не торопится',
  content: 'Первый абзац.\n\nВторой абзац.',
  author: 'Анна Ковалёва',
  tags: ['классика'],
  likes: 48,
  image: 'stalker.webp',
  publishedAt: new Date().toISOString(),
};

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/articles/a1']}>
      <Routes>
        <Route path="/articles/:id" element={<ArticlePage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ArticlePage', () => {
  beforeEach(() => {
    api.fetchArticle.mockResolvedValue(ARTICLE);
    api.fetchComments.mockResolvedValue([]);
  });

  it('загружает статью по id из адреса', async () => {
    renderPage();
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('«Сталкер»');
    expect(api.fetchArticle).toHaveBeenCalledWith('a1');
  });

  it('отправляет комментарий и добавляет его в список', async () => {
    api.createComment.mockImplementation(async (id, comment) => ({
      _id: 'c1', ...comment, createdAt: new Date().toISOString(),
    }));
    const user = userEvent.setup();
    renderPage();

    await user.type(await screen.findByPlaceholderText('Напишите комментарий'), 'Хороший разбор');
    await user.click(screen.getByRole('button', { name: 'Отправить' }));

    expect(api.createComment).toHaveBeenCalledWith('a1', { author: 'Вы', text: 'Хороший разбор' });
    expect(await screen.findByText('Хороший разбор')).toBeInTheDocument();
  });
});
