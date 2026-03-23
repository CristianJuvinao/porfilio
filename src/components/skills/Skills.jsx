import SectionHeader from '../common/SectionHeader';
import SkillBar from '../common/SkillBar';

const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    icon: '⚛',
    iconBg: 'rgba(0,245,196,.1)',
    title: 'Frontend',
    sub: 'Interfaces & UX',
    color: '',
    skills: [
      { name: 'React / Next.js',  pct: 92 },
      { name: 'TypeScript',       pct: 88 },
      { name: 'Tailwind CSS',     pct: 90 },
      { name: 'Figma',            pct: 80 },
      { name: 'Framer Motion',    pct: 75 },
    ],
  },
  {
    id: 'backend',
    icon: '⬡',
    iconBg: 'rgba(124,58,237,.1)',
    title: 'Backend',
    sub: 'APIs & Servicios',
    color: 'purple',
    skills: [
      { name: 'Node.js / Express', pct: 90 },
      { name: 'Python / FastAPI',  pct: 82 },
      { name: 'GraphQL',           pct: 78 },
      { name: 'REST APIs',         pct: 95 },
      { name: 'Go',                pct: 65 },
    ],
  },
  {
    id: 'databases',
    icon: '◫',
    iconBg: 'rgba(249,115,22,.1)',
    title: 'Bases de Datos',
    sub: 'Storage & Queries',
    color: 'orange',
    skills: [
      { name: 'PostgreSQL',      pct: 88 },
      { name: 'MongoDB',         pct: 85 },
      { name: 'Redis',           pct: 80 },
      { name: 'Prisma / Drizzle', pct: 82 },
      { name: 'Supabase',        pct: 78 },
    ],
  },
  {
    id: 'devops',
    icon: '◈',
    iconBg: 'rgba(30,35,64,.6)',
    title: 'DevOps & Cloud',
    sub: 'Deploy & Infra',
    color: '',
    skills: [
      { name: 'Docker',          pct: 85 },
      { name: 'AWS / GCP',       pct: 75 },
      { name: 'GitHub Actions',  pct: 88 },
      { name: 'Kubernetes',      pct: 65 },
      { name: 'Vercel / Railway', pct: 92 },
    ],
  },
];

export default function Skills({ active }) {
  return (
       <section className={`section${active ? ' active' : ''}`} id="skills">
      <div className="section-wrap">
        <SectionHeader label="Tecnologías" title="Stack" />

        <div className="skills-layout">
          {SKILL_CATEGORIES.map((cat) => (
            <div className="skill-category" key={cat.id}>
              <div className="skill-cat-header">
                <div
                  className="skill-cat-icon"
                  style={{ background: cat.iconBg }}
                >
                  {cat.icon}
                </div>
                <div>
                  <div className="skill-cat-title">{cat.title}</div>
                  <div className="skill-cat-sub">{cat.sub}</div>
                </div>
              </div>

              {cat.skills.map((s) => (
                <SkillBar
                  key={s.name}
                  name={s.name}
                  pct={s.pct}
                  color={cat.color}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
