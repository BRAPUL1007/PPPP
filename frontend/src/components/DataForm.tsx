import React, { useState } from 'react';

const DataForm: React.FC = () => {
  const [data, setData] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    try {
      // Simulación de concurrencia y manejo de excepciones
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (data.trim() === '') {
            reject(new Error('El campo no puede estar vacío'));
          } else {
            resolve('OK');
          }
        }, 500);
      });
      setStatus('Datos enviados correctamente');
    } catch (err: any) {
      setStatus(err.message);
    }
  };

  return (
    <div className="form-container">
      <h2>Ingreso de Datos</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Dato financiero" value={data} onChange={e => setData(e.target.value)} required />
        <button type="submit">Enviar</button>
      </form>
      {status && <div className="status">{status}</div>}
    </div>
  );
};

export default DataForm;
