// Two journal spreads with balanced double entries (invented figures; GST 5 %, QST 9.975 %). Amounts in cents.
const T = {
  fr: { title: 'JOURNAL GÉNÉRAL', page: 'Folio', cols: ['Date', 'Comptes', 'Débit', 'Crédit'], total: 'Totaux', months: ['janv.', 'févr.'],
    bank: 'Encaisse', capital: 'Capital-actions', equip: 'Matériel', gstR: 'TPS à recevoir', qstR: 'TVQ à recevoir', rent: 'Loyer', ar: 'Comptes clients', rev: 'Honoraires', gstP: 'TPS à payer', qstP: 'TVQ à payer', sup: 'Fournitures', ap: 'Fournisseurs', wages: 'Salaires', ded: 'Retenues à payer', dep: 'Amortissement', acc: 'Amort. cumulé', tel: 'Télécommunications', ins: 'Assurances', adv: 'Publicité', loan: 'Emprunt bancaire', int: 'Intérêts' },
  en: { title: 'GENERAL JOURNAL', page: 'Page', cols: ['Date', 'Accounts', 'Debit', 'Credit'], total: 'Totals', months: ['Jan.', 'Feb.'],
    bank: 'Cash', capital: 'Share capital', equip: 'Equipment', gstR: 'GST receivable', qstR: 'QST receivable', rent: 'Rent', ar: 'Accounts receivable', rev: 'Fee revenue', gstP: 'GST payable', qstP: 'QST payable', sup: 'Office supplies', ap: 'Accounts payable', wages: 'Salaries', ded: 'Deductions payable', dep: 'Depreciation', acc: 'Accum. depreciation', tel: 'Telecom', ins: 'Insurance', adv: 'Advertising', loan: 'Bank loan', int: 'Interest' },
};
const gst = (n) => Math.round(n * 0.05), qst = (n) => Math.round(n * 0.09975);
const buy = (d, a, n, from) => [d, [[a, n], ['gstR', gst(n)], ['qstR', qst(n)]], [[from, n + gst(n) + qst(n)]]];
const sell = (d, n) => [d, [['ar', n + gst(n) + qst(n)]], [['rev', n], ['gstP', gst(n)], ['qstP', qst(n)]]];
const owed = (n) => n + gst(n) + qst(n);
const PAGES = {
  L1: { m: 0, no: 1, e: [[3, [['bank', 2500000]], [['capital', 2500000]]], buy(5, 'equip', 400000, 'bank'), buy(9, 'rent', 180000, 'bank'), sell(12, 600000), buy(16, 'sup', 24000, 'ap')] },
  R1: { m: 0, no: 2, e: [[19, [['bank', owed(600000)]], [['ar', owed(600000)]]], [22, [['wages', 320000]], [['ded', 81240], ['bank', 238760]]], [25, [['ap', owed(24000)]], [['bank', owed(24000)]]], sell(28, 350000), buy(30, 'tel', 12000, 'bank'), [31, [['dep', 6667]], [['acc', 6667]]]] },
  L2: { m: 1, no: 3, e: [buy(2, 'rent', 180000, 'bank'), [4, [['bank', owed(350000)]], [['ar', owed(350000)]]], [6, [['bank', 1000000]], [['loan', 1000000]]], sell(10, 825000), buy(13, 'adv', 65000, 'ap'), [15, [['ded', 81240]], [['bank', 81240]]]] },
  R2: { m: 1, no: 4, e: [[17, [['bank', owed(825000)]], [['ar', owed(825000)]]], [20, [['wages', 320000]], [['ded', 81240], ['bank', 238760]]], sell(23, 410000), [24, [['ap', owed(65000)]], [['bank', owed(65000)]]], [27, [['ins', 14500]], [['bank', 14500]]], [28, [['int', 5417]], [['bank', 5417]]], [28, [['dep', 6667]], [['acc', 6667]]]] },
};
export function drawPage(id, lang, font) {
  const t = T[lang], P = PAGES[id], left = id[0] === 'L', SC = 2.5;
  const c = document.createElement('canvas'); c.width = 1024 * SC; c.height = 1400 * SC; const g = c.getContext('2d'); g.scale(SC, SC);
  let seed = 7 + P.no * 101; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647), j = (a) => (rnd() - 0.5) * 2 * a;
  g.fillStyle = '#f2ebdc'; g.fillRect(0, 0, 1024, 1400);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '90,80,60' : '255,250,240'},${rnd() * 0.07})`; g.fillRect(rnd() * 1024, rnd() * 1400, 1 + rnd() * 2, 1 + rnd()); }
  const x0 = left ? 40 : 96, X = { date: x0, acc: x0 + 128, deb: x0 + 496, cre: x0 + 696, end: x0 + 896 }, top = 176, H = 56, rows = 21;
  g.lineWidth = 1.6; g.strokeStyle = 'rgba(80,120,170,0.5)';
  for (let r = 0; r <= rows; r++) { g.beginPath(); g.moveTo(X.date - 14, top + r * H); g.lineTo(X.end, top + r * H); g.stroke(); }
  g.strokeStyle = 'rgba(190,70,70,0.7)'; g.lineWidth = 2;
  for (const x of [X.acc - 12, X.acc - 7, X.deb, X.cre, X.end]) { g.beginPath(); g.moveTo(x, top - 48); g.lineTo(x, top + rows * H); g.stroke(); }
  g.strokeStyle = 'rgba(50,80,130,0.9)'; g.lineWidth = 3; for (const y of [top - 48, top, top + 5]) { g.beginPath(); g.moveTo(X.date - 14, y); g.lineTo(X.end, y); g.stroke(); }
  g.fillStyle = '#33415f'; g.font = '600 36px "Print"'; g.textAlign = 'left'; g.letterSpacing = '5px'; g.fillText(t.title, X.date, 98); g.letterSpacing = '0px';
  g.font = '500 25px "Print"'; g.textAlign = 'right'; g.fillText(`${t.page} ${P.no}`, X.end - 6, 98);
  g.textAlign = 'left'; g.fillText(t.cols[0], X.date, top - 16); g.fillText(t.cols[1], X.acc + 4, top - 16); g.textAlign = 'right'; g.fillText(t.cols[2], X.cre - 12, top - 16); g.fillText(t.cols[3], X.end - 12, top - 16);
  const money = (n) => { const [a, b] = (n / 100).toFixed(2).split('.'); return a.replace(/\B(?=(\d{3})+$)/g, lang === 'fr' ? '\u2009\u2009' : ',') + (lang === 'fr' ? ',' : '.') + b; };
  const ink = (s, x, r, al, size = 44, col = '#16244f') => { g.save(); g.fillStyle = col; g.font = `${size}px "${font}"`; g.textAlign = al; g.translate(x + j(2.5), top + (r + 1) * H - 12 + j(2)); g.rotate(j(0.008)); g.fillText(s, 0, 0); g.restore(); };
  let r = 0, D = 0, C = 0;
  P.e.forEach(([d, dr, cr], k) => {
    const a = dr.reduce((s, x) => s + x[1], 0), b = cr.reduce((s, x) => s + x[1], 0); if (a !== b) throw new Error(`entry ${id}#${k} does not balance`); D += a; C += b;
    ink(k ? `${d}` : `${lang === 'fr' ? `${d} ${t.months[P.m]}` : `${t.months[P.m]} ${d}`}`, X.acc - 20, r, 'right', 38);
    for (const [n, v] of dr) { ink(t[n], X.acc + 6, r, 'left'); ink(money(v), X.cre - 12, r++, 'right'); }
    for (const [n, v] of cr) { ink(t[n], X.acc + 52, r, 'left'); ink(money(v), X.end - 12, r++, 'right'); }
  });
  if (D !== C || r > rows - 1) throw new Error(`${id}: ${D} ${C} rows ${r}`);
  r = rows - 1; ink(t.total, X.acc + 6, r, 'left', 44); ink(money(D), X.cre - 12, r, 'right', 42); ink(money(C), X.end - 12, r, 'right', 42);
  g.strokeStyle = '#16244f'; g.lineWidth = 2.6; const y = top + rows * H;
  for (const [a, b] of [[X.deb + 14, X.cre - 8], [X.cre + 14, X.end - 8]]) for (const q of [y - H + 3, y + 1, y + 8]) { g.beginPath(); g.moveTo(a, q + j(1)); g.lineTo(b, q + j(1)); g.stroke(); }
  const gr = g.createLinearGradient(left ? 1024 : 0, 0, left ? 904 : 120, 0); gr.addColorStop(0, 'rgba(60,55,45,0.24)'); gr.addColorStop(1, 'rgba(60,55,45,0)'); g.fillStyle = gr; g.fillRect(left ? 904 : 0, 0, 120, 1400);
  window.totals = { ...(window.totals || {}), [id]: [D, C, r] };
  return c;
}
