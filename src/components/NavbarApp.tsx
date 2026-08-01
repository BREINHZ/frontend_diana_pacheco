import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../index.css'; 

const NavbarApp: React.FC = () => {
  return (
    <Navbar className="navbar-verde-claro" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">Clientes</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav className="me-auto">
      
            <Nav.Link as={Link} to="/alumnospruebaenero">Alumnos</Nav.Link>
            <Nav.Link as={Link} to="/materiaspruebaenero">Materias</Nav.Link>
            <Nav.Link as={Link} to="/notaspruebaenero">Registro de notas</Nav.Link>
            <Nav.Link as={Link} to="/notasporalumno">Notas por alumno</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarApp;

