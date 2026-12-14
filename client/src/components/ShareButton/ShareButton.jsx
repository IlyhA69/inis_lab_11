import PropTypes from 'prop-types';
import Button from 'react-bootstrap/Button';
import shareIcon from '../../assets/share.svg';

/** Копирует ссылку на статью в буфер обмена. */
export default function ShareButton({ url, title }) {
  function handleClick() {
    navigator.clipboard?.writeText(new URL(url, window.location.origin).href);
  }

  return (
    <Button
      variant="link"
      size="sm"
      className="p-1"
      aria-label={`Поделиться: ${title}`}
      title="Скопировать ссылку"
      onClick={handleClick}
    >
      <img src={shareIcon} width="18" height="18" alt="" />
    </Button>
  );
}

ShareButton.propTypes = {
  url: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};
