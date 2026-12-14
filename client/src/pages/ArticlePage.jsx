import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Alert from 'react-bootstrap/Alert';
import Badge from 'react-bootstrap/Badge';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';
import Avatar from '../components/Avatar/Avatar.jsx';
import LikeButton from '../components/LikeButton/LikeButton.jsx';
import ShareButton from '../components/ShareButton/ShareButton.jsx';
import CommentInput from '../components/CommentInput/CommentInput.jsx';
import CommentList from '../components/CommentList/CommentList.jsx';
import { createComment, fetchArticle, fetchComments, likeArticle } from '../api/articles.js';
import { previewUrl } from '../data/previews.js';
import { formatRelative } from '../lib/formatRelative.js';

export default function ArticlePage() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [comments, setComments] = useState([]);
  const [error, setError] = useState('');
  const [sendError, setSendError] = useState('');

  useEffect(() => {
    Promise.all([fetchArticle(id), fetchComments(id)])
      .then(([loadedArticle, loadedComments]) => {
        setArticle(loadedArticle);
        setComments(loadedComments);
      })
      .catch((e) => setError(e.message));
  }, [id]);

  async function addComment(text) {
    setSendError('');
    try {
      const comment = await createComment(id, { author: 'Вы', text });
      setComments((current) => [...current, comment]);
    } catch (e) {
      setSendError(e.message);
    }
  }

  if (error) return <Alert variant="danger">Не удалось открыть статью: {error}</Alert>;
  if (!article) return <Spinner animation="border" role="status"><span className="visually-hidden">Загрузка</span></Spinner>;

  return (
    <Row className="justify-content-center">
      <Col lg={8}>
        <Link to="/" className="small">← Все рецензии</Link>
        <article className="mt-3">
          <div className="d-flex gap-1 mb-2">
            {article.tags.map((tag) => (
              <Badge key={tag} pill bg="" className="tag">{tag}</Badge>
            ))}
          </div>
          <h1 className="mb-3">{article.title}</h1>
          <div className="d-flex align-items-center gap-2 mb-4 small">
            <Avatar size={32} />
            <span className="fw-semibold">{article.author}</span>
            <span className="text-secondary">· {formatRelative(article.publishedAt)}</span>
          </div>
          {article.image && (
            <img
              src={previewUrl(article.image)}
              alt={article.film ? `Иллюстрация к рецензии на фильм «${article.film}»` : ''}
              className="img-fluid rounded mb-4 w-100"
            />
          )}
          {article.content.split('\n\n').map((paragraph) => (
            <p key={paragraph} className="fs-5">{paragraph}</p>
          ))}
          <div className="d-flex align-items-center gap-2 my-4">
            <LikeButton initialCount={article.likes} title={article.title} onLike={() => likeArticle(id).catch(() => {})} />
            <ShareButton url={`/articles/${id}`} title={article.title} />
          </div>
        </article>

        <section className="border-top pt-4" aria-labelledby="comments-heading">
          <h2 id="comments-heading" className="fs-3 mb-3">Комментарии</h2>
          <CommentList comments={comments} />
          {sendError && <Alert variant="danger" role="alert">{sendError}</Alert>}
          <CommentInput onSubmit={addComment} />
        </section>
      </Col>
    </Row>
  );
}
