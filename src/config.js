/**
 * Réglages de l'entreprise : le seul fichier à modifier avec src/data/services.js.
 * Un champ laissé vide n'apparaît ni sur le site ni sur le devis.
 */
export const COMPANY = {
  name: 'Esolutions',
  address: '',
  phone: '',
  email: '', // reçoit les devis envoyés par e-mail
  whatsapp: '', // format international sans « + », ex. 213550000000
  website: '',
  rc: '', // registre du commerce
  nif: '',
  nis: '',
  ai: '', // article d'imposition
};

// Les prix du catalogue sont nets, sans TVA. Pour en ajouter une, mettre son taux (0.19 pour 19 %) :
// la ligne TVA et les mentions HT / TTC apparaissent alors partout.
export const VAT_RATE = 0;

export const VALIDITY_DAYS = 30;
export const DEPOSIT_PERCENT = 50;

// Durées d'engagement proposées pour les services mensuels.
export const DURATIONS = [1, 3, 6, 12];
export const DEFAULT_DURATION = 3;
