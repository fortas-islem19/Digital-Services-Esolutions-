# Devis Esolutions

Site React où une entreprise compose son devis B2B : media buying, audiovisuel et contenu, closing et vente, création de sites web. Prix en dinars algériens, interface et document en français et en arabe.

## Lancer le projet

```bash
npm install
npm run dev
```

`npm run build` produit le site statique dans `dist/`, `npm test` vérifie les calculs et les montants en lettres.

## À compléter avant la mise en ligne

| Fichier | Contenu |
| --- | --- |
| `src/config.js` | Coordonnées, WhatsApp, e-mail, RC, NIF, NIS, AI, taux de TVA, validité, acompte |
| `src/data/services.js` | Services, formules, options et prix (nets, sans TVA) |
| `src/i18n.js` | Textes de l'interface et conditions du devis |

Tarifs fournis par Esolutions : forfaits media buying, packs et prestations audiovisuelles.
Closing et vente : à partir de 30 000 DA par mois (formule mi-temps).
Restent des estimations à remplacer : options media buying, autres formules et options closing, sites web.

- Sans numéro dans `whatsapp`, le bouton WhatsApp laisse le client choisir le destinataire.
- Le bouton e-mail apparaît quand `email` est rempli.
- Le PDF passe par l'impression du navigateur (« Enregistrer au format PDF »).
- La sélection est gardée dans le navigateur du client. Rien n'est envoyé à un serveur.
