// Répétition espacée (variante SM-2). Notes : 0 Raté, 1 Difficile, 2 Bien, 3 Facile.
(function () {
  const JOUR = 86400000;
  const MINUTE = 60000;

  function nouvelleCarte(id, sens, maintenant) {
    return { id, sens, ease: 2.5, intervalle: 0, reps: 0, echeance: maintenant, ajoutee: maintenant };
  }

  function planifier(carte, note, maintenant) {
    const c = Object.assign({}, carte);
    c.derniere = maintenant;
    if (note === 0) {
      c.reps = 0; c.intervalle = 0; c.ease = Math.max(1.3, c.ease - 0.2);
      c.echeance = maintenant + 10 * MINUTE;
      c.ratees = (c.ratees || 0) + 1;
      return c;
    }
    if (note === 1) {
      c.intervalle = Math.max(1, Math.round(c.intervalle * 1.2));
      c.ease = Math.max(1.3, c.ease - 0.15);
    } else {
      let iv;
      if (c.reps === 0) iv = 1;
      else if (c.reps === 1) iv = 3;
      else iv = Math.round(c.intervalle * c.ease);
      if (note === 3) { iv = Math.max(2, Math.round(iv * 1.3)); c.ease = c.ease + 0.15; }
      c.intervalle = iv;
    }
    c.reps += 1;
    c.echeance = maintenant + c.intervalle * JOUR;
    return c;
  }

  function estNouvelle(c) { return c.reps === 0 && !c.derniere; }

  function cartesDues(cartes, maintenant, limites) {
    const l = Object.assign({ nouvelles: 20, revisions: 200, nouvellesDejaVuesAujourdhui: 0 }, limites || {});
    const revues = cartes.filter((c) => !estNouvelle(c) && c.echeance <= maintenant)
      .sort((a, b) => a.echeance - b.echeance).slice(0, l.revisions);
    const quota = Math.max(0, l.nouvelles - l.nouvellesDejaVuesAujourdhui);
    const nouvelles = cartes.filter(estNouvelle)
      .sort((a, b) => (a.ajoutee || 0) - (b.ajoutee || 0)).slice(0, quota);
    return revues.concat(nouvelles);
  }

  App.srs = { JOUR, nouvelleCarte, planifier, cartesDues, estNouvelle };
})();
