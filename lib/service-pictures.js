/**
 * The picture shown with each service (files in public/media, named with search keywords). Each has a
 * still, NAME.jpg, and a short silent loop, NAME.mp4, whose first frame is that still. The tax forms and
 * the financial statement carry text or figures, so they come in both languages.
 */
const PICTURES = {
  'tax-prep': { fr: 'declaration-de-revenus-t1-t2-comptable-quebec', en: 'personal-corporate-tax-return-accountant-quebec' },
  reporting: { fr: 'preparation-etats-financiers-comptable-quebec', en: 'financial-statement-preparation-accountant-quebec' },
  'tax-planning': 'planification-fiscale-echeances-impot-quebec',
  controller: 'controleur-a-temps-partiel-pme-quebec',
  advisory: 'services-conseils-entreprise-pme-quebec',
  bookkeeping: 'tenue-de-livres-comptabilite-pme-quebec',
};

export function servicePicture(id, lang) {
  const name = PICTURES[id];
  return `/media/${name[lang] ?? name}`;
}
