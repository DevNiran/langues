// État persistant : chargement, sauvegarde, export et import.
(function () {
  const CLE = "langues.etat.v1";
  const VERSION = 2;
  // Chaque langue a sa propre progression (leçons, cartes, historique/série), rangée dans
  // etat.langues[id]. En mémoire, celle de la langue active est aussi « à plat » dans l'état
  // (etat.lecons, etat.cartes…), pour que le reste de l'application n'ait pas à s'en soucier.
  const PAR_LANGUE = ["lecons", "cartes", "fiches", "historique", "objectifCelebre"];

  function progressionVierge() { return { lecons: {}, cartes: {}, fiches: {}, historique: [] }; }

  function etatVierge() {
    return {
      version: VERSION,
      langue: "anglais",
      lecons: {},
      cartes: {},
      fiches: {}, // fiches déjà vues : { idLecon: date }
      historique: [],
      langues: {},
      reglages: { nouvellesParJour: 20, revisionsParJour: 200, objectifJour: 20, son: true, theme: "auto" },
    };
  }

  function completer(brut) {
    const base = etatVierge();
    brut = Object.assign({}, brut);
    if (brut.version === 1) { // ancienne sauvegarde : une seule progression → celle de sa langue
      const p = {};
      for (const k of PAR_LANGUE) if (k in brut) p[k] = brut[k];
      brut.langues = { [brut.langue || "anglais"]: p };
    }
    if (!brut.langues || typeof brut.langues !== "object" || Array.isArray(brut.langues)) brut.langues = {};
    const active = brut.langue || base.langue;
    for (const k of PAR_LANGUE) delete brut[k];
    Object.assign(brut, progressionVierge(), brut.langues[active] || {});
    const e = Object.assign(base, brut);
    e.reglages = Object.assign(etatVierge().reglages, brut.reglages || {});
    for (const k of ["lecons", "cartes", "fiches"]) if (!e[k] || typeof e[k] !== "object" || Array.isArray(e[k])) e[k] = {};
    if (!Array.isArray(e.historique)) e.historique = [];
    e.version = VERSION;
    return e;
  }

  function estValide(obj) {
    return obj && typeof obj === "object" && !Array.isArray(obj) && (obj.version === 1 || obj.version === VERSION);
  }

  // Range la progression « à plat » de la langue active dans etat.langues.
  function ranger(etat) {
    const p = {};
    for (const k of PAR_LANGUE) if (etat[k] !== undefined) p[k] = etat[k];
    etat.langues[etat.langue] = p;
  }

  // Forme enregistrée : réglages communs + une progression par langue.
  function pourSauvegarde(etat) {
    ranger(etat);
    const copie = Object.assign({}, etat);
    for (const k of PAR_LANGUE) delete copie[k];
    return copie;
  }

  // Change la langue active : la progression de l'ancienne est rangée, celle de la nouvelle sortie.
  function changerLangue(etat, id) {
    ranger(etat);
    etat.langue = id;
    for (const k of PAR_LANGUE) delete etat[k];
    Object.assign(etat, progressionVierge(), etat.langues[id] || {});
    return etat;
  }

  // Résumé d'une langue sans la rendre active (écran de choix des langues).
  function progressionDe(etat, id) {
    if (id === etat.langue) return { lecons: etat.lecons, cartes: etat.cartes, historique: etat.historique };
    return Object.assign(progressionVierge(), etat.langues[id] || {});
  }

  function charger(support) {
    support = support || window.localStorage;
    let texte;
    try { texte = support.getItem(CLE); }
    catch (e) { return { etat: etatVierge(), avertissement: "Impossible d'accéder à la sauvegarde du navigateur : votre progression ne sera pas enregistrée." }; }
    if (texte == null) return { etat: etatVierge() };
    try {
      const obj = JSON.parse(texte);
      if (!estValide(obj)) throw new Error("format");
      return { etat: completer(obj) };
    } catch (e) {
      try { support.setItem(CLE + ".illisible", texte); } catch (e2) { /* rien à faire */ }
      return { etat: etatVierge(), avertissement: "La sauvegarde de votre progression était illisible : l'application repart de zéro. Si vous avez un export, importez-le depuis Progrès." };
    }
  }

  function sauver(etat, support) {
    support = support || window.localStorage;
    try { support.setItem(CLE, JSON.stringify(pourSauvegarde(etat))); return true; }
    catch (e) { return false; }
  }

  function exporter(etat) { return JSON.stringify(pourSauvegarde(etat), null, 2); }

  function importer(texte) {
    let obj;
    try { obj = JSON.parse(texte); } catch (e) { return { ok: false, erreur: "Ce fichier n'est pas une sauvegarde valide (JSON illisible)." }; }
    if (!estValide(obj)) return { ok: false, erreur: "Ce fichier n'est pas une sauvegarde de cette application (version inconnue)." };
    return { ok: true, etat: completer(obj) };
  }

  App.stockage = { CLE, VERSION, etatVierge, charger, sauver, exporter, importer, changerLangue, progressionDe };
})();
