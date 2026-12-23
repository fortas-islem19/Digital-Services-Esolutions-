import test from 'node:test';
import assert from 'node:assert/strict';
import { SERVICES } from '../data/services.js';
import { buildLines, cleanPick, emptyPick, newReference, totals } from './quote.js';
import { wordsAr, wordsFr } from './words.js';

const service = (id) => SERVICES.find((s) => s.id === id);

test('mensuel × durée, ponctuel une seule fois, TVA sur le total', () => {
  const picks = {
    ads: { formula: 'growth', options: { audit: 1 }, budget: 100000 },
    closing: { formula: null, options: { confirm: 200 }, budget: 0 },
  };
  const t = totals(buildLines(SERVICES, picks, 3), 0.19);
  assert.equal(t.once, 15000);
  assert.equal(t.monthly, 60000 + 200 * 150);
  assert.equal(t.ht, 15000 + 90000 * 3); // le budget pub n'entre pas dans le total
  assert.equal(t.vat, 54150);
  assert.equal(t.ttc, 339150);
});

test("une option incompatible disparaît avec la formule", () => {
  const web = service('web');
  const pick = { formula: 'landing', options: { cib: 1, seo: 1 }, budget: 0 };
  assert.deepEqual(cleanPick(web, pick).options, { seo: 1 });
  assert.equal(buildLines(SERVICES, { web: pick }, 1).length, 2);
});

test('devis vide', () => {
  assert.equal(totals(buildLines(SERVICES, { ads: emptyPick() }, 6), 0.19).ttc, 0);
});

test('catalogue : identifiants uniques, prix entiers, textes dans les deux langues', () => {
  for (const s of SERVICES) {
    const items = [...s.formulas, ...s.options];
    assert.equal(new Set(s.formulas.map((f) => f.id)).size, s.formulas.length);
    assert.equal(new Set(s.options.map((o) => o.id)).size, s.options.length);
    for (const i of items) {
      assert.ok(Number.isInteger(i.price) && i.price > 0, i.id);
      assert.ok(i.name.fr && i.name.ar, i.id);
      assert.ok(['month', 'once'].includes(i.per), i.id);
    }
    for (const f of s.formulas) assert.equal(f.points.fr.length, f.points.ar.length, f.id);
  }
});

test('référence', () => {
  assert.equal(newReference(new Date(2026, 0, 5), 0.042), 'ES-260105-042');
});

test('montants en lettres, français', () => {
  const cases = {
    1: 'un dinar algérien',
    71: 'soixante et onze dinars algériens',
    80: 'quatre-vingts dinars algériens',
    91: 'quatre-vingt-onze dinars algériens',
    200: 'deux cents dinars algériens',
    1000: 'mille dinars algériens',
    80000: 'quatre-vingt mille dinars algériens',
    200000: 'deux cent mille dinars algériens',
    339150: 'trois cent trente-neuf mille cent cinquante dinars algériens',
    1000000: 'un million de dinars algériens',
    2380021: 'deux millions trois cent quatre-vingt mille vingt et un dinars algériens',
  };
  for (const [n, w] of Object.entries(cases)) assert.equal(wordsFr(+n), w);
});

test('montants en lettres, arabe', () => {
  const cases = {
    200: 'مئتا دينار جزائري',
    2000: 'ألفا دينار جزائري',
    5000: 'خمسة آلاف دينار جزائري',
    35000: 'خمسة وثلاثون ألف دينار جزائري',
    100000: 'مئة ألف دينار جزائري',
    200000: 'مئتا ألف دينار جزائري',
    339150: 'ثلاثمئة وتسعة وثلاثون ألفًا ومئة وخمسون دينارًا جزائريًا',
    1190000: 'مليون ومئة وتسعون ألف دينار جزائري',
  };
  for (const [n, w] of Object.entries(cases)) assert.equal(wordsAr(+n), w);
});
