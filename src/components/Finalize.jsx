import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import GridField from './GridField.jsx';
import Paper from './Paper.jsx';
import { COMPANY, VAT_RATE } from '../config.js';
import { money, monthsLabel, num } from '../lib/format.js';

const FIELDS = [
  ['company', { autoComplete: 'organization', required: true }],
  ['contact', { autoComplete: 'name' }],
  ['phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', dir: 'ltr', required: true, placeholder: '05 XX XX XX XX' }],
  ['email', { type: 'email', autoComplete: 'email', dir: 'ltr' }],
  ['wilaya', { autoComplete: 'address-level1' }],
  ['nif', { inputMode: 'numeric', dir: 'ltr' }],
  ['rc', { dir: 'ltr' }],
];

function summaryText({ t, lang, state, lines, sum }) {
  const c = state.client;
  return [
    `${t.message.hello} (${state.reference})`,
    '',
    ...['company', 'contact', 'phone', 'email', 'wilaya'].filter((k) => c[k]).map((k) => `${t.fields[k]} : ${c[k]}`),
    '',
    ...lines.map((l) => `- ${l.per === 'term' ? `${t.termTotal} ` : ''}${l.name[lang]}${l.qty > 1 ? ` × ${num(l.qty)}` : ''} : ${money(l.unit * l.qty, lang)}${l.per === 'month' ? ` ${t.perMonth}` : ''}`),
    '',
    ...(sum.monthly ? [`${t.duration} : ${monthsLabel(state.months, lang)}`] : []),
    ...(state.picks.ads.budget && lines.some((l) => l.serviceId === 'ads') ? [`${t.budget} : ${money(state.picks.ads.budget, lang)}`] : []),
    `${VAT_RATE ? t.ttc : t.net} : ${money(sum.ttc, lang)}`,
    ...(c.note ? ['', `${t.doc.need} : ${c.note}`] : []),
  ].join('\n');
}

export default function Finalize(props) {
  const { t, state, dispatch, lines } = props;
  const [missing, setMissing] = useState([]);
  const [notice, setNotice] = useState(null);
  const empty = !lines.length;

  const ready = () => {
    const m = FIELDS.filter(([k, a]) => a.required && !state.client[k].trim()).map(([k]) => k);
    setMissing(m);
    if (m.length) document.getElementById(`client-${m[0]}`)?.focus();
    return !m.length;
  };

  const print = () => {
    if (!ready()) return;
    if (window.self !== window.top) return setNotice(t.pdfBlocked);
    setNotice(t.pdfHint);
    const title = document.title;
    document.title = `Devis-${state.reference}`; // nom proposé pour le fichier PDF
    window.addEventListener('afterprint', () => { document.title = title; }, { once: true });
    window.print();
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText(props));
      setNotice(t.copied);
    } catch {
      setNotice(t.copyFailed);
    }
  };
  const guard = (e) => { if (!ready()) e.preventDefault(); };
  const text = encodeURIComponent(summaryText(props));

  return (
    <section className="final" id="devis">
      <GridField line="rgba(255,255,255,.13)" trail="#a9d0ff" fill="#ffffff" density={0.6} />
      <div className="final-in">
        <div className="final-form no-print">
          <h2>{t.finalTitle}</h2>
          <p>{t.finalLead}</p>
          <form onSubmit={(e) => { e.preventDefault(); print(); }} noValidate>
            {FIELDS.map(([k, { required, ...attrs }]) => {
              const bad = missing.includes(k) && !state.client[k].trim();
              return (
                <div key={k} className={`field ${k}`}>
                  <label htmlFor={`client-${k}`}>{t.fields[k]}</label>
                  <input id={`client-${k}`} type="text" {...attrs} value={state.client[k]} aria-required={required} aria-invalid={bad}
                    aria-describedby={bad ? `client-${k}-error` : undefined}
                    onChange={(e) => dispatch({ type: 'client', field: k, value: e.target.value })} />
                  {bad && <small id={`client-${k}-error`} role="alert">{t.required}</small>}
                </div>
              );
            })}
            <div className="field wide">
              <label htmlFor="client-note">{t.fields.note}</label>
              <textarea id="client-note" rows="2" value={state.client.note} onChange={(e) => dispatch({ type: 'client', field: 'note', value: e.target.value })} />
            </div>
            {empty ? (
              <div className="wide actions"><p>{t.needService}</p><a className="btn invert" href="#services">{t.backToServices}</a></div>
            ) : (
              <div className="wide actions">
                <button type="submit" className="btn invert">{t.pdf}</button>
                <a className="btn line" target="_blank" rel="noreferrer" onClick={guard} href={`https://wa.me/${COMPANY.whatsapp}?text=${text}`}>{t.whatsapp}</a>
                {COMPANY.email && <a className="btn line" onClick={guard} href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Devis ${state.reference}`)}&body=${text}`}>{t.mail}</a>}
                <button type="button" className="btn line" onClick={copy}>{t.copy}</button>
              </div>
            )}
            <AnimatePresence mode="wait">
              {notice && <motion.p key={notice} role="status" className="wide notice" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{notice}</motion.p>}
            </AnimatePresence>
          </form>
        </div>
        <Paper {...props} />
      </div>
    </section>
  );
}
