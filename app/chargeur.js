// Chargement des fichiers de leçons à la demande (fonctionne en file://).
(function () {
  const enCours = {};
  const invalides = {};

  const scripts = {};

  function chargerScript(src) {
    if (scripts[src]) return scripts[src];
    scripts[src] = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => resolve();
      s.onerror = () => { delete scripts[src]; reject(new Error("Fichier introuvable : " + src)); };
      document.head.appendChild(s);
    });
    return scripts[src];
  }

  function trouver(parcours, leconId) {
    return App.progression.ordreGlobal(parcours).find((l) => l.id === leconId);
  }

  function chargerLecon(langueId, leconId) {
    const cle = langueId + "/" + leconId;
    if (enCours[cle]) return enCours[cle];
    const parcours = Cours.obtenirParcours(langueId);
    const info = parcours && trouver(parcours, leconId);
    if (!info || !info.fichier) return Promise.reject(new Error("Leçon introuvable"));
    enCours[cle] = chargerScript(App.chargeur.base + "cours/" + langueId + "/" + info.fichier).then(() => {
      const def = Cours.obtenirLecon(langueId, leconId);
      if (!def) throw new Error("Le fichier " + info.fichier + " ne déclare pas la leçon " + leconId);
      const erreurs = App.validation.validerLecon(def);
      if (erreurs.length) { invalides[cle] = erreurs; throw new Error("Leçon invalide : " + erreurs.join(" ; ")); }
      return def;
    });
    enCours[cle].catch((e) => console.warn(e.message));
    return enCours[cle];
  }

  function chargerTout(langueId) {
    const parcours = Cours.obtenirParcours(langueId);
    const ids = App.progression.ordreGlobal(parcours).filter((l) => l.fichier).map((l) => l.id);
    return Promise.allSettled(ids.map((id) => chargerLecon(langueId, id)));
  }

  function leconExiste(langueId) {
    return (id) => !!Cours.obtenirLecon(langueId, id) && !invalides[langueId + "/" + id];
  }

  App.chargeur = { base: "", chargerScript, chargerLecon, chargerTout, leconExiste };
})();
