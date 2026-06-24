import React, { useState } from 'react';
import './App.css';

// Corregidas las rutas exactas en minúsculas para Fedora (Linux)
import Perfil from './perfil'; // Con 'p' minúscula
import Experiencia from './Experiencia'; // Con 'E' mayúscula
import Habilidades from './Habilidades'; // Con 'H' mayúscula
import Hobbies from './Hobbies'; // Con 'H' mayúscula
import Contacto from './Contacto'; // Con 'C' mayúscula

function App() {
  const [moduloActivo, setModuloActivo] = useState('perfil');

  return (
    <div style={{ display: 'flex', minHeight: '100vh', padding: '30px', gap: '30px' }}>
      
      {/* MENÚ IZQUIERDO DE NAVEGACIÓN */}
      <div className="cyber-panel" style={{ width: '280px', padding: '25px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <h2 style={{ color: 'var(--accent-gold)', fontSize: '1.2rem', marginBottom: '20px', borderBottom: '1px solid #1f2d3d', paddingBottom: '10px' }}>
          menu
        </h2>
        <button className={`cyber-btn ${moduloActivo === 'perfil' ? 'active' : ''}`} onClick={() => setModuloActivo('perfil')}> Perfil </button>
        <button className={`cyber-btn ${moduloActivo === 'experiencia' ? 'active' : ''}`} onClick={() => setModuloActivo('experiencia')}> Experiencia_laboral </button>
        <button className={`cyber-btn ${moduloActivo === 'habilidades' ? 'active' : ''}`} onClick={() => setModuloActivo('habilidades')}> Habilidades en las que me desempeño</button>
        <button className={`cyber-btn ${moduloActivo === 'hobbies' ? 'active' : ''}`} onClick={() => setModuloActivo('hobbies')}> Hobbies</button>
        <button className={`cyber-btn ${moduloActivo === 'contacto' ? 'active' : ''}`} onClick={() => setModuloActivo('contacto')}> Contactame </button>
      </div>

      {/* ÁREA DE CONTENIDO DINÁMICO */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {moduloActivo === 'perfil' && <Perfil />}
        {moduloActivo === 'experiencia' && <Experiencia />}
        {moduloActivo === 'habilidades' && <Habilidades />}
        {moduloActivo === 'hobbies' && <Hobbies />}
        {moduloActivo === 'contacto' && <Contacto />}
      </div>

    </div>
  );
}

export default App;