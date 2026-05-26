import { Link } from 'react-router-dom';
import './Bitacora.css';

function Bitacora() {
  return (
    <div id="bitacora">
      <h1>&gt; Bitácora del Proyecto_</h1>
      <p>Registro del proceso de desarrollo y decisiones de diseño</p>

      <div className="bitacora-entry">
        <h2>Semana 1: Planificación y Diseño</h2>
        <ul>
          <li>
            <strong>Definición del concepto:</strong> Decidimos usar un tema
            "Terminal/Retro-Computing" para darle identidad al proyecto.
          </li>
          <li>
            <strong>Estructura del sitio:</strong>
            <ul>
              <li>Portada grupal con presentación del equipo</li>
              <li>Perfiles individuales para cada integrante</li>
              <li>Bitácora del proceso</li>
            </ul>
          </li>
          <li>
            <strong>Paleta de colores:</strong> Verde terminal (#00ff41) sobre
            fondo oscuro (#0a0a0a)
          </li>
        </ul>
      </div>

      <div className="bitacora-entry">
        <h2>Semana 2: Desarrollo HTML y CSS</h2>
        <ul>
          <li>
            <strong>Maquetación:</strong> Implementación de Flexbox y Grid para
            layouts responsivos
          </li>
          <li>
            <strong>Mobile First:</strong> Diseño adaptable desde 400px
          </li>
          <li>
            <strong>Componentes:</strong>
            <ul>
              <li>Header con navegación responsive</li>
              <li>Hero section con animaciones</li>
              <li>Tarjetas de equipo con efectos hover</li>
              <li>Footer con enlaces sociales</li>
            </ul>
          </li>
        </ul>
      </div>

      <div className="bitacora-entry">
        <h2>Semana 3: JavaScript e Interactividad</h2>
        <ul>
          <li>
            <strong>Funcionalidades implementadas:</strong>
            <ul>
              <li>Menú hamburguesa para móviles</li>
              <li>Simulador de diagnóstico terminal</li>
              <li>Galería dinámica de películas</li>
              <li>Carrusel de discos</li>
              <li>Consola interactiva</li>
              <li>Copyright dinámico</li>
            </ul>
          </li>
        </ul>
      </div>

      <div className="bitacora-entry">
        <h2>Semana 4: Migración a React</h2>
        <ul>
          <li>
            <strong>Configuración:</strong> Vite + React 19 + React Router
          </li>
          <li>
            <strong>Componentes creados:</strong>
            <ul>
              <li>Header con navegación y menú móvil</li>
              <li>Footer con año dinámico</li>
              <li>HeroSection con diagnóstico interactivo</li>
              <li>TeamList con tarjetas de integrantes</li>
              <li>Perfiles individuales con funcionalidades específicas</li>
            </ul>
          </li>
          <li>
            <strong>Mejoras:</strong> Gestión de estado con hooks, rutas SPA,
            código modular y reutilizable
          </li>
        </ul>
      </div>

      <div className="back-navigation">
        <Link to="/" className="nav-button">_VOLVER_AL_INICIO</Link>
      </div>
    </div>
  );
}

export default Bitacora;
