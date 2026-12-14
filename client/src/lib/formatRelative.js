const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Форма слова для числа: 1 час, 2 часа, 5 часов. */
export function plural(n, [one, few, many]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

const longDate = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

/**
 * Дата публикации относительно текущего момента: «только что», «5 минут назад»,
 * «2 часа назад», «вчера», «3 дня назад». Старше недели — обычная дата.
 * now передаётся аргументом, чтобы функцию можно было проверить без подмены часов.
 */
export function formatRelative(date, now = new Date()) {
  const diff = new Date(now) - new Date(date);

  if (diff < MINUTE) return 'только что';
  if (diff < HOUR) {
    const minutes = Math.floor(diff / MINUTE);
    return `${minutes} ${plural(minutes, ['минуту', 'минуты', 'минут'])} назад`;
  }
  if (diff < DAY) {
    const hours = Math.floor(diff / HOUR);
    return `${hours} ${plural(hours, ['час', 'часа', 'часов'])} назад`;
  }
  const days = Math.floor(diff / DAY);
  if (days === 1) return 'вчера';
  if (days < 7) return `${days} ${plural(days, ['день', 'дня', 'дней'])} назад`;
  return longDate.format(new Date(date)).replace(' г.', '');
}
