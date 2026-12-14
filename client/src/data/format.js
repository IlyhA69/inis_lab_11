const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
});

export function formatDate(iso) {
  return dateFormat.format(new Date(iso));
}
