import React, { useState } from 'react';

function Contacto() {
  // Los estados internos del formulario en React
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [correo, setCorreo] = useState('');
  const [numeroCelular, setNumeroCelular] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Lógica para separar el nombre completo en nombres y apellidos para Django
    const partes = nombreCompleto.trim().split(' ');
    const nombres = partes[0] || '';
    const apellidos = partes.slice(1).join(' ') || ' '; // Si no pone apellido, manda un espacio

    // Estructura exacta que espera tu modelo de Django
    const dataParaDjango = {
      nombres: nombres,
      apellidos: apellidos,
      Correo: correo, // Con 'C' mayúscula tal como está en tu models.py
      numero_celular: numeroCelular
    };

    try {
      const response = await fetch('http://localhost:8000/api/personas/', { // Ajusta a tu URL de Django
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataParaDjango),
      });

      if (response.ok) {
        alert('¡Transmisión exitosa al sistema!');
        setNombreCompleto('');
        setCorreo('');
        setNumeroCelular('');
      } else {
        alert('Error en los canales de transmisión.');
      }
    } catch (error) {
      console.error('Error de conexión con el backend:', error);
    }
  };

  return (
    <div className="cyber-panel" style={{ padding: '30px', maxWidth: '500px', margin: 'auto' }}>
      <h2 style={{ color: 'var(--accent-gold)', textAlign: 'center', marginBottom: '30px' }}>
        Contactame
      </h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* IDENTIFICADOR (Mapea a nombres y apellidos) */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '5px', textAlign: 'center' }}>nombre</label>
          <input 
            type="text" 
            placeholder="Tu nombre" 
            value={nombreCompleto}
            onChange={(e) => setNombreCompleto(e.target.value)}
            style={{ width: '100%', padding: '10px', background: '#0d1117', border: '1px solid #30363d', color: '#fff', textAlign: 'center' }}
            required
          />
        </div>

        {/* CANAL DIGITAL (Mapea a Correo) */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '5px', textAlign: 'center' }}>correo</label>
          <input 
            type="email" 
            placeholder="correo@ejemplo.com" 
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            style={{ width: '100%', padding: '10px', background: '#0d1117', border: '1px solid #30363d', color: '#fff', textAlign: 'center' }}
            required
          />
        </div>

        {/* CANAL TELEFÓNICO (Mapea a numero_celular) */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', color: '#888', marginBottom: '5px', textAlign: 'center' }}>numero de celular</label>
          <input 
            type="text" 
            placeholder="Número telefónico" 
            value={numeroCelular}
            onChange={(e) => setNumeroCelular(e.target.value)}
            style={{ width: '100%', padding: '10px', background: '#0d1117', border: '1px solid #30363d', color: '#fff', textAlign: 'center' }}
            required
          />
        </div>

        <button type="submit" className="cyber-btn" style={{ marginTop: '10px', padding: '12px', border: '1px solid var(--accent-gold)', background: 'transparent', color: 'var(--accent-gold)', cursor: 'pointer' }}>
          ENVIAR
        </button>
      </form>
    </div>
  );
}

export default Contacto;