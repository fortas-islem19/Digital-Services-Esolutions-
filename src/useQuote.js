import { useEffect, useMemo, useReducer } from 'react';
import { SERVICES } from './data/services.js';
import { DEFAULT_DURATION, DURATIONS, VAT_RATE } from './config.js';
import { buildLines, cleanPick, emptyPick, newReference, totals } from './lib/quote.js';

const KEY = 'esolutions-devis-v1';
const CLIENT = { company: '', contact: '', phone: '', email: '', wilaya: '', nif: '', rc: '', note: '' };

const fresh = () => ({
  picks: Object.fromEntries(SERVICES.map((s) => [s.id, emptyPick()])),
  months: DEFAULT_DURATION,
  client: CLIENT,
  reference: newReference(),
  createdAt: Date.now(),
});

const init = () => {
  const base = { ...fresh(), lang: (navigator.language || '').startsWith('ar') ? 'ar' : 'fr' };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved) return base;
    // On ne garde que ce qui existe encore au catalogue.
    const picks = {};
    for (const s of SERVICES) {
      const p = { ...emptyPick(), ...saved.picks?.[s.id] };
      if (!s.formulas.some((f) => f.id === p.formula)) p.formula = null;
      picks[s.id] = cleanPick(s, { ...p, options: p.options || {} });
    }
    // Un brouillon d'un autre jour reçoit une date et une référence neuves.
    const sameDay = new Date(saved.createdAt).toDateString() === new Date().toDateString();
    return {
      ...base,
      picks,
      lang: saved.lang === 'ar' || saved.lang === 'fr' ? saved.lang : base.lang,
      months: DURATIONS.includes(saved.months) ? saved.months : base.months,
      client: { ...CLIENT, ...saved.client },
      ...(sameDay && saved.reference ? { reference: saved.reference, createdAt: saved.createdAt } : {}),
    };
  } catch {
    return base;
  }
};

const reducer = (state, a) => {
  const setPick = (patch) => {
    const service = SERVICES.find((s) => s.id === a.service);
    const pick = cleanPick(service, { ...state.picks[a.service], ...patch });
    return { ...state, picks: { ...state.picks, [a.service]: pick } };
  };
  switch (a.type) {
    case 'formula': return setPick({ formula: state.picks[a.service].formula === a.id ? null : a.id });
    case 'option': return setPick({ options: { ...state.picks[a.service].options, [a.id]: a.qty } });
    case 'budget': return setPick({ budget: a.value });
    case 'clear': return { ...state, picks: { ...state.picks, [a.service]: emptyPick() } };
    case 'months': return { ...state, months: a.value };
    case 'client': return { ...state, client: { ...state.client, [a.field]: a.value } };
    case 'lang': return { ...state, lang: a.value };
    case 'reset': return { ...fresh(), lang: state.lang, client: state.client };
    default: return state;
  }
};

export function useQuote() {
  const [state, dispatch] = useReducer(reducer, null, init);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* navigation privée */ }
  }, [state]);
  const lines = useMemo(() => buildLines(SERVICES, state.picks, state.months), [state.picks, state.months]);
  const sum = useMemo(() => totals(lines, VAT_RATE), [lines]);
  return { state, dispatch, lines, sum };
}
