// Prononciation : enregistrements de voix neuronale (cours/<langue>/audio/) en priorité,
// synthèse vocale de Windows en secours pour un texte non enregistré.
(function () {
  let voix = [];
  let codeVoix = "en-GB";
  let langueId = "anglais";
  let enCours = null;          // Audio en cours de lecture
  let dernier = { texte: null, quand: 0 }; // pour « re-cliquer = plus lentement »
  const LENT = 0.7;

  function rafraichir() {
    try { voix = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { voix = []; }
  }

  function init(code, langue) {
    if (code) codeVoix = code;
    if (langue) langueId = langue;
    return new Promise((resolve) => {
      if (!window.speechSynthesis) return resolve(disponible());
      rafraichir();
      if (voix.length) return resolve(disponible());
      const fin = () => { rafraichir(); resolve(disponible()); };
      window.speechSynthesis.addEventListener("voiceschanged", fin, { once: true });
      setTimeout(fin, 1000);
    });
  }

  function table() { return window.Cours && Cours.obtenirAudio ? Cours.obtenirAudio(langueId) : {}; }
  function fichier(texte) { return table()[App.textesAudio.cle(texte)] || null; }

  // Meilleure voix système : voix « naturelles » d'abord, puis l'accent du cours, puis n'importe quel anglais.
  function choisirVoix() {
    const prefixe = codeVoix.split("-")[0];
    const de = (v) => v.lang && v.lang.replace("_", "-").toLowerCase().startsWith(prefixe);
    const naturelle = (v) => /natural|neural|online/i.test(v.name);
    return voix.find((v) => de(v) && naturelle(v) && v.lang === codeVoix) ||
      voix.find((v) => de(v) && naturelle(v)) ||
      voix.find((v) => v.lang === codeVoix) ||
      voix.find(de);
  }

  function enregistre() { return Object.keys(table()).length > 0; }
  function disponible() { return enregistre() || !!(window.speechSynthesis && choisirVoix()); }

  function arreter() {
    if (enCours) { enCours.pause(); enCours = null; }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function synthese(texte, lent) {
    const v = choisirVoix();
    if (!v) return false;
    const u = new SpeechSynthesisUtterance(texte);
    u.voice = v; u.lang = v.lang; u.rate = lent ? 0.6 : 0.85; u.volume = 1;
    window.speechSynthesis.speak(u);
    return true;
  }

  // options.lent : lecture ralentie (même voix, même hauteur).
  function parler(texte, options) {
    const lent = !!(options && options.lent);
    arreter();
    const f = fichier(texte);
    if (f) {
      const a = new Audio(App.chargeur.base + "cours/" + langueId + "/audio/" + f);
      a.preservesPitch = true;
      a.playbackRate = lent ? LENT : 1;
      a.volume = 1;
      enCours = a;
      a.play().catch(() => { if (enCours === a) synthese(texte, lent); });
      return true;
    }
    return synthese(texte, lent);
  }

  // Lecture d'un bouton : un second clic rapproché sur le même texte rejoue plus lentement.
  function jouer(texte) {
    const maintenant = Date.now();
    const lent = dernier.texte === texte && maintenant - dernier.quand < 4000 && !dernier.lent;
    dernier = { texte, quand: maintenant, lent };
    return parler(texte, { lent });
  }

  function indisponible(b) {
    b.textContent = "Voix " + (App.langue ? App.langue() : { dans: "en anglais", voix: "anglaise" }).voix + " indisponible";
    b.classList.add("indispo");
    b.disabled = true;
  }

  // Bouton haut-parleur réutilisable.
  function bouton(texte, classe) {
    return App.outils.el("button", {
      class: "audio" + (classe ? " " + classe : ""), type: "button",
      title: "Écouter (cliquer encore : plus lentement)", "aria-label": "Écouter",
      onclick: (e) => { e.preventDefault(); if (!jouer(texte)) indisponible(e.currentTarget); },
    }, App.ambiance.icone("son"));
  }

  // Bouton « Lentement » explicite.
  function boutonLent(texte, classe) {
    return App.outils.el("button", {
      class: "audio lent" + (classe ? " " + classe : ""), type: "button", title: "Écouter lentement", "aria-label": "Écouter lentement",
      onclick: (e) => { e.preventDefault(); dernier = { texte, quand: Date.now(), lent: true }; if (!parler(texte, { lent: true })) indisponible(e.currentTarget); },
    }, App.ambiance.icone("tortue"), "Lent");
  }

  App.audio = { init, disponible, enregistre, fichier, parler, jouer, arreter, bouton, boutonLent, LENT };
})();
