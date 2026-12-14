import { useEffect, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';
import ArticleList from '../components/ArticleList/ArticleList.jsx';
import TagFilter from '../components/TagFilter/TagFilter.jsx';
import { fetchArticles } from '../api/articles.js';
import { tags } from '../data/articles.js';

export default function FeedPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchArticles()
      .then(setArticles)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <h1 className="mb-3">Свежие рецензии</h1>
      <TagFilter tags={tags} />
      {loading && <Spinner animation="border" role="status"><span className="visually-hidden">Загрузка</span></Spinner>}
      {error && <Alert variant="danger">Не удалось загрузить статьи: {error}</Alert>}
      {!loading && !error && <ArticleList articles={articles} />}
    </>
  );
}
