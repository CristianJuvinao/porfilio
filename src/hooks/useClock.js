import { useState, useEffect } from 'react';

/**
 * useClock
 * Retorna la hora actual formateada HH:MM (24h, locale es-CO).
 * Se actualiza cada segundo.
 */
export function useClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('es-CO', {
          hour:   '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
