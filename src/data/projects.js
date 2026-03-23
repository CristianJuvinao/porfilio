/**
 * projects.js
 * Edita este archivo para agregar, quitar o modificar tus proyectos.
 * Cada proyecto con `featured: true` ocupa doble columna en la grid.
 */

export const PROJECTS = [
  {
    id: 1,
    featured: true,
    type: '⭐ featured · Web App',
    title: 'Weather Forecast App',
    desc: 'Aplicación web del clima que muestra condiciones actuales y pronóstico por ciudad usando datos en tiempo real desde una API pública. Interfaz clara, responsive y fácil de usar.',
    tags: [
      { label: 'React', cls: 'accent' },
      { label: 'JavaScript', cls: 'accent' },
      { label: 'REST API', cls: 'purple' },
      { label: 'CSS', cls: 'purple' },
      { label: 'Responsive', cls: 'orange' },
    ],
    bg: 'linear-gradient(135deg, #0b132b 0%, #1c2541 60%, #3a86ff 100%)',
    link: 'https://github.com/CristianJuvinao/clima',
  },
  {
    id: 2,
    featured: false,
    type: 'Frontend · React',
    title: 'GifExpertApp',
    desc: 'Aplicación web creada con React que permite buscar y visualizar GIFs por categorías. Consume una API externa para mostrar resultados dinámicos y permite agregar y eliminar categorías de forma interactiva.',
    tags: [
      { label: 'React', cls: 'accent' },
      { label: 'JavaScript', cls: 'yellow' },
      { label: 'API', cls: 'purple' },
      { label: 'CSS', cls: '' },
    ],
    bg: 'linear-gradient(135deg, #1f2933, #111827)',
    link: 'https://github.com/CristianJuvinao/GifExpertApp',
  },
  {
    id: 3,
    featured: true,
    type: 'Web App · Inventarios',
    title: 'MafeInventarios',
    desc: 'Aplicación web de inventarios desarrollada con Vite + React. Incluye autenticación con Firebase, subida de archivos, gestión de productos, lógica modular y una interfaz moderna y responsive.',
    tags: [
      { label: 'React', cls: 'accent' },
      { label: 'Vite', cls: 'orange' },
      { label: 'Firebase', cls: 'purple' },
      { label: 'Auth', cls: '' },
      { label: 'File Upload', cls: '' },
    ],
    bg: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    link: 'https://github.com/CristianJuvinao/MafeInventario',
  }]