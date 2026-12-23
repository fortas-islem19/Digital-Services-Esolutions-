import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import GridField from './components/GridField.jsx';
import RocketLayer from './components/RocketLayer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ServiceBlock from './components/ServiceBlock.jsx';
import Summary from './components/Summary.jsx';
import Finalize from './components/Finalize.jsx';
import Ticker from './components/Ticker.jsx';
import { COMPANY, VAT_RATE } from './config.js';
import { SERVICES } from './data/services.js';
import { T } from './i18n.js';
import { useQuote } from './useQuote.js';

export default function App() {
  const { state, dispatch, lines, sum } = useQuote();
  const { lang, months } = state;
  const t = T[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t]);

  const shared = { t, lang, state, dispatch, lines, sum, months };
  return (
    <MotionConfig reducedMotion="user">
      <Header {...shared} />
      <main>
        <div className="sheet no-print">
          <GridField line="rgba(0,73,175,.11)" trail="#2f7be0" fill="#0049af" />
          <Hero {...shared} picks={state.picks} />
          <div className="builder" id="services">
            <div>
              {SERVICES.map((s) => <ServiceBlock key={s.id} service={s} pick={state.picks[s.id]} {...shared} />)}
            </div>
            <Summary {...shared} />
          </div>
          <a className="bar" href="#devis" data-rocket-target>
            <span>{VAT_RATE ? t.ttc : t.net}<Ticker value={sum.ttc} lang={lang} /></span>
            <b>{t.finish}</b>
          </a>
        </div>
        <Finalize {...shared} />
      </main>
      <footer className="no-print">{COMPANY.name}. {t.footer}</footer>
      <RocketLayer />
    </MotionConfig>
  );
}
