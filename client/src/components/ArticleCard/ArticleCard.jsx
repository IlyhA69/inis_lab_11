import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Badge from 'react-bootstrap/Badge';
import Card from 'react-bootstrap/Card';
import Avatar from '../Avatar/Avatar.jsx';
import LikeButton from '../LikeButton/LikeButton.jsx';
import ShareButton from '../ShareButton/ShareButton.jsx';

export default function ArticleCard({ id, title, film, author, date, previewText, imageUrl, tags = [], likes = 0, onLike }) {
  const url = `/articles/${id}`;

  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={imageUrl} alt={film ? `Иллюстрация к рецензии на фильм «${film}»` : ''} />
      <Card.Body className="d-flex flex-column gap-2">
        <div className="d-flex gap-1" aria-label="Теги">
          {tags.map((tag) => (
            <Badge key={tag} pill bg="" className="tag">
              {tag}
            </Badge>
          ))}
        </div>
        <Card.Title as="h2" className="fs-5 mb-0">
          <Link to={url} className="text-reset text-decoration-none">{title}</Link>
        </Card.Title>
        <Card.Text className="text-secondary">{previewText}</Card.Text>
        <div className="d-flex align-items-center gap-2 mt-auto small">
          <Avatar size={28} />
          <span className="fw-semibold">{author}</span>
          <span className="text-secondary">· {date}</span>
        </div>
      </Card.Body>
      <Card.Footer className="bg-transparent border-0 pb-3 d-flex justify-content-between align-items-center">
        <LikeButton initialCount={likes} title={title} onLike={onLike} />
        <ShareButton url={url} title={title} />
      </Card.Footer>
    </Card>
  );
}

ArticleCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  film: PropTypes.string,
  author: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  previewText: PropTypes.string,
  imageUrl: PropTypes.string,
  tags: PropTypes.arrayOf(PropTypes.string),
  likes: PropTypes.number,
  onLike: PropTypes.func,
};
