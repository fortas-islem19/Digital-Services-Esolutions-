import { AnimatePresence, motion } from 'motion/react';
import Ticker from './Ticker.jsx';
import { DURATIONS, VAT_RATE } from '../config.js';
import { SERVICES } from '../data/services.js';
import { money, monthsLabel, num } from '../lib/format.js';

const serviceName = (l, lang) => SERVICES.find((s) => s.id === l.serviceId).name[lang];

export function Durations({ months, lang, t, dispatch }) {
  return (
    <fieldset className="durations">
      <legend>{t.duration}</legend>
      <div>
        {DURATIONS.map((m) => (
          <label key={m} className={m === months ? 'on' : ''}>
            <input type="radio" name="months" id={`months-${m}`} checked={m === months} onChange={() => dispatch({ type: 'months', value: m })} />
            {m === months && <motion.i layoutId="duration" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
            <span>{monthsLabel(m, lang)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Summary({ t, lang, lines, sum, months, dispatch }) {
  return (
    <aside className="summary" aria-label={t.summary}>
      <div className="summary-head">
        <h2>{t.summary}</h2>
        {lines.length > 0 && <button type="button" className="link" onClick={() => dispatch({ type: 'reset' })}>{t.reset}</button>}
      </div>
      <div className="summary-lines">
        {!lines.length && <p className="hint">{t.emptySummary}</p>}
        <AnimatePresence initial={false}>
          {lines.map((l) => (
            <motion.div key={l.key} className="summary-line" layout
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
              <div>
                <span>
                  {l.per === 'term' ? serviceName(l, lang) : l.name[lang]}{l.qty > 1 && <> × {num(l.qty)}</>}
                  <small>{l.per === 'term' ? l.name[lang] : serviceName(l, lang)}</small>
                </span>
                <span className="amount"><bdi>{money(l.unit * l.qty, lang)}</bdi>{l.per === 'month' && <small>{t.perMonth}</small>}{l.item.from && <small>{t.startingAt}</small>}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {sum.monthly > 0 && <Durations months={months} lang={lang} t={t} dispatch={dispatch} />}
      <dl>
        {sum.once > 0 && <div><dt>{t.onceTotal}</dt><dd><bdi>{money(sum.once, lang)}</bdi></dd></div>}
        {sum.term > 0 && <div><dt>{t.termTotal}</dt><dd><bdi>{money(sum.term, lang)}</bdi></dd></div>}
        {sum.monthly > 0 && <div><dt>{t.monthlyTotal}{lang === 'ar' ? '،' : ','} {monthsLabel(months, lang)}</dt><dd><bdi>{money(sum.monthly * months, lang)}</bdi></dd></div>}
        {VAT_RATE > 0 && <div><dt>{t.vat} {VAT_RATE * 100} %</dt><dd><bdi>{money(sum.vat, lang)}</bdi></dd></div>}
      </dl>
      <p className="grand" data-rocket-target><span>{VAT_RATE ? t.ttc : t.net}</span><Ticker value={sum.ttc} lang={lang} /></p>
      <a className="btn invert" href="#devis">{t.finish}</a>
    </aside>
  );
}
