import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RocketGlyph } from './Logo.jsx';
import { ripple } from './GridField.jsx';

const EVENT = 'esolutions:launch';

/** Envoie une fusée depuis un élément jusqu'au total visible du devis. */
export const launchFrom = (el) => {
  const r = el.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } }));
};

const visibleTarget = () =>
  [...document.querySelectorAll('[data-rocket-target]')]
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .find(({ r }) => r.width > 0 && r.bottom > 0 && r.top < window.innerHeight);

export default function RocketLayer() {
  const [flights, setFlights] = useState([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onLaunch = ({ detail: from }) => {
      ripple(from.x, from.y, 1);
      const target = visibleTarget();
      if (reduced || !target) return;
      const to = { x: target.r.left + target.r.width / 2, y: target.r.top + target.r.height / 2 };
      // Courbe de Bézier échantillonnée : la fusée garde le nez dans le sens du vol.
      const lift = Math.min(220, 90 + Math.abs(to.x - from.x) * 0.2);
      const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - lift };
      const steps = 24;
      const x = [], y = [], rotate = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps, u = 1 - t;
        x.push(u * u * from.x + 2 * u * t * mid.x + t * t * to.x);
        y.push(u * u * from.y + 2 * u * t * mid.y + t * t * to.y);
        const vx = 2 * u * (mid.x - from.x) + 2 * t * (to.x - mid.x);
        const vy = 2 * u * (mid.y - from.y) + 2 * t * (to.y - mid.y);
        let a = (Math.atan2(vy, vx) * 180) / Math.PI + 23.5;
        if (i) while (a - rotate[i - 1] > 180) a -= 360;
        if (i) while (a - rotate[i - 1] < -180) a += 360;
        rotate.push(a);
      }
      setFlights((f) => [...f.slice(-4), { id: Math.random(), x, y, rotate, to }]);
    };
    window.addEventListener(EVENT, onLaunch);
    return () => window.removeEventListener(EVENT, onLaunch);
  }, [reduced]);

  return (
    <div className="rocket-layer no-print" aria-hidden="true">
      {flights.map((f) => (
        <motion.div
          key={f.id}
          className="rocket"
          initial={{ x: f.x[0], y: f.y[0], rotate: f.rotate[0], scale: 0.4, opacity: 0 }}
          animate={{ x: f.x, y: f.y, rotate: f.rotate, scale: [0.4, 1.1, 1, 0.5], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.85, ease: [0.4, 0, 0.3, 1], opacity: { duration: 0.85, times: [0, 0.08, 0.88, 1] } }}
          onAnimationComplete={() => {
            ripple(f.to.x, f.to.y, 0.5);
            setFlights((all) => all.filter((x) => x.id !== f.id));
          }}
        >
          <RocketGlyph />
        </motion.div>
      ))}
    </div>
  );
}
