// Fiches : la page à retenir de chaque leçon.
// - leçon écrite : sa grammaire + ses mots ;
// - leçon de vocabulaire : une règle de grammaire liée au thème (cours/<langue>/fiches.js) + ses mots.
(function () {
  const { el, markdown, aujourdhui } = App.outils;
  const TOUTES = ["noms", "pluriel", "adjectifs", "present", "passe", "futur", "questions", "pronoms", "nombres", "temps", "lieux", "registre"];
  const GRAMMAIRE = TOUTES.slice(0, -1);

  // Thème de l'unité → règles qui vont avec (le premier motif trouvé gagne).
  const THEMES = [
    [/^Pronoms/, ["pronoms"]],
    [/^Questions/, ["questions"]],
    [/^Nombres/, ["nombres"]],
    [/^Le temps/, ["temps", "passe", "futur"]],
    [/^Verbes/, ["present", "passe", "futur"]],
    [/^(Adjectifs|Couleurs|Émotions)/, ["adjectifs"]],
    [/^(Mots outils|Liaisons)/, ["lieux", "temps", "pronoms", "questions"]],
    [/^(Langage familier|Argot|Gros mots|Interjections)/, ["registre"]],
    [/^(Salutations|Phrases utiles)/, ["questions", "pronoms", "present", "futur"]],
    [/^(Lieux|La ville|Ville|Voyage)/, ["lieux", "questions", "futur"]],
    [/^Achats/, ["nombres", "questions"]],
    [/^(Vocabulaire|Courant)/, GRAMMAIRE],
    [/^/, ["noms", "pluriel", "adjectifs"]],
  ];

  let cache = null; // { langue, themeDe: { idLecon: cle }, uniteDe: { idLecon: { titre, niveau } } }
  function index() {
    const langue = App.langue().id;
    if (cache && cache.langue === langue) return cache;
    cache = { langue, themeDe: {}, uniteDe: {} };
    const rang = {}; // les parties d'un même thème enchaînent les règles sans repartir du début
    for (const niv of App.parcours().niveaux) for (const u of niv.unites) {
      const nom = u.titre.replace(/^\d+\.\s*/, "").replace(/ · partie \d+$/, "");
      const i = THEMES.findIndex(([m]) => m.test(nom));
      for (const l of u.lecons) {
        cache.uniteDe[l.id] = { titre: u.titre.replace(/^\d+\.\s*/, ""), niveau: niv.id };
        if (!l.libre) continue;
        const cles = THEMES[i][1];
        const n = rang[i] = (rang[i] == null ? -1 : rang[i]) + 1;
        cache.themeDe[l.id] = cles[n % cles.length];
      }
    }
    return cache;
  }

  // Règle d'un thème : { titre, texte }, ou null si elle n'existe pas dans cette langue.
  function regle(cle) {
    const brut = Cours.obtenirFiches(App.langue().id)[cle];
    if (!brut) return null;
    const fin = brut.indexOf("\n");
    return { titre: brut.slice(0, fin).replace(/^#\s*/, ""), texte: brut.slice(fin + 1) };
  }

  function marquer(id) {
    if (App.etat.fiches[id]) return;
    App.etat.fiches[id] = aujourdhui();
    App.enregistrer();
  }

  // Leçons dont la fiche a été vue, dans l'ordre du parcours. Une leçon déjà faite avant l'arrivée des fiches compte aussi.
  function vues() {
    const { fiches, lecons } = App.etat;
    const existe = App.leconExiste();
    return App.progression.ordreGlobal(App.parcours())
      .filter((l) => (fiches[l.id] || (lecons[l.id] && lecons[l.id].tentatives)) && existe(l.id));
  }

  // Texte de grammaire dont chaque passage dans la langue apprise se lit d'un geste.
  function grammaire(texte, avecRom) {
    const bloc = el("div", { class: "grammaire", html: markdown(texte) });
    const masquee = App.etat.reglages.romanisation === false;
    bloc.querySelectorAll("em").forEach((em) => {
      const dit = em.textContent.replace(/\s*(→|\/|\+|=)\s*/g, ", ");
      if (!App.audio.peutDire(dit)) { em.classList.add("muette"); return; }
      em.classList.add("parlable");
      em.title = "Toucher pour écouter";
      em.onclick = () => App.audio.parler(dit);
      if (avecRom && !masquee && App.langue().translit) {
        const rom = App.rom(em.textContent);
        if (rom) em.after(el("span", { class: "rom-ligne" }, " (" + rom + ")"));
      }
    });
    // Toute la carte d'une lettre se touche, pas seulement le mot.
    bloc.querySelectorAll(".carte-lettre").forEach((carte) => {
      carte.onclick = (e) => { if (e.target.tagName !== "EM") (carte.querySelector("em").onclick || (() => {}))(); };
    });
    return bloc;
  }

  // Mots de la leçon ; le français peut être caché pour s'interroger.
  function mots(vocab) {
    const bloc = el("div", { class: "fiche-mots" });
    const bouton = el("button", { type: "button", onclick: () => {
      const cache = bloc.classList.toggle("cache");
      bloc.querySelectorAll(".sens").forEach((s) => s.classList.remove("vu"));
      bouton.textContent = cache ? "Montrer le français" : "Cacher le français";
    } }, "Cacher le français");
    bloc.append(el("div", { class: "tete" }, el("h3", {}, "Les mots"), bouton),
      el("ul", {}, vocab.map((v) => el("li", {},
        el("span", { class: "fiche-mot" }, App.cible(v.en, v.rom)),
        el("span", { class: "sens", onclick: (e) => e.currentTarget.classList.toggle("vu") }, v.fr),
        App.audio.bouton(v.en.split(" / ")[0], "petit")))));
    return bloc;
  }

  function rendreRegle(cle) {
    const r = regle(cle);
    return r ? el("div", { class: "fiche-lecture" }, el("h2", { class: "titre-fiche" }, r.titre), grammaire(r.texte, true)) : null;
  }

  // Fiche complète d'une leçon.
  // Étapes d'une longue fiche (séparées par « --- »), à montrer une par une pendant la leçon.
  function etapes(lecon) { return String(lecon.grammaire || "").split(/\n---\n/); }
  function rendreEtape(lecon, n) {
    const liste = etapes(lecon);
    return el("div", { class: "fiche-lecture fiche-alphabet" }, grammaire(liste[n]), n === liste.length - 1 ? App.tracer.bouton(lecon) : null);
  }

  function rendre(lecon) {
    return el("div", { class: "fiche-lecture" + (lecon.ficheDabord ? " fiche-alphabet" : "") },
      App.tracer.bouton(lecon),
      lecon.grammaire ? grammaire(lecon.grammaire) : rendreRegle(index().themeDe[lecon.id]),
      mots(lecon.vocabulaire));
  }

  App.fiches = { TOUTES, index, regle, marquer, vues, rendre, etapes, rendreEtape, rendreRegle };
})();
