/**
 * SectionHeader
 * @param {string} label  — etiqueta pequeña (ej: "Portafolio")
 * @param {string} title  — título grande (ej: "Proyectos")
 * @param {string} [count] — texto de conteo opcional (ej: "06 trabajos")
 */
export default function SectionHeader({ label, title, count }) {
  return (
    <div className="section-header">
      <div>
        <div className="section-label">{label}</div>
        <h2 className="section-title">{title}</h2>
      </div>
      {count && <div className="section-count">{count}</div>}
    </div>
  );
}
