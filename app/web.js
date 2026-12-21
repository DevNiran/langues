// Version web (iPhone, iPad, navigateur) : mode hors ligne, installation sur l'écran d'accueil,
// mises à jour. Rien de tout cela ne s'active dans l'application Windows ni en local.
(function () {
  const el = App.outils.el;
  // Sur le vrai site (https), ou en local avec ?test-web pour essayer le mode hors ligne.
  const enLigne = (location.protocol === "https:" && !/^(localhost|127\.|\[::1\])/.test(location.hostname)) || /[?&]test-web/.test(location.search);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const installee = window.navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  const CLE_ENCART = "langues.encart-ferme"; // fermé pour cette visite seulement
  const CLE_MAJ = "langues.vient-de-se-mettre-a-jour";
  const INTERVALLE_VERIF = 60 * 1000; // au plus une vérification par minute
  let pastille = null, aRecharger = false, enregistrement = null, derniereVerif = 0;

  function afficherProgression(pc, maj) {
    if (!pastille) {
      pastille = el("div", { class: "telechargement", role: "status" });
      document.body.append(pastille);
    }
    pastille.textContent = (maj ? "Mise à jour… " : "Préparation du mode hors ligne… ") + pc + " %";
    if (pc >= 100) setTimeout(() => { pastille && pastille.remove(); pastille = null; }, 600);
  }

  // Recharge sur la nouvelle version, sauf au milieu d'une leçon ou d'une révision.
  function rechargerSiPossible() {
    if (!aRecharger || document.body.classList.contains("concentre")) return;
    try { sessionStorage.setItem(CLE_MAJ, "1"); } catch (e) {}
    location.reload();
  }

  // Demande au navigateur s'il existe une nouvelle version (sw.js a changé sur le site).
  function verifierMaj(forcer) {
    if (!enregistrement || !navigator.onLine) return;
    if (!forcer && Date.now() - derniereVerif < INTERVALLE_VERIF) return;
    derniereVerif = Date.now();
    enregistrement.update().catch(() => {});
  }

  function enregistrer() {
    if (!enLigne || !("serviceWorker" in navigator)) return;
    let avait = !!navigator.serviceWorker.controller; // une version était déjà installée
    navigator.serviceWorker.addEventListener("message", (e) => {
      const m = e.data || {};
      if (m.type === "progression") afficherProgression(m.pc, !m.premiere);
      if (m.type === "pret") {
        if (!avait) {
          avait = true; // les prochaines fois, ce sera une mise à jour
          App.ambiance.toast("Prêt hors ligne : tout le cours fonctionne sans connexion", "coche");
        } else {
          // Nouvelle version : on recharge dès que l'on revient à l'accueil (jamais au milieu d'une leçon).
          aRecharger = true;
          rechargerSiPossible();
        }
      }
    });
    // Après le changement d'écran (le routeur doit d'abord quitter le mode leçon).
    window.addEventListener("hashchange", () => setTimeout(rechargerSiPossible, 0));
    // updateViaCache « none » : sw.js est toujours redemandé au site, jamais pris dans le cache du navigateur.
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((r) => {
      enregistrement = r;
      verifierMaj(true); // au lancement
    }).catch(() => {});
    // L'app de l'écran d'accueil reste en mémoire : on vérifie aussi à chaque retour au premier plan.
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { verifierMaj(); rechargerSiPossible(); } });
    window.addEventListener("pageshow", (e) => { if (e.persisted) verifierMaj(true); });
    window.addEventListener("focus", () => verifierMaj());
    window.addEventListener("online", () => verifierMaj(true));
    // Demande au navigateur de ne pas effacer la progression pour faire de la place.
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  }

  // --- Installation sur l'écran d'accueil (visible sur le site, jamais dans l'app installée) ---
  // Android / ordinateur (Chrome, Edge, Samsung) : le navigateur fournit une vraie demande d'installation.
  // iPhone / iPad : Apple ne permet à aucun site de le faire, on montre donc les gestes un par un.
  const androidManuel = /Android/.test(navigator.userAgent) && /Firefox/.test(navigator.userAgent);
  const autreNavigateurIos = ios && /CriOS|FxiOS|EdgiOS|OPiOS|OPT\//.test(navigator.userAgent);
  let demande = null, placeEncart = null, faite = false;

  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); demande = e; remplirEncart(); });
  window.addEventListener("appinstalled", () => {
    demande = null; faite = true; remplirEncart();
    App.ambiance.toast("Langues est installée : ouvrez-la depuis son icône", "coche");
  });

  async function installer() {
    if (!demande) return ouvrirGuide();
    const d = demande;
    demande = null; // une demande ne sert qu'une fois
    try { await d.prompt(); await d.userChoice; } catch (e) {}
    remplirEncart();
  }

  function ouvrirGuide() {
    const ico = (nom) => el("span", { class: "partager" }, App.ambiance.icone(nom));
    const etapes = androidManuel ? [
      ["Ouvrez le menu ", el("strong", {}, "⋮"), " du navigateur."],
      ["Touchez ", el("strong", {}, "Installer"), " ou ", el("strong", {}, "Ajouter à l'écran d'accueil"), "."],
      ["Confirmez : l'icône apparaît avec vos autres apps."],
    ] : [
      autreNavigateurIos
        ? ["Touchez le bouton Partager ", ico("partager"), ", près de l'adresse du site."]
        : ["Touchez le bouton Partager ", ico("partager"), ". Si vous ne le voyez pas, touchez d'abord ", el("strong", {}, "•••"), " près de l'adresse."],
      ["Faites défiler, puis touchez ", el("strong", {}, "Sur l'écran d'accueil"), ". S'il n'y est pas, touchez d'abord ", el("strong", {}, "En voir plus"), "."],
      ["Touchez ", el("strong", {}, "Ajouter"), " en haut à droite."],
    ];
    const commence = ios && App.etat && [App.etat, ...Object.values(App.etat.langues || {})].some((p) => p && Object.keys(p.lecons || {}).length);
    const d = el("dialog", { class: "guide-installation", "aria-labelledby": "titre-guide" },
      el("h2", { id: "titre-guide" }, "Installer Langues"),
      el("ol", {}, etapes.map((e) => el("li", {}, el("div", {}, e)))),
      commence ? el("p", { class: "note" }, "L'app installée démarre avec une progression vide. Pour garder la vôtre, exportez-la ici depuis l'onglet Progrès, puis importez-la dans l'app.") : null,
      el("button", { type: "button", onclick: () => d.close() }, "J'ai compris"));
    d.addEventListener("close", () => d.remove());
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    document.body.append(d);
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }

  function remplirEncart() {
    if (!placeEncart) return;
    placeEncart.innerHTML = "";
    let ferme = false;
    try { ferme = sessionStorage.getItem(CLE_ENCART) === "1"; } catch (e) {}
    if (installee || faite || ferme || !(demande || ios || androidManuel)) return;
    placeEncart.append(el("div", { class: "installer" },
      App.ambiance.icone("telephone"),
      el("p", {}, el("strong", {}, "Installez l'app"), " Plein écran, et sans connexion."),
      el("button", { type: "button", class: "bouton-installer", onclick: installer }, "Installer"),
      el("button", { type: "button", class: "fermer", "aria-label": "Fermer", onclick: () => {
        try { sessionStorage.setItem(CLE_ENCART, "1"); } catch (e) {}
        placeEncart.innerHTML = "";
      } }, App.ambiance.icone("croix"))));
  }

  // Emplacement en haut de l'accueil : il se remplit quand l'installation devient possible.
  function encart() {
    if (!enLigne || installee) return null;
    placeEncart = el("div", { class: "place-installer" });
    remplirEncart();
    return placeEncart;
  }

  // Exporter un fichier : sur iPhone, la feuille de partage (Fichiers, AirDrop, mail…) ; ailleurs, un téléchargement.
  async function partagerFichier(nom, texte) {
    const fichier = typeof File === "function" ? new File([texte], nom, { type: "application/json" }) : null;
    if (fichier && navigator.canShare && navigator.canShare({ files: [fichier] })) {
      try { await navigator.share({ files: [fichier], title: nom }); return "partage"; }
      catch (e) { if (e && e.name === "AbortError") return "annule"; }
    }
    const blob = new Blob([texte], { type: "application/json" });
    const a = el("a", { href: URL.createObjectURL(blob), download: nom });
    document.body.append(a); a.click(); a.remove();
    return "telechargement";
  }

  // Après le rechargement d'une mise à jour, on le signale discrètement.
  function annoncerMaj() {
    let vient = false;
    try { vient = sessionStorage.getItem(CLE_MAJ) === "1"; sessionStorage.removeItem(CLE_MAJ); } catch (e) {}
    if (vient) window.addEventListener("load", () => setTimeout(() => App.ambiance.toast("Langues est à jour", "coche"), 300));
  }

  App.web = { enLigne, ios, installee, enregistrer, encart, partagerFichier, verifierMaj };
  annoncerMaj();
  enregistrer();
})();
