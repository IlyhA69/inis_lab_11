import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LikeButton from '../../src/components/LikeButton/LikeButton.jsx';

describe('LikeButton', () => {
  it('показывает начальное число лайков из props', () => {
    render(<LikeButton initialCount={48} />);
    expect(screen.getByTestId('like-count')).toHaveTextContent('48');
  });

  it('при клике счётчик увеличивается на 1', async () => {
    const user = userEvent.setup();
    render(<LikeButton initialCount={48} />);

    await user.click(screen.getByRole('button'));

    expect(screen.getByTestId('like-count')).toHaveTextContent('49');
  });

  it('каждый следующий клик тоже добавляет 1 и сообщает наверх', async () => {
    const user = userEvent.setup();
    const onLike = jest.fn();
    render(<LikeButton initialCount={0} onLike={onLike} />);

    await user.click(screen.getByRole('button'));
    await user.click(screen.getByRole('button'));

    expect(screen.getByTestId('like-count')).toHaveTextContent('2');
    expect(onLike).toHaveBeenCalledTimes(2);
  });
});
