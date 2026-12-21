// Démarrage, état global, en-tête et routeur.
(function () {
  const { el } = App.outils;
  const A = () => App.ambiance;

  App.enregistrer = function () {
    if (!App.stockage.sauver(App.etat)) App.avertir("La sauvegarde a échoué : votre progression n'est pas enregistrée.");
    App.majEntete();
  };

  App.avertir = function (message) {
    const b = document.getElementById("bandeau");
    b.textContent = message;
    b.hidden = !message;
  };

  App.naviguer = function (hash) { location.hash = hash; };

  App.langue = function () {
    return Cours.obtenirLangues().find((l) => l.id === App.etat.langue) || Cours.obtenirLangues()[0];
  };

  App.parcours = function () { return Cours.obtenirParcours(App.langue().id); };

  App.leconExiste = function () { return App.chargeur.leconExiste(App.langue().id); };

  // Index de tout le vocabulaire des leçons chargées : id → { en, fr, note, leconId }
  App.vocabulaire = function () {
    const index = {};
    const langue = App.langue().id;
    for (const l of App.progression.ordreGlobal(App.parcours())) {
      const def = Cours.obtenirLecon(langue, l.id);
      if (def) for (const v of def.vocabulaire || []) index[v.id] = Object.assign({ leconId: l.id }, v);
    }
    return index;
  };

  // Romanisation (japonais, coréen, chinois, thaï) : texte → transcription en lettres latines.
  // Sources : vocabulaire[].rom, exemple.rom, et la table « romanisation » de chaque leçon.
  let indexRom = null;
  App.rom = function (texte) {
    if (texte == null) return null;
    if (!indexRom) {
      indexRom = {};
      const cle = App.textesAudio.cle, v2 = App.outils.variantes;
      const ajouter = (t, r) => {
        if (!t || !r) return;
        const ts = v2(t), rs = v2(r);
        if (!indexRom[cle(t)]) indexRom[cle(t)] = r;
        ts.forEach((x, i) => { if (rs[i] && !indexRom[cle(x)]) indexRom[cle(x)] = rs[i]; });
      };
      const langue = App.langue().id;
      for (const l of App.progression.ordreGlobal(App.parcours())) {
        const def = Cours.obtenirLecon(langue, l.id);
        if (!def) continue;
        for (const v of def.vocabulaire || []) { ajouter(v.en, v.rom); if (v.exemple) ajouter(v.exemple.en, v.exemple.rom); }
        for (const [t, r] of Object.entries(def.romanisation || {})) ajouter(t, r);
      }
    }
    const r = indexRom[App.textesAudio.cle(texte)];
    if (r) return r;
    // Russe : translittération automatique de tout texte cyrillique.
    if (App.langue().translit === "cyrillique" && /[а-яё]/i.test(texte)) return App.outils.cyrillique(texte);
    return null;
  };
  // Texte de la langue apprise, avec sa romanisation en dessous s'il en a une.
  App.cible = function (texte, rom) {
    if (App.etat && App.etat.reglages.romanisation === false) return texte;
    rom = rom || App.rom(texte);
    return rom ? el("span", { class: "cible" }, el("span", { class: "cible-texte" }, texte), el("small", { class: "rom" }, rom)) : texte;
  };

  // Chaque langue a sa couleur, partout dans l'app (classe u-*).
  App.couleurLecon = function () { return "u-" + App.langue().couleur; };

  // Ajoute des points au jour courant et célèbre l'objectif une fois par jour.
  App.gagner = function (champ) {
    const auj = App.outils.aujourdhui();
    let j = App.etat.historique.find((h) => h.date === auj);
    if (!j) { j = { date: auj, revues: 0, justes: 0, lecons: 0 }; App.etat.historique.push(j); }
    j[champ] = (j[champ] || 0) + 1;
    const obj = App.motivation.objectif(App.etat);
    if (App.motivation.points(j) >= obj && App.etat.objectifCelebre !== auj) {
      App.etat.objectifCelebre = auj;
      const serie = App.motivation.serie(App.etat.historique, obj, auj);
      setTimeout(() => {
        A().sons.fin();
        A().confettis();
        A().toast("Objectif du jour atteint ! Série : " + serie + (serie > 1 ? " jours" : " jour"), "flamme");
      }, 400);
    }
    return j;
  };
  App.enregistrerJour = App.gagner;

  const mqSombre = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  App.appliquerTheme = function () {
    const t = A().themeEffectif(App.etat.reglages.theme, mqSombre && mqSombre.matches);
    document.documentElement.dataset.theme = t;
    const b = document.getElementById("bascule-theme");
    if (b) { b.innerHTML = ""; b.append(A().icone(t === "sombre" ? "soleil" : "lune")); b.title = t === "sombre" ? "Passer en mode clair" : "Passer en mode sombre"; }
    const meta = document.getElementById("couleur-theme");
    if (meta) meta.content = t === "sombre" ? "#121117" : "#f6f4ef";
  };
  App.basculerTheme = function () {
    const actuel = document.documentElement.dataset.theme;
    App.etat.reglages.theme = actuel === "sombre" ? "clair" : "sombre";
    App.enregistrer();
    App.appliquerTheme();
  };

  App.majEntete = function () {
    const c = document.getElementById("compteurs");
    if (!c || !App.etat) return;
    const obj = App.motivation.objectif(App.etat);
    const pts = App.motivation.pointsAujourdhui(App.etat);
    const serie = App.motivation.serie(App.etat.historique, obj, App.outils.aujourdhui());
    c.innerHTML = "";
    c.append(
      el("span", { class: "pastille serie" + (serie ? "" : " eteinte"), title: "Série : jours d'affilée avec l'objectif atteint" }, A().icone("flamme"), String(serie)),
      el("span", { class: "pastille points" + (pts >= obj ? " atteint" : ""), title: "Points aujourd'hui / objectif" }, A().icone("cible"), Math.min(pts, 999) + "/" + obj));
    // Pastille sur l'onglet Réviser : nombre de cartes dues.
    let dues = 0;
    try { dues = App.revisionsDuJour ? App.revisionsDuJour().length : 0; } catch (e) { dues = 0; }
    document.querySelectorAll('[data-route="revision"] .badge').forEach((b) => { b.textContent = dues > 99 ? "99+" : String(dues); b.hidden = !dues; });
  };

  const ONGLETS = [
    ["accueil", "#/", "maison", "Apprendre"],
    ["revision", "#/revision", "cartes", "Réviser"],
    ["dictionnaire", "#/dictionnaire", "livre", "Dico"],
    ["stats", "#/stats", "graphe", "Progrès"],
    ["langues", "#/langues", "globe", "Langues"],
  ];
  function construireOnglets() {
    for (const id of ["nav", "barre-onglets"]) {
      const nav = document.getElementById(id);
      nav.innerHTML = "";
      for (const [route, href, ico, nom] of ONGLETS) {
        if (id === "nav" && route === "langues") continue; // sur grand écran, le bouton de langue suffit
        nav.append(el("a", { href, "data-route": route },
          el("span", { class: "ico-onglet" }, A().icone(ico), route === "revision" ? el("span", { class: "badge", hidden: true }) : null),
          el("span", { class: "txt" }, nom)));
      }
    }
  }

  function route() {
    const conteneur = document.getElementById("vue");
    const morceaux = (location.hash || "#/").slice(2).split("/");
    const nom = morceaux[0] || "accueil";
    const vues = { accueil: "accueil", lecon: "lecon", revision: "revision", stats: "stats", langues: "langues", dictionnaire: "dictionnaire", fiches: "fiches" };
    const cle = vues[nom] || "accueil";
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    conteneur.innerHTML = "";
    conteneur.className = "";
    document.onkeydown = null;
    window.scrollTo(0, 0);
    document.querySelectorAll("#nav a, #barre-onglets a").forEach((a) => a.classList.toggle("actif", a.dataset.route === (cle === "fiches" ? "accueil" : cle)));
    // Leçons et révisions en plein écran : pas d'onglets pour ne pas distraire.
    document.body.dataset.vue = cle;
    document.body.classList.toggle("concentre", cle === "lecon" || cle === "revision");
    App.majEntete();
    App.vues[cle].afficher(conteneur, { id: morceaux[1] ? decodeURIComponent(morceaux[1]) : null });
  }

  async function demarrer() {
    document.getElementById("logo").append(A().icone("bulles"));
    construireOnglets();
    const { etat, avertissement } = App.stockage.charger();
    App.etat = etat;
    if (avertissement) App.avertir(avertissement);
    App.appliquerTheme();
    document.getElementById("bascule-theme").onclick = App.basculerTheme;
    if (mqSombre) mqSombre.addEventListener("change", () => { if (App.etat.reglages.theme === "auto") App.appliquerTheme(); });
    const langue = App.langue();
    document.body.classList.add("u-" + langue.couleur);
    const choix = document.getElementById("choix-langue");
    choix.append(el("span", { class: "pastille-langue u-" + langue.couleur }, langue.code), el("span", { class: "txt" }, langue.nom), A().icone("bas"));
    document.documentElement.lang = "fr";
    try { await App.chargeur.chargerScript("cours/" + langue.id + "/parcours.js"); }
    catch (e) { document.getElementById("vue").append(el("p", { class: "erreur" }, "Impossible de charger le parcours : " + e.message)); return; }
    const enregistrements = Promise.all(["index.js", "dico.js"].map((f) =>
      App.chargeur.chargerScript("cours/" + langue.id + "/audio/" + f).catch(() => null)));
    const fiches = App.chargeur.chargerScript("cours/" + langue.id + "/fiches.js").catch(() => null);
    await Promise.all([App.chargeur.chargerTout(langue.id), enregistrements, fiches]);
    await App.audio.init(langue.codeVoix, langue.id);
    window.addEventListener("hashchange", route);
    route();
  }

  window.addEventListener("DOMContentLoaded", demarrer);
})();
