import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavbarApp from './components/NavbarApp';

import { AlumnoPage } from './pages/AlumnoPage';
import { MateriaPage } from './pages/MateriaPage';
import { NotaPage } from './pages/NotaPage';
import { NotasAlumnoPage } from './pages/NotasAlumnoPage';

import './index.css';

const App: React.FC = () => {
  return (
    <Router>
      <NavbarApp />

      <Routes>
        <Route path="/alumnospruebaenero" element={<AlumnoPage />} />
        <Route path="/materiaspruebaenero" element={<MateriaPage />} />
        <Route path="/notaspruebaenero" element={<NotaPage />} />
        <Route path="/notasporalumno" element={<NotasAlumnoPage />} />

        {/* Puedes agregar más rutas aquí */}
      </Routes>
    </Router>
  );
};

export default App;
