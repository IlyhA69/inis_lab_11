import DOMPurify from 'dompurify';
import PropTypes from 'prop-types';
import ListGroup from 'react-bootstrap/ListGroup';
import Avatar from '../Avatar/Avatar.jsx';
import { formatRelative } from '../../lib/formatRelative.js';

const PURIFY = { ALLOWED_TAGS: ['b', 'i', 'strong', 'em'], ALLOWED_ATTR: [] };

export default function CommentList({ comments }) {
  if (comments.length === 0) {
    return <p className="text-secondary">Пока никто не написал. Будьте первым.</p>;
  }

  return (
    <ListGroup as="ul" variant="flush" className="mb-4" data-testid="comments">
      {comments.map((comment) => (
        <ListGroup.Item as="li" key={comment._id} className="d-flex gap-3 px-0 bg-transparent">
          <Avatar size={36} />
          <div>
            <div>
              <span className="fw-semibold">{comment.author}</span>
              <span className="text-secondary small"> · {formatRelative(comment.createdAt)}</span>
            </div>
            {/* В комментарии разрешено выделение <b> и <i>. Сервер уже очистил текст,
                DOMPurify — вторая защита на случай старых записей в базе. */}
            <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(comment.text, PURIFY) }} />
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}

CommentList.propTypes = {
  comments: PropTypes.arrayOf(PropTypes.object).isRequired,
};
