# 404 Solutions - React Migration

## 🚀 Proyecto Migrado a React

Este proyecto es la migración completa del sitio web estático de 404 Solutions a una aplicación React moderna.

### ✨ Características

- **React 19** - Última versión de React
- **Vite** - Build tool ultrarrápido
- **React Router** - Navegación SPA
- **Componentes Modulares** - Código reutilizable y mantenible
- **Responsive Design** - Mobile First
- **Tema Terminal** - Diseño retro-computing

### 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview

# Ejecutar linter (verificar código)
npm run lint
```

### 🏗️ Estructura del Proyecto

```
404_Solutions_TP1_FrontEnd/
├── backup-html-original/   # Código HTML/CSS/JS original (respaldo)
├── public/                 # Archivos estáticos
│   ├── img/               # Imágenes del proyecto
│   └── logo404solution.ico
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   └── TeamList.jsx
│   ├── pages/              # Páginas de la aplicación
│   │   ├── Home.jsx
│   │   ├── Bitacora.jsx
│   │   └── profiles/       # Perfiles individuales
│   │       ├── MarianaProfile.jsx
│   │       ├── MarioProfile.jsx
│   │       ├── MikeProfile.jsx
│   │       ├── RaquelProfile.jsx
│   │       └── ValeriaProfile.jsx
│   ├── styles/             # Estilos globales
│   │   └── global.css
│   ├── App.jsx             # Componente principal con rutas
│   └── main.jsx            # Punto de entrada
├── .gitignore              # Archivos ignorados por Git
├── eslint.config.js        # Configuración de ESLint (linter)
├── index.html              # HTML base
├── package.json            # Dependencias y scripts
├── vite.config.js          # Configuración de Vite
└── README.md               # Este archivo
```

### 🎯 Funcionalidades Migradas

✅ Navegación responsive con menú hamburguesa  
✅ Hero section con simulador de diagnóstico  
✅ Tarjetas de equipo interactivas  
✅ Perfiles individuales con información detallada  
✅ Galería dinámica de películas (Mariana)  
✅ Sección de discos favoritos  
✅ Bitácora del proyecto  
✅ Footer con año dinámico  
✅ Animaciones y efectos visuales  

### 🛠️ Tecnologías

- **React** 19.2.5 - Framework de UI
- **React Router DOM** 7.1.3 - Navegación SPA
- **Vite** 8.0.10 - Build tool y dev server
- **ESLint** 10.2.1 - Linter para calidad de código
- **CSS3** - Variables CSS, Flexbox, Grid
- **Font Awesome** 6.5.1 - Iconos
- **DevIcons** - Iconos de tecnologías

### 🔧 Herramientas de Desarrollo

#### ESLint
El proyecto incluye **ESLint** configurado para mantener la calidad del código:
- Detecta errores y problemas potenciales
- Aplica buenas prácticas de React
- Verifica el uso correcto de Hooks
- Asegura código consistente

```bash
# Ejecutar el linter
npm run lint
```

El archivo `eslint.config.js` contiene las reglas configuradas para:
- ✅ Reglas recomendadas de JavaScript
- ✅ Reglas de React Hooks
- ✅ Reglas de React Refresh (HMR)
- ✅ Configuración para navegadores

### 👥 Equipo 404 Solutions

- Mariana Aiello - Software Dev & Data Science
- Mario González - Full Stack Developer
- Miguel Ángel Flores - Full Stack Developer
- Raquel Rodríguez - Frontend Developer
- Valeria Thomas - DevOps Engineer

### 📄 Licencia

MIT License - IFTS N°29 - Desarrollo Web FrontEnd

---

**Proyecto Académico** - Tecnicatura en Desarrollo de Software
