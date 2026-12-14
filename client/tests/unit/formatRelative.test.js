import { formatRelative, plural } from '../../src/lib/formatRelative.js';

const NOW = new Date('2026-11-02T12:00:00Z');
const ago = (ms) => new Date(NOW.getTime() - ms);
const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

describe('formatRelative — дата публикации относительно текущего момента', () => {
  it('меньше минуты назад — «только что»', () => {
    expect(formatRelative(ago(30 * 1000), NOW)).toBe('только что');
  });

  it('минуты с правильным окончанием', () => {
    expect(formatRelative(ago(1 * MIN), NOW)).toBe('1 минуту назад');
    expect(formatRelative(ago(3 * MIN), NOW)).toBe('3 минуты назад');
    expect(formatRelative(ago(11 * MIN), NOW)).toBe('11 минут назад');
  });

  it('2 часа назад', () => {
    expect(formatRelative(ago(2 * HOUR), NOW)).toBe('2 часа назад');
  });

  it('часы: 1 час, 5 часов, 21 час', () => {
    expect(formatRelative(ago(1 * HOUR + 5 * MIN), NOW)).toBe('1 час назад');
    expect(formatRelative(ago(5 * HOUR), NOW)).toBe('5 часов назад');
    expect(formatRelative(ago(21 * HOUR), NOW)).toBe('21 час назад');
  });

  it('вчера и несколько дней назад', () => {
    expect(formatRelative(ago(1 * DAY + HOUR), NOW)).toBe('вчера');
    expect(formatRelative(ago(3 * DAY), NOW)).toBe('3 дня назад');
    expect(formatRelative(ago(6 * DAY), NOW)).toBe('6 дней назад');
  });

  it('старше недели — обычная дата', () => {
    expect(formatRelative('2026-10-09T16:30:00Z', NOW)).toBe('9 октября 2026');
  });

  it('принимает строку ISO, как приходит из API', () => {
    expect(formatRelative('2026-11-02T10:00:00Z', NOW)).toBe('2 часа назад');
  });
});

describe('plural — форма слова для числа', () => {
  it.each([
    [1, 'час'], [2, 'часа'], [4, 'часа'], [5, 'часов'],
    [11, 'часов'], [12, 'часов'], [21, 'час'], [22, 'часа'], [25, 'часов'],
  ])('%i — %s', (n, word) => {
    expect(plural(n, ['час', 'часа', 'часов'])).toBe(word);
  });
});
