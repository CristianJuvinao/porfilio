import SectionHeader from '../common/SectionHeader';
import ProjectCard from '../common/ProjectCard';
import { PROJECTS } from '../../data/projects';

export default function Projects({ active }) {
  const count = String(PROJECTS.length).padStart(2, '0');

  return (
    <section className={`section${active ? ' active' : ''}`} id="projects">
      <div className="section-wrap">
        <SectionHeader
          label="Portafolio"
          title="Proyectos"
          count={`${count} trabajos`}
        />
        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}