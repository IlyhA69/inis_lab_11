import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import Button from 'react-bootstrap/Button';
import { resetTag, selectActiveTag, setTag } from '../../store/filtersSlice.js';

export default function TagFilter({ tags }) {
  const activeTag = useSelector(selectActiveTag);
  const dispatch = useDispatch();

  return (
    <div className="d-flex flex-wrap gap-2 mb-4" role="group" aria-label="Фильтр по тегам">
      <Button
        variant={activeTag === null ? 'primary' : 'outline-primary'}
        size="sm"
        className="rounded-pill px-3"
        aria-pressed={activeTag === null}
        onClick={() => dispatch(resetTag())}
      >
        Все
      </Button>
      {tags.map((tag) => (
        <Button
          key={tag}
          variant={activeTag === tag ? 'primary' : 'outline-primary'}
          size="sm"
          className="rounded-pill px-3"
          aria-pressed={activeTag === tag}
          onClick={() => dispatch(setTag(tag))}
        >
          {tag}
        </Button>
      ))}
    </div>
  );
}

TagFilter.propTypes = {
  tags: PropTypes.arrayOf(PropTypes.string).isRequired,
};
