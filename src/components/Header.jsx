import { LogoMark } from './Logo.jsx';
import Ticker from './Ticker.jsx';
import { COMPANY, VAT_RATE } from '../config.js';
import { SERVICES } from '../data/services.js';

export default function Header({ t, lang, dispatch, sum }) {
  return (
    <header className="top no-print">
      <a className="brand" href="#accueil"><LogoMark /><span>{COMPANY.name}</span></a>
      <nav aria-label={t.nav}>
        {SERVICES.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name[lang]}</a>)}
      </nav>
      <button type="button" className="lang" lang={lang === 'fr' ? 'ar' : 'fr'} aria-label={t.otherLabel}
        onClick={() => dispatch({ type: 'lang', value: lang === 'fr' ? 'ar' : 'fr' })}>{t.other}</button>
      <a className="btn small top-total" href="#devis">
        {sum.ht > 0 ? <Ticker value={VAT_RATE ? sum.ttc : sum.ht} lang={lang} /> : t.seeQuote}
      </a>
    </header>
  );
}
