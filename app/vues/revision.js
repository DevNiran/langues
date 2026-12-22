// Séance de révision espacée.
(function () {
  const { el, variantes } = App.outils;
  const A = () => App.ambiance;
  const NOTES = [["Raté", 0], ["Difficile", 1], ["Bien", 2], ["Facile", 3]];

  App.vues.revision = {
    afficher(c) {
      c.className = App.couleurLecon();
      const vocab = App.vocabulaire();
      const file = App.revisionsDuJour();
      const total = file.length;
      let faites = 0, reussies = 0;
      const barre = el("div", {});
      const compteur = el("span", { class: "etape-nom" });
      c.append(el("div", { class: "barre-haut" },
        el("button", { class: "fermer", title: "Quitter", "aria-label": "Quitter les révisions", onclick: () => App.naviguer("#/") }, A().icone("croix")),
        el("div", { class: "barre" }, barre), compteur));
      const corps = el("section", { class: "carte corps-lecon" });
      c.append(corps);

      function suivante() {
        corps.innerHTML = "";
        document.onkeydown = null;
        barre.style.width = total ? Math.round((Math.min(faites, total) / total) * 100) + "%" : "100%";
        compteur.textContent = "Restantes : " + file.length;
        const carte = file.shift();
        if (!carte) {
          if (faites) { A().sons.fin(); }
          corps.append(el("div", { class: "bilan reussi" },
            el("div", { class: "medaille" }, A().icone(faites ? "trophee" : "cartes")),
            el("h2", {}, faites ? "Révisions terminées !" : "Rien à réviser pour l'instant"),
            el("p", {}, faites ? reussies + " bonnes réponses sur " + faites + ". Revenez demain : les cartes reviendront juste avant que vous les oubliiez."
              : "Terminez une leçon pour ajouter des mots à vos révisions."),
            faites ? el("div", { class: "gains" }, el("span", { class: "pastille points" }, A().icone("cible"), "+" + faites + " points")) : null,
            el("div", { class: "actions" }, el("a", { class: "bouton", href: "#/fiches" }, "Relire mes fiches"), el("a", { class: "bouton principal", href: "#/" }, "Retour au parcours"))));
          return;
        }
        const v = vocab[carte.id.split("|")[0]];
        const versAnglais = carte.sens === "fr-en";
        corps.append(el("p", { class: "compteur-fiche" }, versAnglais ? "Comment dit-on " + App.langue().dans + " ?" : "Que signifie ?"));
        const q = el("p", { class: "question" }, versAnglais ? v.fr : App.cible(v.en, v.rom));
        if (!versAnglais) { q.append(App.audio.bouton(variantes(v.en)[0])); setTimeout(() => App.audio.parler(variantes(v.en)[0]), 200); }
        const champ = el("input", { type: "text", class: "saisie", autocomplete: "off", spellcheck: "false", placeholder: versAnglais ? App.langue().dans.replace(/^e/, "E") + "…" : "En français…" });
        const retour = el("div", { class: "retour" });
        const actions = el("div", { class: "actions" });
        const pied = el("div", { class: "pied" }, retour, actions);
        const verifier = () => {
          if (!App.correction.normaliser(champ.value)) { champ.focus(); return; }
          champ.disabled = true;
          // Accepte aussi les synonymes : tout mot dont une traduction est identique à celle demandée.
          const norm = App.correction.normaliser;
          const cle = (x) => variantes(versAnglais ? x.fr : x.en).map(norm);
          const demandees = new Set(cle(v));
          const syn = Object.values(vocab).filter((x) => cle(x).some((k) => demandees.has(k)));
          const tous = [v, ...syn];
          // « vu (see) » : la précision entre parenthèses n'a pas à être tapée.
          const sansPrecision = (l) => [...l, ...l.map((x) => x.replace(/\s*\([^)]*\)/g, "").trim()).filter(Boolean)];
          const r = versAnglais
            ? App.correction.comparerCible(champ.value, sansPrecision(tous.flatMap((x) => variantes(x.en))), tous.flatMap((x) => variantes(x.rom || App.rom(x.en))), App.langue().id)
            : App.correction.comparer(champ.value, [...new Set(sansPrecision(tous.flatMap((x) => variantes(x.fr))))]);
          const juste = r.statut !== "faux";
          pied.className = "pied " + (r.statut === "presque" ? "presque" : juste ? "juste" : "faux");
          (juste ? A().sons.juste : A().sons.faux)();
          retour.append(el("p", { class: "verdict" }, A().icone(juste ? "coche" : "croix"), r.statut === "presque" ? "Presque !" : juste ? "Bien vu !" : "Pas tout à fait…"),
            el("p", { class: "en" }, App.cible(v.en, v.rom), App.audio.bouton(variantes(v.en)[0], "petit")),
            el("p", { class: "fr" }, v.fr),
            v.note ? el("p", { class: "note" }, A().icone("ampoule"), el("span", {}, v.note)) : null);
          if (versAnglais) App.audio.parler(variantes(v.en)[0]);
          actions.innerHTML = "";
          actions.append(el("p", { class: "aide" }, juste ? "C'était facile ? (touches 1 à 4)" : "La carte va revenir bientôt."));
          const boutons = NOTES.map(([libelle, note]) => el("button", {
            class: "note-" + note,
            disabled: !juste && note > 0,
            onclick: () => noter(note),
          }, el("span", { class: "touche" }, String(note + 1)), libelle));
          actions.append(el("div", { class: "notes" }, juste ? boutons : boutons[0]));
          const montre = Date.now();
          document.onkeydown = (e) => {
            if (Date.now() - montre < 150) return;
            const n = parseInt(e.key, 10);
            if (n >= 1 && n <= 4 && !boutons[n - 1].disabled) boutons[n - 1].click();
            if (e.key === "Enter") (juste ? boutons[2] : boutons[0]).click();
          };
          (juste ? boutons[2] : boutons[0]).focus();
        };
        const noter = (note) => {
          const maintenant = Date.now();
          const maj = App.srs.planifier(carte, note, maintenant);
          if (!carte.premiere) maj.premiere = maintenant;
          App.etat.cartes[carte.id] = maj;
          const jour = App.gagner("revues");
          if (note > 0) { jour.justes = (jour.justes || 0) + 1; reussies++; }
          App.enregistrer();
          faites++;
          if (note === 0) file.push(maj);
          suivante();
        };
        corps.append(q, el("form", { class: "form-reponse", onsubmit: (e) => { e.preventDefault(); if (!champ.disabled) verifier(); } }, champ),
          versAnglais && App.langue().reponse ? el("p", { class: "aide-saisie" }, "Répondez " + App.langue().reponse + ", au choix.") : "", pied);
        actions.append(el("button", { class: "principal", onclick: () => !champ.disabled && verifier() }, "Vérifier"));
        setTimeout(() => champ.focus(), 50);
      }
      suivante();
    },
  };
})();
