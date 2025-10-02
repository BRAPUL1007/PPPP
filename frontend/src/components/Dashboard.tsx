
import React from 'react';
import './Dashboard.css';

const categories = [
  { icon: '🤖', label: 'Desarrollo de Software' },
  { icon: '🌐', label: 'Redes y Telecomunicaciones' },
  { icon: '🔒', label: 'Ciberseguridad' },
  { icon: '☁️', label: 'Computación en la Nube' },
  { icon: '🤖', label: 'Inteligencia Artificial' },
  { icon: '☁️', label: 'Bases de Datos' },
];

const noticias = [
  {
    titulo: 'La IA revoluciona el desarrollo de software en 2025',
    enlace: 'https://www.eltiempo.com/tecnosfera',
  },
  {
    titulo: 'Nuevos avances en ciberseguridad para empresas',
    enlace: 'https://www.welivesecurity.com/es/',
  },
  {
    titulo: 'La computación en la nube impulsa la transformación digital',
    enlace: 'https://www.escudodigital.com/ciberseguridad',
  },
];

const Dashboard: React.FC = () => (
  <div className="dashboard-overlay">
    <div className="dashboard-title">Ingeniería en Sistemas</div>
    <div className="dashboard-subtitle">Áreas de especialización</div>
    <div className="dashboard-categories">
      {categories.map((cat, idx) => (
        <div key={idx} className="dashboard-category">
          <span className="dashboard-category-icon">{cat.icon}</span>
          <span>{cat.label}</span>
        </div>
      ))}
    </div>
    <div style={{marginTop: '40px', textAlign: 'left'}}>
      <h3 style={{color: '#fff', marginBottom: '16px'}}>Noticias actuales</h3>
      <ul style={{listStyle: 'none', padding: 0}}>
        {noticias.map((noticia, idx) => (
          <li key={idx} style={{marginBottom: '12px'}}>
            <a href={noticia.enlace} target="_blank" rel="noopener noreferrer" style={{color: '#00bfff', fontWeight: 'bold', textDecoration: 'none'}}>
              {noticia.titulo}
            </a>
          </li>
        ))}
      </ul>
    </div>
    <div className="dashboard-social">
      <a href="#" aria-label="Instagram"><i className="fab fa-instagram">&#x1F47D;</i></a>
      <a href="#" aria-label="Facebook"><i className="fab fa-facebook">&#x1F426;</i></a>
      <a href="#" aria-label="Twitter"><i className="fab fa-twitter">&#x1F426;</i></a>
    </div>
  </div>
);

export default Dashboard;
