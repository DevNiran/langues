// Progrès : chiffres clés, semaine, réglages, sauvegarde.
(function () {
  const { el, aujourdhui } = App.outils;
  const A = () => App.ambiance;

  App.vues.stats = {
    afficher(c) {
      const etat = App.etat;
      const parcours = App.parcours();
      const existe = App.leconExiste();
      const M = App.motivation;
      const obj = M.objectif(etat);
      const ecrites = App.progression.ordreGlobal(parcours).filter((l) => App.progression.statutLecon(parcours, etat, l.id, existe) !== "a-venir");
      const terminees = ecrites.filter((l) => etat.lecons[l.id] && etat.lecons[l.id].terminee).length;
      const cartes = Object.values(etat.cartes);
      const mots = new Set(cartes.filter((k) => k.reps >= 1).map((k) => k.id.split("|")[0])).size;
      const limite = aujourdhui(Date.now() - 30 * App.srs.JOUR);
      const recents = etat.historique.filter((h) => h.date >= limite);
      const revues = recents.reduce((s, h) => s + (h.revues || 0), 0);
      const justes = recents.reduce((s, h) => s + (h.justes || 0), 0);
      const serie = M.serie(etat.historique, obj, aujourdhui());
      const record = (() => { let best = 0; for (const h of etat.historique) best = Math.max(best, M.serie(etat.historique, obj, h.date)); return best; })();

      const tuile = (couleur, ico, libelle, valeur) => el("div", { class: "tuile " + couleur }, el("p", { class: "libelle" }, A().icone(ico), libelle), el("p", { class: "valeur" }, valeur));
      c.append(el("h1", {}, "Vos progrès " + App.langue().dans),
        el("div", { class: "tuiles stats-tuiles" },
          tuile("ambre", "flamme", "Série actuelle", serie + (serie > 1 ? " jours" : " jour")),
          tuile("ambre", "trophee", "Record", record + (record > 1 ? " jours" : " jour")),
          tuile("corail", "etoile", "Mots appris", String(mots)),
          tuile("sarcelle", "livre", "Leçons", terminees + " / " + ecrites.length),
          tuile("sarcelle", "coche", "Réussite (30 j)", revues ? Math.round((justes / revues) * 100) + " %" : "—")));

      // Semaine : points par jour et ligne d'objectif
      const jours = [];
      let d = aujourdhui();
      for (let i = 0; i < 7; i++) { jours.unshift(d); d = M.jourPrecedent(d); }
      const pts = jours.map((j) => M.points(etat.historique.find((h) => h.date === j)));
      const max = Math.max(obj * 1.25, ...pts);
      const graphe = el("div", { class: "graphe" },
        el("div", { class: "ligne-objectif", style: "bottom:" + Math.round(26 + (obj / max) * 120) + "px" }, el("span", {}, "objectif " + obj)),
        jours.map((j, i) => el("div", { class: "colonne-graphe" },
          el("span", { class: "nb" }, String(pts[i])),
          el("div", { class: "zone" }, el("div", { class: "barre-v" + (pts[i] >= obj ? " atteint" : ""), style: "height:" + Math.round((pts[i] / max) * 100) + "%" })),
          el("span", { class: "jour" }, i === 6 ? "Auj." : new Date(j + "T12:00").toLocaleDateString("fr-FR", { weekday: "short" })))));
      c.append(el("section", { class: "carte" }, el("h2", {}, "Ces 7 derniers jours"), graphe));

      // Réglages
      const choixObjectif = el("div", { class: "choix" }, M.NIVEAUX.map((n) => el("button", {
        class: n.valeur === obj ? "actif" : "",
        onclick: () => { etat.reglages.objectifJour = n.valeur; App.enregistrer(); c.innerHTML = ""; App.vues.stats.afficher(c); },
      }, n.nom + " · " + n.valeur)));
      const choixSon = el("div", { class: "choix" }, [["Activés", true], ["Coupés", false]].map(([nom, v]) => el("button", {
        class: (etat.reglages.son !== false) === v ? "actif" : "",
        onclick: () => { etat.reglages.son = v; App.enregistrer(); if (v) A().sons.juste(); c.innerHTML = ""; App.vues.stats.afficher(c); },
      }, nom)));
      const choixRom = el("div", { class: "choix" }, [["Affichée", true], ["Masquée", false]].map(([nom, v]) => el("button", {
        class: (etat.reglages.romanisation !== false) === v ? "actif" : "",
        onclick: () => { etat.reglages.romanisation = v; App.enregistrer(); c.innerHTML = ""; App.vues.stats.afficher(c); },
      }, nom)));
      const choixTheme = el("div", { class: "choix" }, [["Auto", "auto"], ["Clair", "clair"], ["Sombre", "sombre"]].map(([nom, v]) => el("button", {
        class: (etat.reglages.theme || "auto") === v ? "actif" : "",
        onclick: () => { etat.reglages.theme = v; App.enregistrer(); App.appliquerTheme(); c.innerHTML = ""; App.vues.stats.afficher(c); },
      }, nom)));
      // Voix de synthèse (mots sans enregistrement : dictionnaire, vocabulaire).
      const Au = App.audio, voixDispo = Au.liste(), systeme = Au.voixSysteme(), actuelle = systeme ? null : Au.choisirVoix();
      const NIV = ["", "standard", "Siri", "améliorée", "premium"];
      const PHRASES = { anglais: "Hello, how are you today?", espagnol: "Hola, ¿qué tal estás?", italien: "Ciao, come stai oggi?",
        allemand: "Hallo, wie geht es dir heute?", neerlandais: "Hallo, hoe gaat het vandaag?", japonais: "こんにちは、お元気ですか？",
        coreen: "안녕하세요, 오늘 어떻게 지내세요?", mandarin: "你好，你今天好吗？", thai: "สวัสดีครับ วันนี้สบายดีไหม", russe: "Здравствуйте, как у вас дела?" };
      const testVoix = () => { Au.arreter(); Au.synthese(PHRASES[App.langue().id] || App.langue().natif); };
      const choixVoix = voixDispo.length || Au.IOS ? el("div", { class: "choix-voix" },
        el("select", { "aria-label": "Voix", onchange: (e) => {
          etat.reglages.voix = Object.assign({}, etat.reglages.voix, { [App.langue().id]: e.target.value });
          // Choisir une voix, c'est vouloir l'entendre : elle passe devant les enregistrements.
          etat.reglages.sourceVoix = Object.assign({}, etat.reglages.sourceVoix, { [App.langue().id]: "appareil" });
          App.enregistrer(); testVoix(); c.innerHTML = ""; App.vues.stats.afficher(c);
        } }, Au.IOS ? el("option", Object.assign({ value: "systeme" }, systeme ? { selected: "" } : {}), "Celle réglée sur l'iPhone") : null, voixDispo.map((v) => el("option", Object.assign({ value: v.voiceURI }, actuelle && v.voiceURI === actuelle.voiceURI ? { selected: "" } : {}),
          v.name.replace(/\s*\((enhanced|premium|améliorée?)\)/i, "") + " · " + NIV[Au.qualite(v)] + (v.lang.replace("_", "-") !== App.langue().codeVoix ? " (" + v.lang.replace("_", "-") + ")" : "")))),
        el("button", { type: "button", onclick: testVoix }, "Tester")) : el("p", {}, "Aucune voix " + App.langue().voix + " sur cet appareil.");
      const sourceActuelle = (etat.reglages.sourceVoix || {})[App.langue().id] === "appareil" ? "appareil" : "enregistrements";
      const choixSource = el("div", { class: "choix" }, [["Enregistrements", "enregistrements"], ["Voix choisie", "appareil"]].map(([nom, v]) => el("button", {
        class: sourceActuelle === v ? "actif" : "",
        onclick: () => {
          etat.reglages.sourceVoix = Object.assign({}, etat.reglages.sourceVoix, { [App.langue().id]: v });
          App.enregistrer(); c.innerHTML = ""; App.vues.stats.afficher(c);
        },
      }, nom)));
      const champ = (cle, libelle) => el("label", { class: "reglage" }, libelle,
        el("input", { type: "number", min: "0", max: "9999", value: etat.reglages[cle], onchange: (e) => {
          const v = Math.max(0, parseInt(e.target.value, 10) || 0);
          e.target.value = v; etat.reglages[cle] = v; App.enregistrer();
        } }));
      c.append(el("section", { class: "carte" }, el("h2", {}, "Réglages"),
        el("div", { class: "reglage" }, el("span", {}, "Objectif du jour (points)"), choixObjectif),
        el("p", { class: "explication-reglage" }, "1 point par carte révisée, " + M.POINTS_LECON + " points par nouvelle leçon terminée."),
        el("div", { class: "reglage" }, el("span", {}, "Apparence"), choixTheme),
        el("div", { class: "reglage" }, el("span", {}, "Sons"), choixSon),
        el("div", { class: "reglage" }, el("span", {}, "Voix " + App.langue().voix), choixVoix,
          (voixDispo.length || Au.IOS) && Au.enregistre() ? el("div", { class: "reglage" }, el("span", {}, "Prononciation"), choixSource) : null,
          el("p", { class: "explication-reglage" }, "« Enregistrements » : les mots sont lus par une voix neuronale enregistrée ; la voix choisie ci-dessus ne lit que ce qui n'est pas enregistré. "
            + "« Voix choisie » : tout est lu par la voix de l'appareil sélectionnée. "
            + "Pour une voix bien plus naturelle (gratuit) sur iPhone : Réglages › Accessibilité › Contenu énoncé › Voix › " + App.langue().nom
            + ", téléchargez une voix « Premium » ou « Améliorée » et cochez-la, puis rouvrez l'application. Si elle n'est pas dans la liste ci-dessus, choisissez « Celle réglée sur l'iPhone ».")),
        App.langue().ecriture !== "latine" ? el("div", { class: "reglage" }, el("span", {}, "Lecture en lettres latines"), choixRom,
          el("p", { class: "explication-reglage" }, "Masquez-la quand vous savez lire l'écriture : vous pourrez toujours répondre en lettres latines.")) : null,
        champ("nouvellesParJour", "Nouvelles cartes par jour"),
        champ("revisionsParJour", "Révisions maximum par jour")));

      // Export / import
      const message = el("p", { class: "message", "aria-live": "polite" });
      const fichier = el("input", { type: "file", accept: ".json,application/json", hidden: true, onchange: async (e) => {
        const f = e.target.files[0]; e.target.value = "";
        if (!f) return;
        const r = App.stockage.importer(await f.text());
        if (!r.ok) { message.className = "message erreur"; message.textContent = r.erreur + " Votre progression actuelle n'a pas été modifiée."; return; }
        if (!confirm("Remplacer votre progression actuelle par celle du fichier « " + f.name + " » ?")) return;
        App.etat = r.etat; App.enregistrer(); App.avertir("");
        message.className = "message ok"; message.textContent = "Progression importée.";
        setTimeout(() => App.naviguer("#/"), 800);
      } });
      c.append(el("section", { class: "carte" }, el("h2", {}, "Sauvegarde"),
        el("p", {}, App.web.enLigne ? "Votre progression reste sur cet appareil. Exportez-la de temps en temps (dans Fichiers ou iCloud Drive) : elle se réimporte ici ou dans l'application Windows." : "Exportez votre progression de temps en temps pour ne rien perdre."),
        el("div", { class: "actions gauche" },
          el("button", { class: "principal", onclick: () => {
            const nom = "progression-langues-" + aujourdhui() + ".json";
            const texte = App.stockage.exporter(App.etat);
            if (window.pywebview && window.pywebview.api && window.pywebview.api.enregistrer) {
              window.pywebview.api.enregistrer(nom, texte).then((chemin) => {
                if (chemin) { message.className = "message ok"; message.textContent = "Enregistré : " + chemin; }
              });
              return;
            }
            App.web.partagerFichier(nom, texte).then((r) => {
              if (r === "partage") { message.className = "message ok"; message.textContent = "Sauvegarde prête : choisissez « Enregistrer dans Fichiers » pour la garder."; }
            });
          } }, "Exporter ma progression"),
          el("button", { onclick: () => fichier.click() }, "Importer une sauvegarde")),
        fichier, message));
    },
  };
})();
