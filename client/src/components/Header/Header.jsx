import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../assets/logo.svg';
import { selectActiveTag } from '../../store/filtersSlice.js';

export default function Header() {
  const activeTag = useSelector(selectActiveTag);

  return (
    <Navbar expand="md" bg="white" className="border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img src={logo} alt="Кадр" height={32} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Рецензии</Nav.Link>
          </Nav>
          <span className="text-secondary small">
            {activeTag ? `Тег: ${activeTag}` : 'Все рецензии'}
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
