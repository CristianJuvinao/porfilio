/**
 * SkillBar
 * @param {string}  name   — nombre de la tecnología
 * @param {number}  pct    — porcentaje 0-100
 * @param {string}  [color] — clase de color: '' | 'purple' | 'orange'
 */
export default function SkillBar({ name, pct, color = '' }) {
  return (
    <div className="skill-row">
      <span className="skill-name">{name}</span>
      <div className="skill-bar-wrap">
        <div
          className={`skill-bar ${color}`}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={name}
        />
      </div>
    </div>
  );
}
