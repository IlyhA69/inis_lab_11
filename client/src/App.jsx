import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Header from './components/Header/Header.jsx';
import FeedPage from './pages/FeedPage.jsx';
import ArticlePage from './pages/ArticlePage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <a href="#content" className="skip-link">Перейти к содержимому</a>
      <Header />
      <Container as="main" id="content" tabIndex={-1} className="py-4 py-lg-5">
        <Routes>
          <Route path="/" element={<FeedPage />} />
          <Route path="/articles/:id" element={<ArticlePage />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
