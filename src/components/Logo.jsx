import { useEffect, useId, useRef } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { LOGO_PATH } from './logoPath.js';

const Gradient = ({ id }) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="347" y1="634" x2="519" y2="444">
    <stop offset="0" stopColor="#519bfe" />
    <stop offset="1" stopColor="#0049af" />
  </linearGradient>
);

export function LogoMark({ mono = false }) {
  const id = useId();
  return (
    <svg className="logo-mark" viewBox="180 160 600 640" aria-hidden="true">
      <defs><Gradient id={id} /></defs>
      <path d={LOGO_PATH} fill={mono ? 'currentColor' : `url(#${id})`} />
    </svg>
  );
}

// Axe du S, de la queue jusqu'au culot de la fusée.
const SPINE = 'M176 624C262 716 338 759 425 759C532 759 588 715 588 650C588 574 520 546 420 518C312 488 256 458 256 384C256 308 322 276 420 276L496 275C536 275 562 281 589 270';
const DOCK = { x: 589, y: 270, angle: -23.5 };
const ROCKET_CLIP = 'M490 150H790V400H555V330L606 307L584 309L546 237L538 233L490 226Z';
const SHINE = [260, 220, 180, 140, 100, 60];
const BODY_CLIP = 'M0 0H490V236H600V312H490V960H0ZM490 312H960V960H490Z';

/** La fusée parcourt le S et le dessine derrière elle, puis se pose à sa place dans le logo. */
export function LogoFlight({ label }) {
  const id = useId();
  const spine = useRef(null);
  const mask = useRef(null);
  const rocket = useRef(null);
  const shine = useRef(null);
  const run = useRef(null);
  const reduced = useReducedMotion();

  const place = (p) => {
    const path = spine.current;
    const total = path.getTotalLength();
    const at = total * p;
    const a = path.getPointAtLength(Math.max(0, at - 6));
    const b = path.getPointAtLength(Math.min(total, at + 6));
    const c = path.getPointAtLength(at);
    const heading = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    // Les derniers pour cent alignent exactement la fusée sur le logo d'origine.
    const settle = Math.max(0, (p - 0.94) / 0.06);
    const turn = (heading - DOCK.angle) * (1 - settle);
    rocket.current.setAttribute('transform', `translate(${c.x} ${c.y}) rotate(${turn}) translate(${-DOCK.x} ${-DOCK.y})`);
    mask.current.style.strokeDasharray = `${at} ${total}`;
  };

  const launch = () => {
    run.current?.stop();
    if (reduced) return place(1);
    run.current = animate(0, 1, { duration: 2.6, ease: [0.55, 0.05, 0.2, 1], onUpdate: place });
  };

  useEffect(() => {
    launch();
    const glide = reduced ? null : animate(0, 1, {
      duration: 2.4, delay: 3.4, repeat: Infinity, repeatDelay: 3.2, ease: 'easeInOut',
      onUpdate: (p) => {
        const total = spine.current?.getTotalLength() || 0;
        // Bandes superposées et centrées : le reflet a des bords doux.
        [...(shine.current?.children || [])].forEach((el, i) => {
          el.setAttribute('stroke-dashoffset', String(SHINE[0] - p * (total + SHINE[0]) - (SHINE[0] - SHINE[i]) / 2));
        });
      },
    });
    return () => { run.current?.stop(); glide?.stop(); };
  }, [reduced]);

  return (
    <button type="button" className="logo-flight" onClick={launch} aria-label={label}>
      <svg viewBox="150 130 660 690" aria-hidden="true">
        <defs>
          <Gradient id={`${id}g`} />
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="0" y="0" width="960" height="960">
            <path ref={mask} d={SPINE} fill="none" stroke="#fff" strokeWidth="150" strokeDasharray="0 9999" />
          </mask>
          <clipPath id={`${id}b`}><path d={BODY_CLIP} /></clipPath>
          <clipPath id={`${id}r`}><path d={ROCKET_CLIP} /></clipPath>
          <clipPath id={`${id}l`}><path d={LOGO_PATH} /></clipPath>
        </defs>
        <path ref={spine} d={SPINE} fill="none" stroke="none" />
        <g mask={`url(#${id}m)`}>
          <g clipPath={`url(#${id}b)`}>
            <path d={LOGO_PATH} fill={`url(#${id}g)`} />
          </g>
          <g clipPath={`url(#${id}l)`}>
            <g ref={shine} fill="none" stroke="#fff" strokeOpacity=".05" strokeWidth="150">
              {SHINE.map((w) => <path key={w} d={SPINE} strokeDasharray={`${w} 9999`} strokeDashoffset={w} />)}
            </g>
          </g>
        </g>
        <g ref={rocket}>
          <g clipPath={`url(#${id}r)`}>
            <path d={LOGO_PATH} fill="#0049af" />
          </g>
        </g>
      </svg>
    </button>
  );
}

/** La fusée seule, pour les vols entre une prestation et le devis. */
export const RocketGlyph = () => {
  const id = useId();
  return (
    <svg viewBox="495 160 285 220" aria-hidden="true">
      <clipPath id={id}><path d={ROCKET_CLIP} /></clipPath>
      <path d={LOGO_PATH} clipPath={`url(#${id})`} fill="currentColor" />
    </svg>
  );
};
