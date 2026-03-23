import { useRef } from "react";
import SectionHeader from "../common/SectionHeader";
import { INFO } from "../../data/info";

const CONTACT_LINKS = [
  { icon: "✉", label: "Email", key: "email", href: (v) => `mailto:${v}` },
  { icon: "⌥", label: "GitHub", key: "github", href: (v) => `https://${v}` },
  {
    icon: "◈",
    label: "LinkedIn",
    key: "linkedin",
    href: (v) => `https://${v}`,
  },
];

export default function Contact({ active }) {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const body = encodeURIComponent(messageRef.current.value);
    const subject = encodeURIComponent(
      `Contacto desde portfolio — ${nameRef.current.value}`,
    );

    window.location.href = `mailto:${INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className={`section${active ? " active" : ""}`} id="contact">
      {" "}
      <div className="section-wrap">
        <SectionHeader label="Conectemos" title="Contacto" />

        <div className="contact-layout">
          <div>
            <div className="contact-big-text">
              ¿Tienes un
              <br />
              <span className="accent-word">proyecto</span>
              <br />
              en mente?
            </div>

            <p className="contact-sub">
              Estoy disponible para proyectos freelance, roles full-time y
              colaboraciones interesantes. Cuéntame qué estás construyendo.
            </p>

            <div className="contact-links">
              {CONTACT_LINKS.map(({ icon, label, key, href }) => (
                <a
                  key={key}
                  className="contact-link-row"
                  href={href(INFO[key])}
                  target={key !== "email" ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  <div className="link-icon">{icon}</div>
                  <div>
                    <div className="link-label">{label}</div>
                    <div className="link-value">{INFO[key]}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* <div className="contact-form-side">
            <div className="form-section-label">
              <div className="section-label">Mensaje directo</div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  ref={nameRef}
                  className="form-input"
                  type="text"
                  placeholder="Tu nombre"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email
                </label>
                <input
                  id="contact-email"
                  ref={emailRef}
                  className="form-input"
                  type="email"
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  ref={messageRef}
                  className="form-input"
                  rows={4}
                  placeholder="Cuéntame sobre tu proyecto..."
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: "100%" }}
              >
                Enviar mensaje
              </button>
            </form>
          </div> */}
        </div>
      </div>
    </section>
  );
}
