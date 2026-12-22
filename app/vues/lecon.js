// Leçon : découverte → fiche → pratique → bilan.
(function () {
  const { el, aujourdhui } = App.outils;
  const A = () => App.ambiance;
  const SEUIL = 0.8;

  function introuvable(c, titre, message, lien) {
    c.append(el("section", { class: "carte bilan" },
      el("div", { class: "medaille" }, A().icone(lien ? "cadenas" : "sablier")),
      el("h2", {}, titre), el("p", {}, message),
      el("div", { class: "actions" },
        lien || null,
        el("a", { href: "#/", class: "bouton" }, "Retour au parcours"))));
  }

  App.vues.lecon = {
    async afficher(c, { id }) {
      const parcours = App.parcours();
      const langue = App.langue().id;
      c.className = App.couleurLecon(id);
      const statut = App.progression.statutLecon(parcours, App.etat, id, App.leconExiste());
      if (statut === "verrouillee") {
        const prec = App.progression.leconPrecedente(parcours, id, App.leconExiste());
        introuvable(c, "Leçon verrouillée", "Terminez d'abord la leçon « " + prec.titre + " ».",
          el("a", { href: "#/lecon/" + prec.id, class: "bouton principal" }, "Y aller"));
        return;
      }
      let lecon;
      try { lecon = await App.chargeur.chargerLecon(langue, id); }
      catch (e) { introuvable(c, "Leçon introuvable", "Cette leçon n'existe pas ou n'est pas encore écrite."); return; }

      const barre = el("div", {});
      const nomEtape = el("span", { class: "etape-nom" });
      const haut = el("div", { class: "barre-haut" },
        el("button", { class: "fermer", title: "Quitter la leçon", "aria-label": "Quitter la leçon", onclick: () => App.naviguer("#/") }, A().icone("croix")),
        el("div", { class: "barre" }, barre), nomEtape);
      const corps = el("section", { class: "carte corps-lecon" });
      c.append(haut, corps);
      const nbVocab = lecon.vocabulaire.length;
      const exercicesLecon = () => (lecon.auto && !(lecon.exercices || []).length ? App.exercices.generer(lecon.vocabulaire) : lecon.exercices || []);
      const nbEx = exercicesLecon().length;
      const total = nbVocab + 1 + nbEx;
      // Leçon d'écriture (alphabet) : l'explication d'abord, les mots ensuite.
      const ficheDabord = !!lecon.ficheDabord;
      const entete = () => el("div", { class: "objectifs" }, el("h3", {}, lecon.titre),
        lecon.objectifs ? el("ul", {}, lecon.objectifs.map((o) => el("li", {}, o))) : null);

      function etape(nom, avance) {
        nomEtape.textContent = nom;
        barre.style.width = Math.round((avance / total) * 100) + "%";
        corps.innerHTML = "";
        document.onkeydown = null;
        window.scrollTo(0, 0);
      }

      // 1. Découverte
      function decouverte(i) {
        etape("Nouveaux mots", i + (ficheDabord ? 1 : 0));
        if (i === 0 && !ficheDabord) corps.append(entete());
        const v = lecon.vocabulaire[i];
        const enPrincipal = v.en.split(" / ")[0];
        corps.append(el("p", { class: "compteur-fiche" }, "Nouveau mot " + (i + 1) + " / " + nbVocab),
          el("div", { class: "fiche" },
            el("p", { class: "en" }, App.cible(v.en, v.rom), App.audio.bouton(enPrincipal), App.audio.boutonLent(enPrincipal)),
            el("p", { class: "fr" }, v.fr),
            v.note ? el("p", { class: "note" }, A().icone("ampoule"), el("span", {}, v.note)) : null,
            v.exemple ? el("div", { class: "exemple" },
              el("p", { class: "en-ex" }, App.cible(v.exemple.en, v.exemple.rom), App.audio.bouton(v.exemple.en, "petit")),
              el("p", {}, v.exemple.fr)) : null));
        setTimeout(() => App.audio.parler(enPrincipal), 200);
        const dernier = i + 1 >= nbVocab;
        const suite = el("button", { class: "principal", onclick: () => (!dernier ? decouverte(i + 1) : ficheDabord ? pratique() : grammaire()) },
          !dernier ? "Suivant" : ficheDabord ? "C'est parti pour les exercices" : "Voir la fiche");
        corps.append(el("div", { class: "actions" }, i > 0 ? el("button", { onclick: () => decouverte(i - 1) }, "Précédent") : ficheDabord ? el("button", { onclick: () => grammaire() }, "Revoir la fiche") : null, suite));
        if (dernier) { const t = App.tracer.bouton(lecon); if (t) corps.append(t); }
        suite.focus();
      }

      // 2. Grammaire
      // Fiche d'écriture en plusieurs étapes courtes.
      function parEtapes(n) {
        const nb = App.fiches.etapes(lecon).length;
        etape("Étape " + (n + 1) + " / " + nb, n / nb);
        if (n === 0) corps.append(entete());
        App.fiches.marquer(id);
        corps.append(App.fiches.rendreEtape(lecon, n));
        const dernier = n + 1 >= nb;
        if (dernier) corps.append(el("p", { class: "fiche-rappel" }, A().icone("livre"), el("span", {}, "Cette fiche est gardée dans « Mes fiches », sur l'accueil.")));
        const suite = el("button", { class: "principal", onclick: () => (dernier ? decouverte(0) : parEtapes(n + 1)) }, dernier ? "Lire mes premiers mots" : "Suivant");
        corps.append(el("div", { class: "actions" }, n > 0 ? el("button", { onclick: () => parEtapes(n - 1) }, "Précédent") : null, suite));
        suite.focus({ preventScroll: true });
      }
      function grammaire() {
        if (ficheDabord && App.fiches.etapes(lecon).length > 1) return parEtapes(0);
        etape("Fiche", ficheDabord ? 0 : nbVocab);
        if (ficheDabord) corps.append(entete());
        App.fiches.marquer(id);
        corps.append(App.fiches.rendre(lecon), el("p", { class: "fiche-rappel" }, A().icone("livre"), el("span", {}, "Cette fiche est gardée dans « Mes fiches », sur l'accueil.")));
        const suite = el("button", { class: "principal", onclick: () => (ficheDabord ? decouverte(0) : pratique()) }, ficheDabord ? "Lire mes premiers mots" : "C'est parti pour les exercices");
        corps.append(el("div", { class: "actions" }, ficheDabord ? null : el("button", { onclick: () => decouverte(nbVocab - 1) }, "Revoir les mots"), suite));
      }

      // 3. Pratique
      function pratique() {
        const dispo = App.audio.disponible();
        const file = exercicesLecon().map((ex, i) => ({ ex: App.exercices.adapter(ex, dispo && (!ex.audio || App.audio.peutDire(ex.audio))), i, reprise: false }));
        let justes = 0, faits = 0;
        const reprises = [];
        function suivant() {
          etape(reprises.length && !file.length ? "Corrigeons tes erreurs" : "Exercices", nbVocab + 1 + faits);
          const item = file.shift() || reprises.shift();
          if (!item) return bilan(nbEx ? justes / nbEx : 1);
          corps.append(el("p", { class: "compteur-fiche" }, item.reprise ? "Deuxième essai · ne compte pas dans le score" : "Exercice " + (faits + 1) + " / " + nbEx));
          if (item.ex.adapte) corps.append(el("p", { class: "note" }, A().icone("son"), el("span", {}, "Voix " + App.langue().voix + " indisponible : l'exercice d'écoute est remplacé par une traduction.")));
          App.exercices.afficher(corps, item.ex, (juste) => {
            if (!item.reprise) {
              faits++;
              if (juste) justes++; else reprises.push({ ex: item.ex, i: item.i, reprise: true });
            }
            suivant();
          });
        }
        suivant();
      }

      // 4. Bilan
      function bilan(score) {
        etape("Bilan", total);
        const pct = Math.round(score * 100);
        const reussi = score >= SEUIL;
        const etatLecon = App.etat.lecons[id] || {};
        etatLecon.meilleurScore = Math.max(etatLecon.meilleurScore || 0, score);
        etatLecon.tentatives = (etatLecon.tentatives || 0) + 1;
        if (reussi) {
          const premiereFois = !etatLecon.terminee;
          etatLecon.terminee = true;
          etatLecon.date = etatLecon.date || aujourdhui();
          let ajout = 0;
          const maintenant = Date.now();
          App.progression.cartesDeLecon(lecon).forEach((k, n) => {
            if (!App.etat.cartes[k.id]) { App.etat.cartes[k.id] = App.srs.nouvelleCarte(k.id, k.sens, maintenant + n); ajout++; }
          });
          App.etat.lecons[id] = etatLecon;
          if (premiereFois) App.gagner("lecons");
          App.enregistrer();
          A().sons.fin();
          A().confettis();
          const suivId = App.progression.leconSuivante(parcours, App.etat, App.leconExiste(), id);
          const etoiles = score >= 0.95 ? "★★★" : score >= 0.88 ? "★★☆" : "★☆☆";
          corps.append(el("div", { class: "bilan reussi" },
            el("div", { class: "medaille" }, pct + " %"),
            el("p", { class: "etoiles", style: "font-size:1.8rem;color:var(--ambre);margin:0" }, etoiles),
            el("h2", {}, pct === 100 ? "Sans faute, bravo !" : "Leçon validée !"),
            el("div", { class: "gains" },
              premiereFois ? el("span", { class: "pastille points" }, A().icone("cible"), "+" + App.motivation.POINTS_LECON + " points") : null,
              ajout ? el("span", { class: "pastille serie" }, A().icone("cartes"), ajout + " cartes à réviser") : null),
            el("div", { class: "actions" },
              el("button", { onclick: () => App.vues.lecon.afficher((c.innerHTML = "", c), { id }) }, "Refaire"),
              suivId ? el("button", { class: "principal", onclick: () => App.naviguer("#/lecon/" + suivId) }, "Leçon suivante") : el("a", { class: "bouton principal", href: "#/" }, "Retour au parcours"))));
        } else {
          App.etat.lecons[id] = etatLecon;
          App.enregistrer();
          corps.append(el("div", { class: "bilan" },
            el("div", { class: "medaille" }, pct + " %"),
            el("h2", {}, "Presque ! Encore un essai"),
            el("p", {}, "Il faut " + SEUIL * 100 + " % pour valider la leçon. " + "Relisez la fiche" + ", puis réessayez : la deuxième fois est souvent la bonne."),
            el("div", { class: "actions" },
              el("button", { onclick: () => grammaire() }, "Revoir la fiche"),
              el("button", { class: "principal", onclick: () => pratique() }, "Réessayer"))));
        }
        const btn = corps.querySelector(".principal"); if (btn) btn.focus();
      }

      if (ficheDabord) grammaire(); else decouverte(0);
    },
  };
})();
