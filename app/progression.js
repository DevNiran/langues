// Statut des leçons et cartes de révision issues d'une leçon.
(function () {
  function ordreGlobal(parcours) {
    const res = [];
    for (const niv of (parcours && parcours.niveaux) || [])
      for (const u of niv.unites || [])
        for (const l of u.lecons || []) res.push(l);
    return res;
  }

  function estAVenir(l, leconExiste) {
    return !l.fichier || (leconExiste ? !leconExiste(l.id) : false);
  }

  function statutLecon(parcours, etat, leconId, leconExiste) {
    const ordre = ordreGlobal(parcours);
    const i = ordre.findIndex((l) => l.id === leconId);
    if (i < 0) return "a-venir";
    const l = ordre[i];
    if (estAVenir(l, leconExiste)) return "a-venir";
    if (etat.lecons[leconId] && etat.lecons[leconId].terminee) return "terminee";
    if (l.libre || parcours.toutOuvert) return "disponible";
    // La leçon précédente qui existe doit être terminée (une leçon prévue mais pas écrite, ou libre, est sautée).
    let j = i - 1;
    while (j >= 0 && (estAVenir(ordre[j], leconExiste) || ordre[j].libre)) j--;
    if (j < 0) return "disponible";
    const prec = ordre[j];
    return etat.lecons[prec.id] && etat.lecons[prec.id].terminee ? "disponible" : "verrouillee";
  }

  // Leçon précédente qui existe (celle qu'il faut terminer pour débloquer).
  function leconPrecedente(parcours, leconId, leconExiste) {
    const ordre = ordreGlobal(parcours);
    let j = ordre.findIndex((l) => l.id === leconId) - 1;
    while (j >= 0 && (estAVenir(ordre[j], leconExiste) || ordre[j].libre)) j--;
    return j >= 0 ? ordre[j] : null;
  }

  // Prochaine leçon du chemin principal ; une fois celui-ci fini, la première leçon libre pas encore faite.
  // Avec « apres » (une leçon libre), la leçon libre qui la suit.
  function leconSuivante(parcours, etat, leconExiste, apres) {
    const ordre = ordreGlobal(parcours);
    const libreAFaire = (l) => l.libre && !estAVenir(l, leconExiste) && !(etat.lecons[l.id] && etat.lecons[l.id].terminee);
    const depuis = apres ? ordre.findIndex((l) => l.id === apres) : -1;
    if (depuis >= 0 && ordre[depuis].libre) {
      const l = ordre.slice(depuis + 1).find(libreAFaire) || ordre.find(libreAFaire);
      return l ? l.id : null;
    }
    // Parcours tout ouvert : on enchaîne d'abord sur ce qui suit la leçon choisie, même si on a sauté les précédentes.
    if (depuis >= 0 && parcours.toutOuvert) {
      const l = ordre.slice(depuis + 1).find((x) => !x.libre && statutLecon(parcours, etat, x.id, leconExiste) === "disponible");
      if (l) return l.id;
    }
    for (const l of ordre) {
      if (l.libre) continue;
      const s = statutLecon(parcours, etat, l.id, leconExiste);
      if (s === "disponible") return l.id;
      if (s === "verrouillee") return null;
    }
    const l = ordre.find(libreAFaire);
    return l ? l.id : null;
  }

  function cartesDeLecon(lecon) {
    const res = [];
    for (const v of lecon.vocabulaire || []) {
      res.push({ id: v.id + "|fr-en", sens: "fr-en" });
      res.push({ id: v.id + "|en-fr", sens: "en-fr" });
    }
    return res;
  }

  App.progression = { ordreGlobal, statutLecon, leconPrecedente, leconSuivante, cartesDeLecon };
})();
