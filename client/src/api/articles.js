/**
 * Обращения к API статей. Компоненты не вызывают fetch напрямую: в unit-тестах
 * модуль подменяется через jest.mock, в E2E запросы перехватываются по адресу.
 */
const BASE = '/api/articles';

async function request(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error || `Ошибка ${response.status}`);
    error.details = data.details;
    throw error;
  }
  return data;
}

export function fetchArticles() {
  return request(BASE);
}

export function fetchArticle(id) {
  return request(`${BASE}/${id}`);
}

export function likeArticle(id) {
  return request(`${BASE}/${id}/like`, { method: 'POST' });
}

export function fetchComments(id) {
  return request(`${BASE}/${id}/comments`);
}

export function createComment(id, comment) {
  return request(`${BASE}/${id}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(comment),
  });
}
