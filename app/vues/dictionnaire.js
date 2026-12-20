// Dictionnaire de la langue apprise vers le français.
// Réunit la liste de base (cours/<langue>/dictionnaire.js) et le vocabulaire des leçons
// (avec ses notes et exemples). Recherche dans la langue, la romanisation ou le français.
(function () {
  const { el, variantes } = App.outils;
  const A = () => App.ambiance;
  const chargements = {};

  const NATURES = {
    n: "nom", v: "verbe", adj: "adjectif", adv: "adverbe", pron: "pronom", prep: "préposition",
    conj: "conjonction", num: "nombre", expr: "expression", int: "question", det: "déterminant", part: "particule",
    sigle: "sigle", abr: "abréviation", fam: "familier", arg: "argot", vulg: "vulgaire",
  };
  // Filtres par registre : familier et argot, gros mots, sigles et abréviations.
  const FILTRES = {
    tous: () => true, lecons: (e) => e.lecon,
    familier: (e) => ["fam", "arg", "vulg"].includes(e.nature), sigles: (e) => ["sigle", "abr"].includes(e.nature),
  };

  // Articles ignorés pour le classement alphabétique (« das Haus » est rangé à H), propres à chaque langue.
  const ARTICLES_PAR_LANGUE = {
    anglais: /^(the |to )/, allemand: /^(der |die |das )/, espagnol: /^(el |la |los |las )/,
    italien: /^(il |lo |la |l'|i |gli |le )/, neerlandais: /^(de |het |een )/,
  };
  let ARTICLES = /^(?!)/;

  // Minuscules, sans accents ni tons, ponctuation ignorée.
  function normaliser(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,!?;:¡¿«»"()…。、！？，]/g, "").replace(/\s+/g, " ").trim();
  }

  // Clés de fusion : « la casa » et « casa » désignent le même mot.
  function cles(texte) {
    const n = normaliser(texte), sans = n.replace(ARTICLES, "");
    return sans && sans !== n ? [n, sans] : [n];
  }

  function charger(langueId) {
    if (Cours.obtenirDictionnaire(langueId)) return Promise.resolve();
    if (!chargements[langueId]) {
      chargements[langueId] = App.chargeur.chargerScript("cours/" + langueId + "/dictionnaire.js")
        .catch((e) => { delete chargements[langueId]; throw e; });
    }
    return chargements[langueId];
  }

  // Liste unique : entrées de base, enrichies par les leçons ; mots des leçons absents de la base ajoutés.
  function construire(langueId) {
    ARTICLES = ARTICLES_PAR_LANGUE[langueId] || /^(?!)/;
    const parcours = App.parcours();
    const titres = {};
    for (const l of App.progression.ordreGlobal(parcours)) titres[l.id] = l.titre;
    const entrees = [];
    const parCle = {};
    const exacts = {}; // « mot|traduction » : pour rattacher chaque homonyme (bat : chauve-souris / batte) à la bonne entrée
    for (const [mot, fr, nature, rom] of Cours.obtenirDictionnaire(langueId) || []) {
      const e = { mot, fr, nature, rom: rom || null };
      entrees.push(e);
      exacts[mot + "|" + fr] = e;
      for (const v of variantes(mot)) for (const k of cles(v)) parCle[k] = parCle[k] || e;
    }
    for (const v of Object.values(App.vocabulaire())) {
      let e = exacts[v.en + "|" + v.fr] || variantes(v.en).flatMap(cles).map((k) => parCle[k]).find(Boolean);
      if (!e) {
        e = { mot: v.en, fr: v.fr, nature: null, rom: v.rom || null };
        entrees.push(e);
        for (const x of variantes(v.en)) for (const k of cles(x)) parCle[k] = parCle[k] || e;
      } else if (e.fr !== v.fr && !normaliser(e.fr).includes(normaliser(v.fr))) {
        e.frLecon = v.fr;
      }
      if (!e.lecon) Object.assign(e, { lecon: v.leconId, titreLecon: titres[v.leconId], note: v.note, exemple: v.exemple });
    }
    for (const e of entrees) {
      e.tri = normaliser(e.rom || e.mot).replace(ARTICLES, "").replace(/^[^a-z0-9]+/, "");
      e.recherche = [normaliser(e.mot), normaliser(e.rom), normaliser(e.fr), normaliser(e.frLecon)];
      e.rechercheCompacte = normaliser(e.rom).replace(/[\s-]/g, "");
    }
    entrees.sort((a, b) => a.tri.localeCompare(b.tri, "fr"));
    return entrees;
  }

  // Score de pertinence (plus petit = meilleur), ou null si pas de correspondance.
  function score(e, q) {
    const [mot, rom, fr, frL] = e.recherche;
    const q2 = q.replace(/[\s-]/g, "");
    const motSans = mot.replace(ARTICLES, "");
    if (mot === q || motSans === q || rom === q || e.rechercheCompacte === q2) return 0;
    if (variantes(e.fr).some((f) => normaliser(f) === q)) return 1;
    if (mot.startsWith(q) || motSans.startsWith(q) || rom.startsWith(q) || (q2 && e.rechercheCompacte.startsWith(q2))) return 2;
    if (fr.startsWith(q) || frL.startsWith(q) || new RegExp("(^|[ /(])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(fr)) return 3;
    if (mot.includes(q) || rom.includes(q) || (q2 && e.rechercheCompacte.includes(q2))) return 4;
    if (fr.includes(q) || frL.includes(q)) return 5;
    return null;
  }

  function ligne(e) {
    // Japonais « 日 / ひ » : on fait lire les kana (la lecture du kanji seul est ambiguë).
    const vs = variantes(e.mot);
    const ecoute = vs.find((v) => App.audio.fichier(v)) ||
      (vs.length > 1 && /[\u4e00-\u9fff]/.test(vs[0]) && /^[\u3040-\u30ff]+$/.test(vs[1]) ? vs[1] : vs[0]);
    const enfants = [
      el("div", { class: "ligne" },
        el("span", { class: "dico-mot" }, App.cible(e.mot, e.rom)),
        e.nature ? el("span", { class: "nature " + e.nature }, NATURES[e.nature] || e.nature) : null,
        e.lecon ? el("span", { class: "vu", title: "Mot vu dans une leçon" }, "leçon") : null,
        App.audio.bouton(ecoute, "petit")),
      el("p", { class: "trad" }, e.fr + (e.frLecon ? " · " + e.frLecon : "")),
    ];
    if (e.lecon && (e.note || e.exemple || e.titreLecon)) {
      enfants.push(el("details", {},
        el("summary", {}, "Détails"),
        e.note ? el("p", {}, e.note) : null,
        e.exemple ? el("p", {}, el("span", { class: "ex-cible" }, App.cible(e.exemple.en, e.exemple.rom)), " — ", e.exemple.fr) : null,
        e.titreLecon ? el("p", {}, "Leçon : ", el("a", { href: "#/lecon/" + encodeURIComponent(e.lecon) }, e.titreLecon)) : null));
    }
    return el("div", { class: "mot-dico" }, enfants);
  }

  App.vues.dictionnaire = {
    async afficher(c) {
      const langue = App.langue();
      c.className = App.couleurLecon();
      c.append(el("h1", {}, "Dictionnaire " + langue.nom.toLowerCase() + " → français"));
      const attente = el("p", { class: "chargement" }, "Chargement…");
      c.append(attente);
      try { await charger(langue.id); }
      catch (e) { /* pas de liste de base : on garde au moins le vocabulaire des leçons */ }
      attente.remove();
      if (App.langue().id !== langue.id || !c.isConnected) return;

      const entrees = construire(langue.id);
      let filtre = "tous";
      const champ = el("input", {
        class: "saisie", type: "search", placeholder: "Chercher en " + langue.nom.toLowerCase() + " ou en français",
        "aria-label": "Chercher un mot", autocomplete: "off", autocorrect: "off", autocapitalize: "off", spellcheck: "false", enterkeyhint: "search",
      });
      const compte = el("span", { class: "dico-compte" });
      const choix = el("div", { class: "choix" });
      const liste = el("div", {});

      function majChoix() {
        choix.innerHTML = "";
        for (const [nom, v] of [["Tous", "tous"], ["Leçons", "lecons"], ["Familier", "familier"], ["Sigles", "sigles"]]) {
          choix.append(el("button", { type: "button", class: filtre === v ? "actif" : "", onclick: () => { filtre = v; majChoix(); afficherListe(); } }, nom));
        }
      }

      // Affichage par tranches : on n'insère que ce qui est proche de l'écran (liste de plus de 5 000 mots).
      const TRANCHE = 120;
      let res = [], rendus = 0, groupe = false, lettre = null, bloc = null;
      const suite = el("div", { class: "dico-suite" });
      const observateur = "IntersectionObserver" in window
        ? new IntersectionObserver((xs) => { if (xs.some((x) => x.isIntersecting)) afficherTranche(); }, { rootMargin: "800px" })
        : null;

      function afficherTranche() {
        const fin = Math.min(res.length, rendus + TRANCHE);
        for (; rendus < fin; rendus++) {
          const e = res[rendus];
          if (groupe) {
            const l = (e.tri[0] || "#").toUpperCase();
            if (l !== lettre) {
              lettre = l;
              bloc = el("div", { class: "dico-liste" });
              liste.append(el("h2", { class: "dico-lettre" }, l), bloc);
            }
          }
          bloc.append(ligne(e));
        }
        suite.remove();
        if (rendus < res.length) {
          suite.replaceChildren(el("button", { type: "button", class: "dico-plus", onclick: afficherTranche }, "Afficher plus (" + (res.length - rendus) + ")"));
          liste.append(suite);
        }
      }

      function afficherListe() {
        const q = normaliser(champ.value);
        res = entrees.filter(FILTRES[filtre]);
        if (q) {
          res = res.map((e) => [e, score(e, q)]).filter(([, s]) => s != null)
            .sort((a, b) => a[1] - b[1] || a[0].tri.localeCompare(b[0].tri, "fr")).map(([e]) => e);
        }
        compte.textContent = res.length + (res.length > 1 ? " mots" : " mot");
        liste.innerHTML = "";
        rendus = 0; lettre = null;
        if (!res.length) {
          liste.append(el("p", { class: "dico-vide" }, q ? "Aucun mot ne correspond à « " + champ.value.trim() + " »." : "Aucun mot pour l'instant."));
          return;
        }
        // Sans recherche : groupé par lettre ; avec recherche : par pertinence.
        groupe = !q;
        if (!groupe) { bloc = el("div", { class: "dico-liste" }); liste.append(bloc); }
        afficherTranche();
      }

      if (observateur) observateur.observe(suite);
      champ.addEventListener("input", afficherListe);
      champ.addEventListener("keydown", (e) => { if (e.key === "Enter") champ.blur(); });
      majChoix();
      c.append(el("div", { class: "dico-outils" }, champ, el("div", { class: "dico-filtres" }, choix, compte)), liste);
      afficherListe();
    },
  };
})();
