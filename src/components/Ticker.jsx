import { useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { money } from '../lib/format.js';

/** Montant qui défile jusqu'à sa nouvelle valeur. */
export default function Ticker({ value, lang }) {
  const el = useRef(null);
  const shown = useRef(value);
  const reduced = useReducedMotion();
  useEffect(() => {
    const write = (v) => { shown.current = v; if (el.current) el.current.textContent = money(v, lang); };
    if (reduced || shown.current === value) return write(value);
    const run = animate(shown.current, value, { duration: 0.7, delay: 0.15, ease: [0.2, 0.8, 0.2, 1], onUpdate: write });
    return () => run.stop();
  }, [value, lang, reduced]);
  return <bdi className="ticker" ref={el}>{money(shown.current, lang)}</bdi>;
}
