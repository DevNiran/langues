// « Mes fiches » : toutes les fiches déjà vues, à relire quand on veut.
// #/fiches = la liste ; #/fiches/<idLecon> = une leçon ; #/fiches/regle-<cle> = une règle de grammaire.
(function () {
  const { el } = App.outils;
  const A = () => App.ambiance;
  let recherche = "", langueRecherche = null;
  const norm = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function lien(id, titre, sous) {
    return el("a", { href: "#/fiches/" + encodeURIComponent(id) },
      el("span", {}, el("strong", {}, titre), sous ? el("small", {}, sous) : null), A().icone("droite"));
  }

  function une(c, id) {
    const F = App.fiches;
    const cle = id.startsWith("regle-") ? id.slice(6) : null;
    const lecon = cle ? null : F.vues().some((l) => l.id === id) && Cours.obtenirLecon(App.langue().id, id);
    const contenu = cle ? F.rendreRegle(cle) : lecon ? F.rendre(lecon) : null;
    c.append(el("a", { class: "bouton retour-fiches", href: "#/fiches" }, "Toutes mes fiches"));
    if (!contenu) { c.append(el("section", { class: "carte" }, el("p", {}, "Cette fiche n'est pas encore débloquée : elle le sera quand vous l'aurez vue dans sa leçon."))); return; }
    c.append(el("section", { class: "carte" },
      lecon ? el("p", { class: "compteur-fiche" }, lecon.titre) : null, contenu,
      lecon ? el("div", { class: "actions" }, el("a", { class: "bouton principal", href: "#/lecon/" + id }, "Refaire la leçon")) : null));
  }

  App.vues.fiches = {
    afficher(c, { id }) {
      c.className = App.couleurLecon();
      if (id) return une(c, id);
      const F = App.fiches, idx = F.index(), langue = App.langue();
      if (langueRecherche !== langue.id) { recherche = ""; langueRecherche = langue.id; }
      const vues = F.vues();
      const lecons = vues.map((l) => Cours.obtenirLecon(langue.id, l.id));
      c.append(el("h1", {}, "Mes fiches"));
      if (!lecons.length) {
        c.append(el("section", { class: "carte" }, el("p", {}, "Aucune fiche pour l'instant. Chaque leçon en montre une juste avant les exercices : elle sera gardée ici pour la relire."),
          el("div", { class: "actions" }, el("a", { class: "bouton principal", href: "#/" }, "Choisir une leçon"))));
        return;
      }

      const texteMots = (l) => l.vocabulaire.map((v) => [v.en, v.rom || App.rom(v.en), v.fr].join(" ")).join(" ");
      const entrees = [];
      const regles = new Set(vues.map((l) => idx.themeDe[l.id]).filter(Boolean));
      for (const cle of F.TOUTES) {
        const r = regles.has(cle) && F.regle(cle);
        if (r) entrees.push({ groupe: "Grammaire", id: "regle-" + cle, titre: r.titre, cherche: norm(r.titre + " " + r.texte) });
      }
      for (const l of lecons.filter((x) => x.grammaire))
        entrees.push({ groupe: "Leçons du parcours", id: l.id, titre: l.titre, sous: idx.uniteDe[l.id].niveau + " · " + idx.uniteDe[l.id].titre, cherche: norm(l.titre + " " + l.grammaire + " " + texteMots(l)) });
      for (const l of lecons.filter((x) => !x.grammaire))
        entrees.push({ groupe: "Vocabulaire", id: l.id, titre: l.titre, sous: l.vocabulaire.slice(0, 4).map((v) => v.fr.replace(/\s*\([^)]*\)/g, "").split(" / ")[0]).join(", ") + "…", cherche: norm(l.titre + " " + texteMots(l)) });

      const liste = el("div", {});
      const champ = el("input", { class: "saisie", type: "search", value: recherche, placeholder: "Chercher un mot ou une règle", "aria-label": "Chercher dans mes fiches",
        autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", enterkeyhint: "search" });
      function montrer() {
        recherche = champ.value;
        const q = norm(recherche.trim());
        const res = entrees.filter((e) => !q || e.cherche.includes(q));
        liste.innerHTML = "";
        for (const g of ["Grammaire", "Leçons du parcours", "Vocabulaire"]) {
          const xs = res.filter((e) => e.groupe === g);
          if (xs.length) liste.append(el("h2", { class: "titre-section" }, g), el("div", { class: "liste-fiches" }, xs.map((e) => lien(e.id, e.titre, e.sous))));
        }
        if (!res.length) liste.append(el("p", { class: "dico-vide" }, "Aucune fiche ne contient « " + recherche.trim() + " »."));
      }
      champ.addEventListener("input", montrer);
      champ.addEventListener("keydown", (e) => { if (e.key === "Enter") champ.blur(); });
      c.append(el("div", { class: "dico-outils" }, champ), liste);
      montrer();
    },
  };
})();
