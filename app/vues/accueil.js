// Accueil : la prochaine étape (une seule, bien visible), les chiffres du jour, puis le parcours.
(function () {
  const { el } = App.outils;
  const A = () => App.ambiance;

  App.revisionsDuJour = function () {
    const etat = App.etat;
    const auj = App.outils.aujourdhui();
    const vocab = App.vocabulaire();
    const cartes = Object.values(etat.cartes).filter((c) => vocab[c.id.split("|")[0]]);
    const dejaVues = cartes.filter((c) => c.premiere && App.outils.aujourdhui(c.premiere) === auj).length;
    return App.srs.cartesDues(cartes, Date.now(), {
      nouvelles: etat.reglages.nouvellesParJour,
      revisions: etat.reglages.revisionsParJour,
      nouvellesDejaVuesAujourdhui: dejaVues,
    });
  };

  function salutation() {
    const h = new Date().getHours();
    return h < 5 ? "Bonne nuit" : h < 12 ? "Bonjour" : h < 18 ? "Bon après-midi" : "Bonsoir";
  }

  // Où se trouve une leçon : niveau, unité, rang dans l'unité.
  function situer(parcours, id) {
    for (const niv of parcours.niveaux) for (const u of niv.unites) {
      const i = u.lecons.findIndex((l) => l.id === id);
      if (i >= 0) return { niv, u, i };
    }
    return null;
  }

  function barre(valeur, max) {
    return el("div", { class: "jauge", role: "progressbar", "aria-valuenow": String(valeur), "aria-valuemax": String(max) },
      el("div", { style: "width:" + (max ? Math.round((valeur / max) * 100) : 0) + "%" }));
  }

  App.vues.accueil = {
    afficher(c) {
      const parcours = App.parcours();
      const existe = App.leconExiste();
      const etat = App.etat;
      const langue = App.langue();
      const dues = App.revisionsDuJour();
      const suivanteId = App.progression.leconSuivante(parcours, etat, existe);
      const suivante = suivanteId && App.progression.ordreGlobal(parcours).find((l) => l.id === suivanteId);
      const obj = App.motivation.objectif(etat);
      const pts = App.motivation.pointsAujourdhui(etat);
      const serie = App.motivation.serie(etat.historique, obj, App.outils.aujourdhui());
      const mots = new Set(Object.values(etat.cartes).filter((k) => k.reps >= 1).map((k) => k.id.split("|")[0])).size;
      const premiereFois = !Object.keys(etat.lecons).length;
      const statut = (l) => App.progression.statutLecon(parcours, etat, l.id, existe);

      c.className = "accueil";
      const astuce = App.web && App.web.encart(); if (astuce) c.append(astuce);
      c.append(el("div", { class: "salut" },
        el("p", { class: "sur-titre" }, salutation()),
        el("h1", {}, premiereFois ? "On commence " + langue.dans + " ?" : pts >= obj ? "Objectif du jour atteint" : "Encore " + (obj - pts) + " points aujourd'hui")));

      // --- Carte « prochaine étape » ---
      const reviserDabord = dues.length && (!suivante || pts >= App.motivation.POINTS_LECON);
      const ou = suivante && situer(parcours, suivante.id);
      const anneau = A().anneau(pts, obj, 84, 9);
      anneau.append(el("div", { class: "centre" }, el("span", {}, Math.min(pts, obj), el("small", {}, "/ " + obj))));
      let contenu;
      if (reviserDabord) {
        contenu = [
          el("p", { class: "etiquette" }, A().icone("cartes"), "Révisions du jour"),
          el("h2", {}, dues.length + (dues.length > 1 ? " cartes à revoir" : " carte à revoir")),
          el("p", { class: "detail" }, "Environ " + Math.max(1, Math.round(dues.length * 0.15)) + " min · juste avant que vous les oubliiez"),
          el("button", { class: "blanc", onclick: () => App.naviguer("#/revision") }, "Réviser", A().icone("droite")),
        ];
      } else if (suivante) {
        const faitesU = ou.u.lecons.filter((l) => statut(l) === "terminee").length;
        contenu = [
          el("p", { class: "etiquette" }, ou.niv.id + " · " + ou.u.titre.replace(/^\d+\.\s*/, "")),
          el("h2", {}, suivante.titre),
          el("div", { class: "avance-unite" }, barre(faitesU, ou.u.lecons.length), el("span", {}, "Leçon " + (ou.i + 1) + " sur " + ou.u.lecons.length)),
          el("button", { class: "blanc", onclick: () => App.naviguer("#/lecon/" + suivante.id) }, premiereFois ? "Commencer" : "Continuer", A().icone("droite")),
        ];
      } else {
        contenu = [
          el("p", { class: "etiquette" }, "Bravo"),
          el("h2", {}, "Toutes les leçons écrites sont faites"),
          el("p", { class: "detail" }, "Les suivantes arrivent. En attendant, vos révisions gardent tout en mémoire."),
        ];
      }
      c.append(el("section", { class: "heros" },
        el("span", { class: "filigrane", "aria-hidden": "true", lang: langue.codeVoix }, langue.natif),
        el("div", { class: "info" }, contenu),
        el("div", { class: "objectif-jour", title: "Points aujourd'hui / objectif" }, anneau, el("span", {}, "objectif"))));

      // --- Fiches déjà vues ---
      const nbFiches = App.fiches.vues().length;
      const ecriture = Cours.obtenirLecon(App.langue().id, "a1-u00-l01");
      const tracer = App.tracer.bouton(ecriture, "accueil-tracer");
      if (tracer) c.append(tracer);
      c.append(el("a", { class: "lien-fiches", href: "#/fiches" }, A().icone("livre"),
        el("span", { class: "texte" }, el("strong", {}, "Mes fiches"),
          el("span", {}, nbFiches ? nbFiches + (nbFiches > 1 ? " fiches à relire quand vous voulez" : " fiche à relire quand vous voulez") : "Les fiches vues en leçon seront gardées ici")),
        A().icone("droite")));

      // --- Chiffres ---
      c.append(el("div", { class: "chiffres" },
        el("a", { class: "chiffre", href: "#/revision" }, A().icone("cartes"), el("strong", {}, String(dues.length)), el("span", {}, "à réviser")),
        el("div", { class: "chiffre" }, A().icone("etoile"), el("strong", {}, String(mots)), el("span", {}, "mots appris")),
        el("div", { class: "chiffre serie" + (serie ? "" : " eteinte") }, A().icone("flamme"), el("strong", {}, String(serie)), el("span", {}, serie > 1 ? "jours de série" : "jour de série"))));

      // --- Parcours ---
      c.append(el("h2", { class: "titre-section" }, "Votre parcours"));
      for (const niv of parcours.niveaux) {
        const toutes = niv.unites.flatMap((u) => u.lecons);
        const ecrites = toutes.filter((l) => statut(l) !== "a-venir");
        const faitesN = toutes.filter((l) => statut(l) === "terminee").length;
        const enTete = el("div", { class: "niveau" },
          el("span", { class: "code-niveau" }, niv.id),
          el("span", { class: "nom-niveau" }, niv.titre),
          ecrites.length ? el("span", { class: "compte-niveau" }, faitesN + " / " + ecrites.length) : el("span", { class: "compte-niveau bientot" }, "Bientôt"));

        // Niveau encore vide : une seule ligne repliée, qu'on peut ouvrir pour voir le programme.
        if (!ecrites.length) {
          c.append(el("details", { class: "niveau-replie" },
            el("summary", {}, enTete, A().icone("bas")),
            el("ol", { class: "programme" }, niv.unites.map((u) => el("li", {}, el("strong", {}, u.titre.replace(/^\d+\.\s*/, "")), el("span", {}, u.description || ""))))));
          continue;
        }
        c.append(enTete);
        // Les unités pas encore écrites du niveau : regroupées dans un seul bloc repliable.
        const aVenir = niv.unites.filter((u) => u.lecons.every((l) => statut(l) === "a-venir"));
        for (const u of niv.unites) {
          const st = u.lecons.map(statut);
          const faites = st.filter((s) => s === "terminee").length;
          const ecritesU = st.filter((s) => s !== "a-venir").length;
          if (!ecritesU) continue;
          const finie = faites === u.lecons.length;
          const tete = el("div", { class: "tete-unite" },
            el("div", {}, el("h3", {}, u.titre), el("p", {}, u.description || "")),
            el("span", { class: "compte" }, finie ? A().icone("coche") : null, faites + " / " + u.lecons.length),
            niv.replie ? A().icone("bas") : null);
          // Niveau « replié » (vocabulaire : des centaines de leçons) : chaque unité s'ouvre d'un geste.
          const bloc = niv.replie
            ? el("details", { class: "unite repliable" + (finie ? " finie" : ""), open: faites > 0 && !finie }, el("summary", {}, tete), barre(faites, u.lecons.length))
            : el("section", { class: "unite" + (finie ? " finie" : "") }, tete, barre(faites, u.lecons.length));
          const chemin = el("ol", { class: "chemin" });
          u.lecons.forEach((l, i) => {
            const s = st[i];
            const ouverte = parcours.toutOuvert && s === "disponible" && l.id !== suivanteId;
            const cliquable = s === "terminee" || s === "disponible";
            const score = etat.lecons[l.id] && etat.lecons[l.id].meilleurScore;
            const ico = s === "terminee" ? "coche" : s === "disponible" ? "lecture" : s === "a-venir" ? "sablier" : "cadenas";
            const etoiles = score ? (score >= 0.95 ? 3 : score >= 0.88 ? 2 : 1) : 0;
            chemin.append(el("li", { class: "etape " + s + (ouverte ? " ouverte" : "") },
              el(cliquable ? "a" : "div", { class: "lien-etape", href: cliquable ? "#/lecon/" + l.id : null },
                el("span", { class: "rond" }, A().icone(ico)),
                el("span", { class: "texte-etape" },
                  el("span", { class: "nom" }, l.titre),
                  ouverte ? el("span", { class: "sous" }, "Accès libre")
                    : s === "disponible" ? el("span", { class: "sous" }, parcours.toutOuvert ? "Suggérée" : faites === 0 && i === 0 ? "Commencer ici" : "À faire maintenant")
                    : s === "terminee" ? el("span", { class: "etoiles", "aria-label": etoiles + " étoiles sur 3" }, "★".repeat(etoiles) + "☆".repeat(3 - etoiles))
                    : s === "a-venir" ? el("span", { class: "sous" }, "Bientôt") : el("span", { class: "sous" }, "Verrouillée")),
                cliquable ? A().icone("droite") : null)));
          });
          bloc.append(chemin);
          c.append(bloc);
        }
        if (aVenir.length) c.append(el("details", { class: "a-venir-niveau" },
          el("summary", {}, A().icone("sablier"), el("span", {}, aVenir.length + (aVenir.length > 1 ? " unités à venir" : " unité à venir") + " en " + niv.id), A().icone("bas")),
          el("ol", { class: "programme" }, aVenir.map((u) => el("li", {}, el("strong", {}, u.titre.replace(/^\d+\.\s*/, "")), el("span", {}, u.description || ""))))));
      }
    },
  };
})();
