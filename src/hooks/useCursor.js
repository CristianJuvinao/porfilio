import { useRef, useEffect } from 'react';

export function useCursor() {
  const curRef  = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let mx = 0, my = 0;
    let rx = 0, ry = 0;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (curRef.current) {
        curRef.current.style.left = `${mx}px`;
        curRef.current.style.top  = `${my}px`;
      }
    };

    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top  = `${ry}px`;
      }
      raf = requestAnimationFrame(animRing);
    };

    document.addEventListener('mousemove', onMove);
    animRing();

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  /**
   * Aplica/quita la clase hover en ambos elementos del cursor.
   * Llama esto en onMouseEnter / onMouseLeave de elementos interactivos.
   */
  
  const setCursorHover = (active) => {
    curRef.current?.classList.toggle('hover', active);
    ringRef.current?.classList.toggle('hover', active);
  };

  return { curRef, ringRef, setCursorHover };
}
