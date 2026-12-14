import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import ArticleCard from '../ArticleCard/ArticleCard.jsx';
import { selectActiveTag } from '../../store/filtersSlice.js';
import { previewUrl } from '../../data/previews.js';
import { formatRelative } from '../../lib/formatRelative.js';
import { likeArticle } from '../../api/articles.js';

export default function ArticleList({ articles }) {
  const activeTag = useSelector(selectActiveTag);
  const visible = activeTag
    ? articles.filter((article) => article.tags.includes(activeTag))
    : articles;

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {visible.map((article) => (
        <Col key={article._id}>
          <ArticleCard
            id={article._id}
            title={article.title}
            film={article.film}
            author={article.author}
            date={formatRelative(article.publishedAt)}
            previewText={article.previewText}
            imageUrl={previewUrl(article.image)}
            tags={article.tags}
            likes={article.likes}
            onLike={() => likeArticle(article._id).catch(() => {})}
          />
        </Col>
      ))}
    </Row>
  );
}

ArticleList.propTypes = {
  articles: PropTypes.arrayOf(PropTypes.object).isRequired,
};
