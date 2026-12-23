// Chiffres latins et espace insécable, comme sur les documents commerciaux algériens.
export const num = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
export const money = (n, lang) => `${num(n)}\u00a0${lang === 'ar' ? 'دج' : 'DA'}`;

export const monthsLabel = (n, lang) => {
  if (lang === 'fr') return `${n} mois`;
  if (n === 1) return 'شهر واحد';
  if (n === 2) return 'شهران';
  return n <= 10 ? `${n} أشهر` : `${n} شهرًا`;
};

export const dateLabel = (d) =>
  `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
