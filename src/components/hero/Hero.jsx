import { INFO } from "../../data/info";

export default function Hero({ onNav, active }) {
  return (
    <section className={`section${active ? " active" : ""}`} id="hero">
      <div className="hero">
        {/* Tag */}
        <div className="hero-tag">{INFO.role}</div>

        {/* Name */}
        <h1 className="hero-name">
          <span className="highlight">FRONTEND</span>
          <span className="hero-name-line2">DEVELOPER</span>
        </h1>

        {/* Badges */}
        <div className="hero-role">
          <span className="role-badge green">▸ {INFO.availability}</span>
          <span className="role-badge purple">Web / Aplicaciones Web</span>
          <span className="role-badge orange">APIs</span>
          <span className="role-badge">UI/UX</span>
        </div>

        {/* Description */}
        <p className="hero-desc">{INFO.heroDesc}</p>

        {/* CTA */}
        <div className="hero-cta">
          <button className="btn-primary" onClick={() => onNav("projects")}>
            Ver Proyectos
          </button>
          <button className="btn-outline" onClick={() => onNav("contact")}>
            Trabajemos
          </button>
        </div>

        {/* Terminal decoration */}
        <div className="terminal-deco" aria-hidden="true">
          <div className="term-bar">
            <div className="term-dot" style={{ background: "#ff5f57" }} />
            <div className="term-dot" style={{ background: "#febc2e" }} />
            <div className="term-dot" style={{ background: "#28c840" }} />
            <span className="term-bar-title">portfolio.sh</span>
          </div>
          <div className="term-body">
            <div>
              <span className="term-prompt">$ </span>
              <span className="term-green">whoami</span>
            </div>
            <div className="term-purple">→ frontend_dev</div>
            <div>
              <span className="term-prompt">$ </span>
              <span className="term-green">ls projects/</span>
            </div>
            <div className="term-orange"> apis/ ui/ open_source/</div>
            <div>
              <span className="term-prompt">$ </span>
              <span className="term-green">git log --oneline</span>
            </div>
            <div style={{ color: "#4a5568" }}>a3f2c1 feat: launch v2.0</div>
            <div style={{ color: "#4a5568" }}>9e1b4d fix: optimize queries</div>
            <div>
              <span className="term-prompt">$ </span>
              <span className="term-cursor" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          {INFO.stats.map((s) => (
            <div key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator" aria-hidden="true">
          <div className="scroll-line" />
          <span>scroll</span>
        </div>
      </div>
    </section>
  );
}
