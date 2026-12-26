import { motion } from 'motion/react';
import { LogoFlight } from './Logo.jsx';
import { ripple } from './GridField.jsx';
import { SERVICES } from '../data/services.js';
import { money } from '../lib/format.js';
import { isActive } from '../lib/quote.js';

const rise = (i) => ({
  initial: { y: 26 }, animate: { y: 0 },
  transition: { type: 'spring', stiffness: 90, damping: 17, delay: 0.06 * i },
});

export default function Hero({ t, lang, picks }) {
  return (
    <section className="hero" id="accueil">
      <div className="hero-text">
        <motion.h1 key={lang} {...rise(0)}>{t.h1}</motion.h1>
        <motion.p className="lead" {...rise(1)}>{t.lead}</motion.p>
        <motion.div {...rise(2)}>
          <a className="btn" href="#services" onClick={(e) => ripple(e.clientX, e.clientY, 1.3)}>{t.start}</a>
        </motion.div>
      </div>
      <LogoFlight label={t.replay} />
      <ul className="dock">
        {SERVICES.map((s, i) => {
          const active = isActive(picks[s.id]);
          const low = s.formulas[0];
          return (
            <motion.li key={s.id} {...rise(3 + i)}>
              <a href={`#${s.id}`} className={active ? 'on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && ripple(e.clientX, e.clientY, 0.35)}>
                <strong>{s.name[lang]}</strong>
                <span>{active ? t.chosen : <>{t.from} <bdi>{money(low.price, lang)}</bdi> {low.per === 'month' || low.term === 1 ? t.perMonth : ''}</>}</span>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}
