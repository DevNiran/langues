// Objectif du jour et série de jours. 1 point par carte révisée, 10 par leçon terminée.
(function () {
  const POINTS_LECON = 10;
  const NIVEAUX = [
    { valeur: 10, nom: "Détendu" },
    { valeur: 20, nom: "Régulier" },
    { valeur: 40, nom: "Intensif" },
  ];

  function points(jour) {
    return jour ? (jour.revues || 0) + POINTS_LECON * (jour.lecons || 0) : 0;
  }

  function jourPrecedent(date) {
    const [a, m, j] = date.split("-").map(Number);
    const d = new Date(a, m - 1, j - 1);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function serie(historique, objectif, aujourdhui) {
    const parDate = {};
    for (const h of historique || []) parDate[h.date] = points(h);
    let d = aujourdhui;
    if ((parDate[d] || 0) < objectif) d = jourPrecedent(d);
    let n = 0;
    while ((parDate[d] || 0) >= objectif) { n++; d = jourPrecedent(d); }
    return n;
  }

  function pointsAujourdhui(etat) {
    const auj = App.outils.aujourdhui();
    return points((etat.historique || []).find((h) => h.date === auj));
  }

  function objectif(etat) { return (etat.reglages && etat.reglages.objectifJour) || 20; }

  App.motivation = { POINTS_LECON, NIVEAUX, points, jourPrecedent, serie, pointsAujourdhui, objectif };
})();
