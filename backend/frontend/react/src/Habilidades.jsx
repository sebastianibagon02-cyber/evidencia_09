// src/Habilidades.jsx
import React from 'react';

const Habilidades = () => {
  const skills = [
    { nombre: "PYTHON / DJANGO", nivel: "███████░░░", porcentaje: "70%" },
    { nombre: "JAVASCRIPT / REACT", nivel: "████████░░", porcentaje: "80%" },
    { nombre: "mysql,postgre sql / RELATIONAL DATABASES", nivel: "███████░░░", porcentaje: "70%" },
    { nombre: "GIT / VERSION CONTROL", nivel: "█████████░", porcentaje: "90%" }
  ];

  return (
    <div className="cyber-panel" style={{ padding: '35px', maxWidth: '700px' }}>
      <h2 style={{ color: 'var(--accent-gold)', marginTop: '0', fontSize: '1.25rem', marginBottom: '25px' }}>
        // Habilidades 
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {skills.map((skill, index) => (
          <div key={index}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '5px' }}>
              <span style={{ color: '#fff' }}>&gt; {skill.nombre}</span>
              <span style={{ color: 'var(--accent-gold)' }}>{skill.porcentaje}</span>
            </div>
            <div style={{ 
              fontFamily: 'monospace', 
              color: 'var(--accent-gold)', 
              letterSpacing: '2px',
              fontSize: '1.1rem',
              background: 'rgba(0,0,0,0.2)',
              padding: '4px 10px',
              border: '1px solid #1a232e'
            }}>
              {skill.nivel}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Habilidades;