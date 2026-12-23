// Rendu et correction de chaque type d'exercice.
(function () {
  const { el, melanger, variantes } = App.outils;

  const CONSIGNES = {
    qcm: "Que signifie… ?",
    "traduction-fr-en": () => "Traduisez " + (App.langue ? App.langue() : { dans: "en anglais", voix: "anglaise" }).dans,
    "traduction-en-fr": "Traduisez en français",
    ordre: "Remettez les mots dans l'ordre",
    trous: "Complétez",
    ecoute: "Qu'avez-vous entendu ?",
    dictee: "Écrivez ce que vous entendez",
    paires: "Associez les paires",
  };

  const BRAVO = ["Bravo !", "Excellent !", "Parfait !", "Bien joué !", "Super !", "Exactement !"];

  function adapter(ex, audioDispo) {
    if (audioDispo || (ex.type !== "ecoute" && ex.type !== "dictee")) return ex;
    return { type: "traduction", sens: "en-fr", question: ex.audio, reponses: variantes(ex.traduction), explication: ex.explication, adapte: true };
  }

  function consigne(ex) {
    if (ex.consigne) return ex.consigne;
    const c = ex.type === "traduction" ? CONSIGNES["traduction-" + ex.sens] : CONSIGNES[ex.type];
    return typeof c === "function" ? c() : c;
  }

  // Développe chaque réponse acceptée « a / b » en variantes, avec leurs romanisations à part.
  function ecritures(ex) { return (ex.reponses || []).flatMap(variantes); }
  function romsDe(ex) {
    if (!App.rom) return [];
    // Réponse entière d'abord : « 百万 / ひゃくまん » n'a qu'une romanisation pour les deux écritures.
    return [...new Set([...(ex.reponses || []), ...ecritures(ex)].flatMap((r) => variantes(App.rom(r) || "")))];
  }
  // Tout ce qui est accepté, y compris en lettres latines.
  function acceptees(ex) { return [...new Set([...ecritures(ex), ...romsDe(ex).flatMap(App.correction.romanisations)])]; }

  function afficher(c, ex, surReponse) {
    let fini = false;
    // sansRom : exercice de lecture (hiragana…) où la romanisation donnerait la réponse.
    const cible = (t) => (App.cible && !ex.sansRom ? App.cible(t) : t);
    const cibleFin = (t) => (App.cible ? App.cible(t) : t);
    const zone = el("div", { class: "exercice" });
    const retour = el("div", { class: "retour", "aria-live": "polite" });
    const actions = el("div", { class: "actions" });
    const pied = el("div", { class: "pied" }, retour, actions);
    zone.append(el("p", { class: "consigne" }, consigne(ex)));
    c.append(zone, pied);

    function conclure(juste, statut, attendue, saisie) {
      if (fini) return;
      fini = true;
      zone.classList.add("termine");
      zone.querySelectorAll("input, button.option, button.mot").forEach((n) => (n.disabled = true));
      const ton = statut === "presque" ? "presque" : juste ? "juste" : "faux";
      pied.className = "pied " + ton;
      (juste ? App.ambiance.sons.juste : App.ambiance.sons.faux)();
      const verdict = el("p", { class: "verdict" }, App.ambiance.icone(juste ? "coche" : "croix"),
        statut === "presque" ? "Presque !" : juste ? melanger(BRAVO)[0] : "Pas tout à fait…");
      retour.append(verdict);
      if (statut === "presque") retour.append(el("p", {}, "Attention à l'orthographe : ", el("strong", {}, cibleFin(attendue))));
      else if (!juste && attendue) retour.append(el("p", {}, "Bonne réponse : ", el("strong", {}, cibleFin(attendue))));
      if (ex.explication && (!juste || statut === "presque")) retour.append(el("p", { class: "explication" }, ex.explication));
      let anglais = ex.audio || null;
      if (ex.type === "traduction") anglais = ex.sens === "en-fr" ? ex.question : attendue;
      if (anglais) verdict.append(App.audio.bouton(anglais, "petit"));
      actions.innerHTML = "";
      const montre = Date.now();
      const suite = el("button", { class: "principal", onclick: () => { if (Date.now() - montre > 150) surReponse(juste); } }, "Continuer");
      actions.append(suite);
      suite.focus();
    }

    function champTexte(placeholder) {
      return el("input", { type: "text", class: "saisie", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: placeholder || "Votre réponse" });
    }

    // Langues à écriture propre : rappelle qu'on peut répondre dans les deux systèmes.
    function aideSaisie() {
      const t = App.langue && App.langue().reponse;
      return t ? el("p", { class: "aide-saisie" }, "Répondez " + t + ", au choix.") : "";
    }

    function formulaire(champ, verifier) {
      const f = el("form", { class: "form-reponse", onsubmit: (e) => { e.preventDefault(); if (!fini) verifier(); } }, champ);
      actions.append(el("button", { class: "principal", onclick: () => !fini && verifier() }, "Valider"));
      return f;
    }

    function verifierTexte(champ) {
      const r = App.correction.comparerCible(champ.value, ecritures(ex), ex.sens === "en-fr" ? [] : romsDe(ex), App.langue().id);
      if (!App.correction.normaliser(champ.value)) { champ.focus(); return; }
      conclure(r.statut !== "faux", r.statut, r.attendue, champ.value);
    }

    function options(liste, bonne) {
      const bloc = el("div", { class: "options" });
      melanger(liste).forEach((o, i) => {
        bloc.append(el("button", { class: "option", type: "button", onclick: (e) => {
          const juste = o === bonne;
          e.currentTarget.classList.add(juste ? "choix-juste" : "choix-faux");
          if (!juste) bloc.querySelectorAll("button").forEach((b) => { if (b.dataset.v === bonne) b.classList.add("choix-juste"); });
          conclure(juste, juste ? "correct" : "faux", bonne);
        }, "data-v": o }, el("span", { class: "touche" }, String(i + 1)), cible(o)));
      });
      document.onkeydown = (e) => {
        if (fini || e.target.tagName === "INPUT") return;
        const n = parseInt(e.key, 10);
        const boutons = bloc.querySelectorAll("button");
        if (n >= 1 && n <= boutons.length) boutons[n - 1].click();
      };
      return bloc;
    }

    function lecteur(texte) {
      const b = el("div", { class: "lecteur" },
        el("button", { type: "button", class: "audio grand", onclick: () => App.audio.parler(texte) }, App.ambiance.icone("son"), "Écouter"),
        el("button", { type: "button", class: "audio grand lent", onclick: () => App.audio.parler(texte, { lent: true }) }, App.ambiance.icone("tortue"), "Lentement"));
      setTimeout(() => App.audio.parler(texte), 300);
      return b;
    }

    switch (ex.type) {
      case "qcm":
        zone.append(el("p", { class: "question" }, cible(ex.question), ex.audio ? " " : "", ex.audio ? App.audio.bouton(ex.audio) : ""));
        zone.append(options(ex.options, ex.reponse));
        break;

      case "ecoute":
        zone.append(lecteur(ex.audio), options(ex.options, ex.reponse));
        break;

      case "traduction": {
        const q = el("p", { class: "question" }, ex.sens === "en-fr" ? cible(ex.question) : ex.question);
        if (ex.sens === "en-fr") { q.append(" ", App.audio.bouton(ex.question)); }
        zone.append(q);
        const champ = champTexte(ex.sens === "fr-en" ? (App.langue ? App.langue() : { dans: "en anglais", voix: "anglaise" }).dans.replace(/^e/, "E") + "…" : "En français…");
        zone.append(formulaire(champ, () => verifierTexte(champ)));
        if (ex.sens === "fr-en") zone.append(aideSaisie());
        setTimeout(() => champ.focus(), 50);
        break;
      }

      case "dictee": {
        zone.append(lecteur(ex.audio));
        const champ = champTexte("Ce que vous entendez…");
        zone.append(formulaire(champ, () => verifierTexte(champ)));
        zone.append(aideSaisie());
        setTimeout(() => champ.focus(), 50);
        break;
      }

      case "trous": {
        const champ = champTexte("…");
        champ.classList.add("trou");
        const morceaux = String(ex.question).split("___");
        const phrase = el("p", { class: "question" });
        morceaux.forEach((m, i) => { phrase.append(m); if (i < morceaux.length - 1) phrase.append(champ); });
        if (ex.indice) zone.append(el("p", { class: "indice" }, App.ambiance.icone("ampoule"), " " + ex.indice));
        zone.append(formulaire(phrase, () => verifierTexte(champ)), aideSaisie());
        setTimeout(() => champ.focus(), 50);
        break;
      }

      case "ordre": {
        if (ex.question) zone.append(el("p", { class: "question" }, ex.question));
        const reponse = el("div", { class: "ligne-ordre reponse" });
        const reserve = el("div", { class: "ligne-ordre reserve" });
        const deplacer = (b) => { (b.parentNode === reserve ? reponse : reserve).append(b); };
        melanger(ex.mots).forEach((m) => reserve.append(el("button", { type: "button", class: "mot", "data-m": m, onclick: (e) => !fini && deplacer(e.currentTarget) }, cible(m))));
        zone.append(reponse, reserve);
        actions.append(el("button", { class: "principal", onclick: () => {
          if (fini) return;
          const texte = [...reponse.children].map((b) => b.dataset.m).join(" ");
          if (reserve.children.length) { reserve.classList.add("secoue"); setTimeout(() => reserve.classList.remove("secoue"), 400); return; }
          const r = App.correction.comparer(texte, acceptees(ex));
          const juste = r.statut === "correct";
          conclure(juste, juste ? "correct" : "faux", r.attendue);
        } }, "Valider"));
        break;
      }

      case "paires": {
        let erreurs = 0, choix = null, restantes = ex.paires.length;
        const gauche = el("div", { class: "colonne" }), droite = el("div", { class: "colonne" });
        const cliquer = (b, cote) => {
          if (fini || b.disabled) return;
          if (!choix || choix.cote === cote) {
            if (choix) choix.b.classList.remove("selection");
            choix = { b, cote }; b.classList.add("selection"); return;
          }
          const [g, d] = cote === "d" ? [choix.b, b] : [b, choix.b];
          choix.b.classList.remove("selection"); choix = null;
          if (g.dataset.i === d.dataset.i) {
            g.disabled = d.disabled = true; g.classList.add("apparie"); d.classList.add("apparie");
            if (--restantes === 0) conclure(erreurs === 0, erreurs === 0 ? "correct" : "faux", erreurs ? erreurs + (erreurs > 1 ? " erreurs" : " erreur") + " d'association" : "");
          } else {
            erreurs++; g.classList.add("erreur"); d.classList.add("erreur");
            setTimeout(() => { g.classList.remove("erreur"); d.classList.remove("erreur"); }, 500);
          }
        };
        const items = ex.paires.map((p, i) => ({ g: p[0], d: p[1], i }));
        melanger(items).forEach((p) => gauche.append(el("button", { type: "button", class: "option", "data-i": p.i, onclick: (e) => cliquer(e.currentTarget, "g") }, cible(p.g))));
        melanger(items).forEach((p) => droite.append(el("button", { type: "button", class: "option", "data-i": p.i, onclick: (e) => cliquer(e.currentTarget, "d") }, p.d)));
        zone.append(el("div", { class: "paires" }, gauche, droite));
        break;
      }

      default:
        zone.append(el("p", { class: "erreur" }, "Type d'exercice inconnu : " + ex.type));
        actions.append(el("button", { class: "principal", onclick: () => surReponse(true) }, "Passer"));
    }
  }

  // Exercices créés à partir du seul vocabulaire (leçons « auto ») : un exercice par mot, de types variés,
  // plus un exercice d'association. Les mauvaises réponses proposées viennent des autres mots de la leçon.
  function generer(vocab) {
    const mots = vocab.filter((v) => v.en && v.fr);
    // « boue » et « boue / vase » : trop proches pour être proposés ensemble.
    const sens = (v) => v.fr.toLowerCase().replace(/\s*\([^)]*\)/g, "").split(" / ");
    const memeSens = (w, v) => sens(w).some((x) => sens(v).includes(x));
    const leurres = (v, cle, n) => {
      // Jamais un mot qui serait aussi une bonne réponse (même traduction, ou même mot anglais).
      const autre = cle === "en" ? "fr" : "en";
      const vus = new Set([v[cle]]);
      return melanger(mots).filter((w) => w[autre] !== v[autre] && !memeSens(w, v) && !vus.has(w[cle]) && vus.add(w[cle])).slice(0, n).map((w) => w[cle]);
    };
    const principal = (v) => variantes(v.en)[0];
    const types = ["qcm", "inverse", "ecoute", "traduction"];
    const res = [];
    melanger(mots).forEach((v, i) => {
      const type = types[i % types.length];
      if (type === "qcm") {
        res.push({ type: "qcm", question: v.en, audio: principal(v), options: [v.fr, ...leurres(v, "fr", 2)], reponse: v.fr });
      } else if (type === "inverse") {
        res.push({ type: "qcm", consigne: "Comment dit-on… ?", question: v.fr, options: [v.en, ...leurres(v, "en", 2)], reponse: v.en });
      } else if (type === "ecoute") {
        res.push({ type: "ecoute", audio: principal(v), traduction: v.fr, options: [v.en, ...leurres(v, "en", 2)], reponse: v.en });
      } else {
        res.push({ type: "traduction", sens: "fr-en", question: v.fr, reponses: [v.en, ...(v.syn || [])] });
      }
    });
    const paires = [];
    const g = new Set(), d = new Set();
    for (const v of melanger(mots)) {
      if (paires.length >= 5) break;
      if (g.has(v.en) || d.has(v.fr)) continue;
      g.add(v.en); d.add(v.fr); paires.push([v.en, v.fr]);
    }
    if (paires.length >= 2) res.splice(Math.min(3, res.length), 0, { type: "paires", paires });
    return res;
  }

  App.exercices = { adapter, afficher, acceptees, consigne, generer };
})();
