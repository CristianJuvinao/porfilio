import SectionHeader from '../common/SectionHeader';
import { INFO } from '../../data/info';

export default function About({ active }) {
  return (
        <section className={`section${active ? ' active' : ''}`} id="about">
      <div className="section-wrap">
        <SectionHeader label="Perfil" title="Sobre mí" />

        <div className="about-grid">
          <div>
            <div className="about-card">
              <div className="avatar-area">
                <div className="avatar-frame">
                  <div className="avatar-circle">
                    {INFO.initials}
                    <div className="avatar-ring" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="about-name">{INFO.name}</div>
              <span className="about-title-text">// {INFO.location}</span>

              <div>
                {[
                  ['Rol',           INFO.role],
                  ['Especialidad',  INFO.specialty],
                  ['Experiencia',   INFO.experience],
                  ['Disponibilidad', INFO.availability],
                  ['Idiomas',       INFO.languages],
                ].map(([key, val]) => (
                  <div className="info-row" key={key}>
                    <span className="info-key">{key}</span>
                    <span
                      className={`info-val${key === 'Disponibilidad' ? ' available' : ''}`}
                    >
                      {key === 'Disponibilidad' ? `● ${val}` : val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            {INFO.aboutParagraphs.map((text, i) => (
              <p className="about-paragraph" key={i}>
                {text}
              </p>
            ))}

            <div className="timeline">
              {INFO.timeline.map((item) => (
                <div className="timeline-item" key={item.year}>
                  <div className="tl-year">{item.year}</div>
                  <div className="tl-role">{item.role}</div>
                  <div className="tl-company">{item.company}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
