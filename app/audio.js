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

  // Qualité d'une voix système. iPhone / Mac : « Premium » > « Améliorée » > standard ;
  // les voix fantaisie (Albert, Bulles…) et les voix « Eloquence » (Grand-mère, Rocko…) sont écartées.
  const FANTAISIE = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|junior|ralph|fred|kathy)\b/i;
  function qualite(v) {
    const id = (v.voiceURI || "") + " " + v.name;
    if (/eloquence|speech\.synthesis\.voice/i.test(id) || FANTAISIE.test(v.name)) return -1;
    if (/premium/i.test(id)) return 4;
    if (/enhanced|am[ée]lior|natural|neural|online/i.test(id)) return 3;
    if (/siri/i.test(id)) return 2;
    return 1;
  }
  function deLaLangue(v) {
    const prefixe = codeVoix.split("-")[0];
    return v.lang && v.lang.replace("_", "-").toLowerCase().startsWith(prefixe);
  }
  // Voix de la langue du cours, de la meilleure à la moins bonne (l'accent du cours départage).
  function liste() {
    rafraichir();
    const accent = (v) => (v.lang.replace("_", "-") === codeVoix ? 0.5 : 0);
    return voix.filter((v) => deLaLangue(v) && qualite(v) >= 0)
      .sort((a, b) => (qualite(b) + accent(b)) - (qualite(a) + accent(a)) || a.name.localeCompare(b.name));
  }
  // Voix choisie dans les réglages, sinon la meilleure disponible.
  function choisirVoix() {
    const choix = App.etat && App.etat.reglages.voix && App.etat.reglages.voix[langueId];
    const l = liste();
    return (choix && l.find((v) => v.voiceURI === choix)) || l[0] || voix.find(deLaLangue);
  }

  // iPhone / iPad : iOS peut cacher aux applis web une voix téléchargée. On indique alors seulement
  // la langue, sans imposer de voix, pour laisser iOS prendre celle cochée dans ses réglages.
  const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  function voixSysteme() {
    if (!IOS || (sansVoix() && !liste().length)) return false;
    const choix = App.etat && (App.etat.reglages.voix || {})[langueId];
    if (choix === "systeme") return true;
    const l = liste();
    if (choix && l.some((v) => v.voiceURI === choix)) return false;
    return !l.length || qualite(l[0]) < 3;
  }

  // Langue sans voix sur les appareils (laotien) : seuls les textes enregistrés peuvent être lus.
  function sansVoix() { return !!(App.langue && App.langue().sansVoix); }
  function peutDire(texte) { return !sansVoix() || !!fichier(texte) || liste().length > 0; }

  function enregistre() { return Object.keys(table()).length > 0; }
  function disponible() { return enregistre() || !!(window.speechSynthesis && (choisirVoix() || voixSysteme())); }

  function arreter() {
    if (enCours) { enCours.pause(); enCours = null; }
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function synthese(texte, lent) {
    if (!window.speechSynthesis) return false;
    const systeme = voixSysteme(), v = systeme ? null : choisirVoix();
    if (!systeme && !v) return false;
    const u = new SpeechSynthesisUtterance(texte);
    if (v) u.voice = v;
    u.lang = v ? v.lang : codeVoix; u.rate = lent ? 0.6 : 0.9; u.volume = 1;
    window.speechSynthesis.speak(u);
    return true;
  }

  // options.lent : lecture ralentie (même voix, même hauteur).
  function parler(texte, options) {
    const lent = !!(options && options.lent);
    arreter();
    // Réglage « Voix de l'appareil » : la voix choisie passe avant les enregistrements.
    const appareil = App.etat && (App.etat.reglages.sourceVoix || {})[langueId] === "appareil";
    if (appareil && synthese(texte, lent)) return true;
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
    if (!peutDire(texte)) return App.outils.el("span", { hidden: "" });
    return App.outils.el("button", {
      class: "audio" + (classe ? " " + classe : ""), type: "button",
      title: "Écouter (cliquer encore : plus lentement)", "aria-label": "Écouter",
      onclick: (e) => { e.preventDefault(); if (!jouer(texte)) indisponible(e.currentTarget); },
    }, App.ambiance.icone("son"));
  }

  // Bouton « Lentement » explicite.
  function boutonLent(texte, classe) {
    if (!peutDire(texte)) return App.outils.el("span", { hidden: "" });
    return App.outils.el("button", {
      class: "audio lent" + (classe ? " " + classe : ""), type: "button", title: "Écouter lentement", "aria-label": "Écouter lentement",
      onclick: (e) => { e.preventDefault(); dernier = { texte, quand: Date.now(), lent: true }; if (!parler(texte, { lent: true })) indisponible(e.currentTarget); },
    }, App.ambiance.icone("tortue"), "Lent");
  }

  App.audio = { init, IOS, voixSysteme, synthese, liste, qualite, choisirVoix, disponible, peutDire, sansVoix, enregistre, fichier, parler, jouer, arreter, bouton, boutonLent, LENT };
})();
