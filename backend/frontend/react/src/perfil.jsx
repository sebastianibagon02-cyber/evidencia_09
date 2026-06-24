// src/Perfil.jsx
import React from 'react';

const Perfil = () => {
  return (
    <div className="cyber-panel" style={{ padding: '35px', display: 'flex', gap: '30px', alignItems: 'center' }}>
      {/* Marcador de posición para la foto con silueta geométrica */}
      <div style={{ 
        width: '180px', 
        height: '220px', 
        border: '1px solid var(--accent-gold)', 
        background: 'rgba(200,160,100,0.05)',
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' /* Foto Hexagonal */
      }}>
        <span style={{ color: 'var(--accent-gold)', fontSize: '0.8rem' }}>AVATAR.SYS</span>
      </div>
      
      <div style={{ flex: 1 }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', margin: '0 0 10px 0' }}>Jhon Sebastian Buitrago</h1>
        <h3 style={{ color: 'var(--accent-gold)', fontSize: '1rem', marginTop: '0', letterSpacing: '1px' }}>
          &gt;_ ANALISTA Y DESARROLLADOR DE SOFTWARE
        </h3>
        <p style={{ color: 'var(--text-gray)', lineHeight: '1.6', fontSize: '0.95rem' }}>
          aprendiz sena del programa Analisisy desarrollo de software (ADSO) actualmente cursando el cuarto trimestre
        </p>
      </div>
    </div>
  );
};

export default Perfil;