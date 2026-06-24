// src/Hobbies.jsx
import React from 'react';

const Hobbies = () => {
  const gustos = [
    { titulo: "mopntar bicicleta", desc: "Utilizo la bicicleta apra irme al trbaajo y para el sena." },
    { titulo: "jugar futbol", desc: "en mis ratos libres suelo jugar futbol." },
  
  ];

  return (
    <div className="cyber-panel" style={{ padding: '35px' }}>
      <h2 style={{ color: 'var(--accent-gold)', marginTop: '0', fontSize: '1.25rem', marginBottom: '25px' }}>
        // Mis Intereses Personales
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {gustos.map((hobby, index) => (
          <div key={index} style={{ 
            background: 'rgba(0, 0, 0, 0.3)', 
            border: '1px solid #1c2733', 
            padding: '20px',
            position: 'relative'
          }}>
            {/* Mini tag decorativo en la esquina */}
            <div style={{ 
              position: 'absolute', 
              top: '0', 
              right: '0', 
              background: 'rgba(200,160,100,0.1)', 
              color: 'var(--accent-gold)', 
              fontSize: '0.65rem',
              padding: '2px 6px'
            }}>
              SUB_REF_0{index + 1}
            </div>

            <h3 style={{ color: 'var(--accent-gold)', fontSize: '0.95rem', margin: '0 0 10px 0' }}>
              [//] {hobby.titulo}
            </h3>
            <p style={{ color: 'var(--text-gray)', fontSize: '0.8rem', lineHeight: '1.5', margin: '0' }}>
              {hobby.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hobbies;