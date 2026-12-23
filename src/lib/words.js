/** Montants en toutes lettres, pour la mention « Arrêté le présent devis à la somme de… ». */

const FR = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const FR_TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];

function frBelow100(n, final) {
  if (n < 20) return FR[n];
  const t = Math.floor(n / 10);
  const base = t === 7 || t === 9 ? n - (t - 1) * 10 : n % 10;
  if (n === 80) return final ? 'quatre-vingts' : 'quatre-vingt';
  if (base === 0) return FR_TENS[t];
  const link = (base === 1 || base === 11) && t < 8 ? ' et ' : '-';
  return FR_TENS[t] + link + FR[base];
}

function frBelow1000(n, final) {
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (!h) return frBelow100(r, final);
  const cent = h === 1 ? 'cent' : `${FR[h]} cent${!r && final ? 's' : ''}`;
  return r ? `${cent} ${frBelow100(r, final)}` : cent;
}

export function wordsFr(n) {
  if (n === 0) return 'zéro dinar algérien';
  const parts = [];
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  if (millions) parts.push(`${frBelow1000(millions, true)} million${millions > 1 ? 's' : ''}`);
  if (thousands) parts.push(thousands === 1 ? 'mille' : `${frBelow1000(thousands, false)} mille`);
  if (rest) parts.push(frBelow1000(rest, true));
  const de = millions && !thousands && !rest ? ' de' : '';
  return `${parts.join(' ')}${de} dinar${n > 1 ? 's' : ''} algérien${n > 1 ? 's' : ''}`;
}

const AR = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
const AR_TENS = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
const AR_HUNDREDS = ['', 'مئة', 'مئتان', 'ثلاثمئة', 'أربعمئة', 'خمسمئة', 'ستمئة', 'سبعمئة', 'ثمانمئة', 'تسعمئة'];

function arBelow1000(n) {
  const parts = [];
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (h) parts.push(AR_HUNDREDS[h]);
  if (r && r < 20) parts.push(AR[r]);
  else if (r) {
    if (r % 10) parts.push(AR[r % 10]);
    parts.push(AR_TENS[Math.floor(r / 10)]);
  }
  return parts.join(' و');
}

function arScale(n, one, two, few, many, hundred) {
  if (n === 1) return one;
  if (n === 2) return two;
  const r = n % 100;
  // Le nom compté suit la dernière partie du nombre.
  const noun = r >= 3 && r <= 10 ? few : r >= 11 ? many : hundred;
  // « مئتا ألف » : le duel perd son noun devant le nom compté.
  const words = r === 0 ? arBelow1000(n).replace(/مئتان$/, 'مئتا') : arBelow1000(n);
  return `${words} ${noun}`;
}

export function wordsAr(n) {
  if (n === 0) return 'صفر دينار جزائري';
  const parts = [];
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  if (millions) parts.push(arScale(millions, 'مليون', 'مليونان', 'ملايين', 'مليونًا', 'مليون'));
  if (thousands) parts.push(arScale(thousands, 'ألف', 'ألفان', 'آلاف', 'ألفًا', 'ألف'));
  if (rest) parts.push(arBelow1000(rest));
  const r = n % 100;
  const noun = r >= 3 && r <= 10 ? 'دنانير جزائرية' : r >= 11 ? 'دينارًا جزائريًا' : 'دينار جزائري';
  let words = parts.join(' و');
  // Annexion : devant « دينار », le tanwin et le noun du duel tombent.
  if (r === 0) words = words.replace(/(ألف|مليون)ًا$/, '$1').replace(/(ألف|مليون|مئت)ان$/, '$1ا');
  return `${words} ${noun}`;
}

export const amountInWords = (n, lang) => (lang === 'ar' ? wordsAr(n) : wordsFr(n));
