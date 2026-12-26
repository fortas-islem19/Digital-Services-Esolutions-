import { LogoMark } from './Logo.jsx';
import { COMPANY, DEPOSIT_PERCENT, VALIDITY_DAYS, VAT_RATE } from '../config.js';
import { SERVICES } from '../data/services.js';
import { dateLabel, money, monthsLabel, num } from '../lib/format.js';
import { amountInWords } from '../lib/words.js';

export default function Paper({ t, lang, state, lines, sum }) {
  const d = t.doc;
  const ht = VAT_RATE > 0 ? ' HT' : '';
  const { client } = state;
  const date = new Date(state.createdAt);
  const until = new Date(date);
  until.setDate(until.getDate() + VALIDITY_DAYS);
  const groups = SERVICES.map((s) => ({ s, rows: lines.filter((l) => l.serviceId === s.id) })).filter((g) => g.rows.length);
  const budget = lines.some((l) => l.serviceId === 'ads') ? state.picks.ads.budget : 0;
  const terms = d.termsList({ days: VALIDITY_DAYS, deposit: DEPOSIT_PERCENT })
    .filter((_, i) => (i === 1 ? sum.once > 0 : i === 2 ? sum.monthly > 0 : i === 3 ? lines.some((l) => l.serviceId === 'ads') : true));
  if (lines.some((l) => l.serviceId === 'closing' && l.kind === 'formula')) terms.push(d.commission);
  const ids = (src) => Object.keys(d.ids).filter((k) => src[k]).map((k) => `${d.ids[k]} : ${src[k]}`);
  const contact = [COMPANY.address, COMPANY.phone && `${d.tel} ${COMPANY.phone}`, COMPANY.email, COMPANY.website, ...ids(COMPANY)].filter(Boolean);

  return (
    <article className="paper" aria-label={d.title}>
      <header>
        <div className="paper-brand"><LogoMark /><strong>{COMPANY.name}</strong></div>
        <h2>{d.title}</h2>
      </header>
      <div className="paper-meta">
        <div>
          {contact.map((c) => <p key={c}><bdi>{c}</bdi></p>)}
          <dl>
            <div><dt>{d.ref}</dt><dd><bdi>{state.reference}</bdi></dd></div>
            <div><dt>{d.date}</dt><dd><bdi>{dateLabel(date)}</bdi></dd></div>
            <div><dt>{d.valid}</dt><dd><bdi>{dateLabel(until)}</bdi></dd></div>
          </dl>
        </div>
        <div className="paper-client">
          <small>{d.client}</small>
          <strong className={client.company ? '' : 'ghost'}>{client.company || d.placeholder}</strong>
          {[client.contact, client.wilaya, client.phone, client.email, ...ids({ rc: client.rc, nif: client.nif })].filter(Boolean).map((c, i) => <p key={i}><bdi>{c}</bdi></p>)}
        </div>
      </div>

      <table>
        <thead><tr><th scope="col">{d.item}</th><th scope="col">{d.unit}{ht}</th><th scope="col">{d.qty}</th><th scope="col">{d.time}</th><th scope="col">{d.amount}{ht}</th></tr></thead>
        {!groups.length && <tbody><tr><td colSpan="5" className="ghost">{d.empty}</td></tr></tbody>}
        {groups.map(({ s, rows }) => (
          <tbody key={s.id}>
            <tr className="group"><th scope="rowgroup" colSpan="5">{s.name[lang]}</th></tr>
            {rows.map((l) => (
              <tr key={l.key}>
                <td>
                  {l.per === 'term' ? `${s.name[lang]}${lang === 'ar' ? '،' : ','} ${l.name[lang]}` : l.name[lang]}
                  {l.per === 'term' && s.termNote && <small>{s.termNote[lang]}</small>}
                  {l.item.points && <small>{l.item.points[lang].map((p, i) => <span key={p}>{i > 0 && ' · '}<bdi>{p}</bdi></span>)}</small>}
                  {l.item.from && <small>{d.fromNote}</small>}
                  <small className="narrow"><bdi>{money(l.unit, lang)}</bdi>{l.qty > 1 && <> × {num(l.qty)}</>}{l.per === 'month' && <> × {monthsLabel(l.months, lang)}</>}{l.per === 'term' && <> · {d.flat}</>}</small>
                </td>
                <td><bdi>{money(l.unit, lang)}</bdi>{l.per === 'term' && <small>{d.flat}</small>}</td>
                <td>{num(l.qty)}</td>
                <td>{l.months ? monthsLabel(l.months, lang) : '–'}</td>
                <td><bdi>{money(l.amount, lang)}</bdi></td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      <div className="paper-foot">
        {lines.length > 0 && (
          <>
            <dl className="paper-totals">
              {VAT_RATE > 0 && <div><dt>{t.ht}</dt><dd><bdi>{money(sum.ht, lang)}</bdi></dd></div>}
              {VAT_RATE > 0 && <div><dt>{t.vat} {VAT_RATE * 100} %</dt><dd><bdi>{money(sum.vat, lang)}</bdi></dd></div>}
              <div className="ttc"><dt>{VAT_RATE ? t.ttc : t.net}</dt><dd><bdi>{money(sum.ttc, lang)}</bdi></dd></div>
            </dl>
            <p className="in-words">{d.words} <strong>{amountInWords(sum.ttc, lang)}</strong>.</p>
          </>
        )}
        {budget > 0 && <p>{d.budget} : <strong><bdi>{money(budget, lang)}</bdi> {t.perMonth}</strong></p>}
        {client.note && <p>{d.need} : {client.note}</p>}
        <div className="paper-end">
        <h3>{d.terms}</h3>
        <ul>{terms.map((x) => <li key={x}>{x}</li>)}</ul>
        <div className="signs"><p>{d.signClient}</p><p>{COMPANY.name}<br />{d.signCompany}</p></div>
        </div>
      </div>
    </article>
  );
}
