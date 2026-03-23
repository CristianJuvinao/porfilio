import { useState, useRef } from 'react';

import './assets/styles/variables.css';
import './assets/styles/base.css';
import './assets/styles/cursor.css';
import './assets/styles/layout.css';
import './assets/styles/hero.css';
import './assets/styles/projects.css';
import './assets/styles/skills.css';
import './assets/styles/about.css';
import './assets/styles/contact.css';

import { useStars }  from './hooks/useStars';
import { useCursor } from './hooks/useCursor';

import Sidebar  from './components/common/Sidebar';
import Hero     from './components/hero/Hero';
import Projects from './components/projects/Projects';
import Skills   from './components/skills/Skills';
import About    from './components/about/About';
import Contact  from './components/contact/Contact';

export default function App() {
  const [active, setActive] = useState('hero');
  const canvasRef = useRef(null);
  const { curRef, ringRef } = useCursor();

  useStars(canvasRef);

  const handleNav = (id) => {
    setActive(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <>
      <div ref={curRef}  className="cursor"      aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <canvas ref={canvasRef} className="stars"  aria-hidden="true" />

      <div className="layout">
        <Sidebar active={active} onNav={handleNav} />
        <main className="main">
          <Hero     onNav={handleNav} active={active === 'hero'}     />
          <Projects                   active={active === 'projects'} />
          <Skills                     active={active === 'skills'}   />
          <About                      active={active === 'about'}    />
          <Contact                    active={active === 'contact'}  />
        </main>
      </div>
    </>
  );
}