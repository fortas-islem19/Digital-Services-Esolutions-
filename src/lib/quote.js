/** Calcul du devis. Tous les montants sont des entiers en dinars. */

export const emptyPick = () => ({ formula: null, options: {}, budget: 0 });

export const isActive = (pick) =>
  !!pick && (!!pick.formula || Object.values(pick.options).some((q) => q > 0));

export const isAvailable = (option, pick) =>
  !option.needs || option.needs.includes(pick?.formula);

/** Retire les options qui ne vont plus avec la formule choisie. */
export function cleanPick(service, pick) {
  const options = {};
  for (const o of service.options) {
    const q = pick.options[o.id] || 0;
    if (q > 0 && isAvailable(o, pick)) options[o.id] = q;
  }
  return { ...pick, options };
}

/** Une ligne par prestation choisie, dans l'ordre du catalogue. */
export function buildLines(services, picks, months) {
  const lines = [];
  for (const service of services) {
    const pick = picks[service.id];
    if (!pick) continue;
    const push = (item, qty, kind) => {
      const duration = item.per === 'month' ? months : 1;
      lines.push({
        key: `${service.id}.${kind}.${item.id}`,
        serviceId: service.id,
        kind,
        item,
        name: item.name,
        unit: item.price,
        qty,
        per: item.per,
        months: item.per === 'month' ? months : item.term || null,
        amount: item.price * qty * duration,
      });
    };
    const formula = service.formulas.find((f) => f.id === pick.formula);
    if (formula) push(formula, 1, 'formula');
    for (const o of service.options) {
      const qty = pick.options[o.id] || 0;
      if (qty > 0 && isAvailable(o, pick)) push(o, qty, 'option');
    }
  }
  return lines;
}

export function totals(lines, vatRate) {
  let once = 0;
  let term = 0; // forfaits à durée fixe
  let monthly = 0; // pour un mois
  let ht = 0;
  for (const l of lines) {
    ht += l.amount;
    if (l.per === 'month') monthly += l.unit * l.qty;
    else if (l.per === 'term') term += l.amount;
    else once += l.amount;
  }
  const vat = Math.round(ht * vatRate);
  return { once, term, monthly, ht, vat, ttc: ht + vat };
}

const pad = (n, size = 2) => String(n).padStart(size, '0');

export function newReference(now = new Date(), random = Math.random()) {
  return `ES-${pad(now.getFullYear() % 100)}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(Math.floor(random * 1000), 3)}`;
}
