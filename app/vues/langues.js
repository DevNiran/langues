// Choix de la langue : une carte par langue, chacune avec sa propre progression.
(function () {
  const { el } = App.outils;
  const A = () => App.ambiance;

  function resume(id) {
    const p = App.stockage.progressionDe(App.etat, id);
    const lecons = Object.values(p.lecons).filter((l) => l && l.terminee).length;
    const mots = new Set(Object.values(p.cartes).filter((k) => k.reps >= 1).map((k) => k.id.split("|")[0])).size;
    const serie = App.motivation.serie(p.historique, App.motivation.objectif(App.etat), App.outils.aujourdhui());
    return { lecons, mots, serie };
  }

  App.changerLangue = function (id) {
    if (id === App.etat.langue) { App.naviguer("#/"); return; }
    App.stockage.changerLangue(App.etat, id);
    App.enregistrer();
    // Rechargement complet : chaque langue charge son propre parcours, ses leçons et ses voix.
    location.hash = "#/";
    location.reload();
  };

  App.vues.langues = {
    afficher(c) {
      c.append(el("div", { class: "salut" },
        el("h1", {}, "Vos langues"),
        el("p", {}, "Chaque langue a sa propre progression, ses révisions et sa série. Changez quand vous voulez : rien ne se perd.")));
      const grille = el("div", { class: "grille-langues" });
      for (const l of Cours.obtenirLangues()) {
        const active = l.id === App.etat.langue;
        const r = resume(l.id);
        const etatTxt = l.bientot ? "Bientôt"
          : r.lecons ? r.lecons + (r.lecons > 1 ? " leçons" : " leçon") + " · " + r.mots + " mots"
          : "Pas encore commencée";
        const carte = el(l.bientot ? "div" : "button", {
          type: l.bientot ? null : "button",
          class: "carte-langue u-" + l.couleur + (active ? " active" : "") + (l.bientot ? " bientot" : ""),
          onclick: l.bientot ? null : () => App.changerLangue(l.id),
          "aria-current": active ? "true" : null,
        },
          el("span", { class: "pastille-langue" }, l.code),
          el("span", { class: "noms" }, el("strong", {}, l.nom), el("span", { class: "natif", lang: l.codeVoix }, l.natif)),
          el("span", { class: "etat-langue" },
            active ? el("span", { class: "en-cours" }, "En cours") : null,
            el("span", {}, etatTxt),
            !l.bientot && r.serie ? el("span", { class: "serie-langue" }, A().icone("flamme"), String(r.serie)) : null));
        grille.append(carte);
      }
      c.append(grille);
    },
  };
})();
