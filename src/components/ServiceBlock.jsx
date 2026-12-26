import { AnimatePresence, motion } from 'motion/react';
import Scene from './Scene.jsx';
import { launchFrom } from './RocketLayer.jsx';
import { isActive, isAvailable } from '../lib/quote.js';
import { money, num } from '../lib/format.js';

const Check = ({ on }) => (
  <span className={`check ${on ? 'on' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 20 20">
      <motion.path d="M4.5 10.5l3.8 3.8 7.4-8.4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"
        initial={false} animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }} transition={{ duration: 0.25 }} />
    </svg>
  </span>
);

/** Forfaits : équivalent mensuel et économie par rapport au prix d'un mois. */
function termPoints(f, monthPrice, t, lang) {
  if (f.term === 1) return [];
  return [t.perMonthEq(money(f.price / f.term, lang)), t.saving(money(monthPrice * f.term - f.price, lang))];
}

function Formula({ f, points, on, t, lang, onPick }) {
  return (
    <motion.button type="button" className={`formula ${on ? 'on' : ''}`} aria-pressed={on} onClick={onPick}
      whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 400, damping: 24 }}>
      <span className="formula-head"><strong>{f.name[lang]}</strong><Check on={on} /></span>
      <span className="price">
        {f.from && <small>{t.startingAt} </small>}
        <b><bdi>{money(f.price, lang)}</bdi></b>
        <small>{f.per === 'term' ? t.termPrice(f.term) : f.per === 'month' ? t.perMonth : t.once}</small>
      </span>
      {points.length > 0 && <span className="points">{points.map((p) => <span key={p}>{p}</span>)}</span>}
    </motion.button>
  );
}

function Option({ service, o, qty, enabled, t, lang, onSet }) {
  const id = `${service.id}-${o.id}`;
  const set = (value, el) => {
    if (value > qty && qty === 0) launchFrom(el);
    onSet(value);
  };
  const suffix = o.per === 'month' && o.type === 'toggle' ? ` ${t.perMonth}` : '';
  const text = (
    <span className="option-text">
      <span>{o.name[lang]}</span>
      <small>
        {o.from ? `${t.startingAt} ` : o.type === 'toggle' ? '+ ' : ''}<bdi>{money(o.price, lang)}</bdi>{suffix}
        {o.type === 'range' ? ` × ${num(qty)} ${o.unit[lang]}` : ''}
        {o.hint && (!enabled || !o.needs) ? <> · {o.hint[lang]}</> : null}
      </small>
    </span>
  );
  if (o.type === 'toggle') {
    return (
      <button type="button" role="switch" id={id} aria-checked={qty > 0} disabled={!enabled}
        className={`option ${qty ? 'on' : ''}`} onClick={(e) => set(qty ? 0 : 1, e.currentTarget.querySelector('.switch'))}>
        {text}<span className="switch" aria-hidden="true"><i /></span>
      </button>
    );
  }
  if (o.type === 'qty') {
    return (
      <div className={`option ${qty ? 'on' : ''}`} role="group" aria-label={o.name[lang]}>
        {text}
        <span className="stepper">
          <button type="button" aria-label={`${t.less} : ${o.name[lang]}`} disabled={!qty} onClick={(e) => set(qty - 1, e.currentTarget)}>−</button>
          <output aria-live="polite">{qty}</output>
          <button type="button" aria-label={`${t.more} : ${o.name[lang]}`} disabled={qty >= o.max} onClick={(e) => set(qty + 1, e.currentTarget)}>+</button>
        </span>
      </div>
    );
  }
  return (
    <label className={`option range ${qty ? 'on' : ''}`} htmlFor={id}>
      {text}
      <input id={id} type="range" min="0" max={o.max} step={o.step} value={qty} style={{ '--fill': `${(qty / o.max) * 100}%` }}
        aria-valuetext={`${num(qty)} ${o.unit[lang]}`} onChange={(e) => set(+e.target.value, e.currentTarget)} />
    </label>
  );
}

export default function ServiceBlock({ service: s, pick, t, lang, dispatch }) {
  const active = isActive(pick);
  const level = pick.formula ? Math.min(3, s.formulas.findIndex((f) => f.id === pick.formula) + 1) : active ? 1 : 0;
  return (
    <section className={`service ${active ? 'on' : ''}`} id={s.id} aria-labelledby={`${s.id}-title`}>
      <div className="service-head">
        <div>
          <h2 id={`${s.id}-title`}>{s.name[lang]}</h2>
          <p>{s.desc[lang]}</p>
          <AnimatePresence initial={false}>
            {active && (
              <motion.button type="button" className="link" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => dispatch({ type: 'clear', service: s.id })}>{t.clear}</motion.button>
            )}
          </AnimatePresence>
        </div>
        <Scene id={s.id} level={level} />
      </div>
      <div className={`formulas ${s.formulas.length === 4 ? 'four' : ''}`}>
        {s.formulas.map((f) => (
          <Formula key={f.id} f={f} points={f.per === 'term' ? termPoints(f, s.formulas[0].price, t, lang) : f.points[lang]} on={pick.formula === f.id} t={t} lang={lang}
            onPick={(e) => {
              if (pick.formula !== f.id) launchFrom(e.currentTarget.querySelector('.check'));
              dispatch({ type: 'formula', service: s.id, id: f.id });
            }} />
        ))}
      </div>
      {s.budget && (
        <label className="budget" htmlFor={`${s.id}-budget`}>
          <span><span>{t.budget}</span><b>{pick.budget ? <bdi>{money(pick.budget, lang)}</bdi> : t.noBudget}</b></span>
          <input id={`${s.id}-budget`} type="range" {...s.budget} value={pick.budget}
            style={{ '--fill': `${(pick.budget / s.budget.max) * 100}%` }}
            aria-valuetext={pick.budget ? money(pick.budget, lang) : t.noBudget}
            onChange={(e) => dispatch({ type: 'budget', service: s.id, value: +e.target.value })} />
          <small>{t.budgetNote}</small>
        </label>
      )}
      <h3>{t.options}</h3>
      <div className="options">
        {s.options.map((o) => (
          <Option key={o.id} service={s} o={o} qty={pick.options[o.id] || 0} enabled={isAvailable(o, pick)} t={t} lang={lang}
            onSet={(qty) => dispatch({ type: 'option', service: s.id, id: o.id, qty })} />
        ))}
      </div>
    </section>
  );
}
