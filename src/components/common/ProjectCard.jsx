/**
 * ProjectCard
 * @param {{ id, featured, type, title, desc, tags, bg, link }} project
 */
export default function ProjectCard({ project }) {
  const { featured, type, title, desc, tags, bg, link } = project;

  return (
    <article className={`project-card${featured ? ' featured' : ''}`}>
      {/* Visual */}
      <div className="card-visual" style={{ background: bg }}>
        <div className="card-visual-inner">
          <span style={{ fontSize: 48, opacity: 0.25 }}>◈</span>
        </div>
        <span className="card-type-badge">{type}</span>
      </div>

      {/* Body */}
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>

        <div className="card-tags">
          {tags.map((t) => (
            <span key={t.label} className={`tag ${t.cls}`}>
              {t.label}
            </span>
          ))}
        </div>

        <div className="card-footer">
          <a
            className="card-link"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            Ver proyecto →
          </a>
          <div className="card-arrow">↗</div>
        </div>
      </div>
    </article>
  );
}
