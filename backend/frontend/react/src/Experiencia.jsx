// src/Experiencia.jsx
import React from 'react';

const Experiencia = () => {
  const trabajos = [
    {
      id: "01",
      empresa: "Parrilla Colombia",
      roles: "preparacion de jugos,parrillero, impulsador,shawer",
      periodo: "2025-actualidad",
      descripcion: "Diseño e implementación de bases de datos relacionales y desarrollo de módulos funcionales integrando arquitecturas desacopladas."
    },
  
  ];

  return (
    <div className="cyber-panel" style={{ padding: '35px' }}>
      <h2 style={{ color: 'var(--accent-gold)', marginTop: '0', fontSize: '1.25rem', marginBottom: '30px' }}>
        //  Experiencia_laboral
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {trabajos.map((job) => (
          <div key={job.id} style={{ 
            borderLeft: '2px solid rgba(200, 160, 100, 0.4)', 
            paddingLeft: '20px',
            position: 'relative'
          }}>
            {/* Nodo de la línea de tiempo */}
            <div style={{
              position: 'absolute',
              left: '-6px',
              top: '5px',
              width: '10px',
              height: '10px',
              background: 'var(--accent-gold)',
              transform: 'rotate(45deg)'
            }}></div>

            <span style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', block: 'inline-block' }}>
              [{job.id}] // {job.periodo}
            </span>
            <h3 style={{ margin: '5px 0', fontSize: '1.1rem', color: '#fff' }}>{job.rol}</h3>
            <h4 style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: 'var(--text-gray)' }}>{job.empresa}</h4>
            <p style={{ margin: '0', color: 'var(--text-gray)', fontSize: '0.85rem', lineHeight: '1.5' }}>
              &gt;&gt; {job.descripcion}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experiencia;