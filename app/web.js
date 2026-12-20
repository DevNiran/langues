// Version web (iPhone, iPad, navigateur) : mode hors ligne, installation sur l'écran d'accueil,
// mises à jour. Rien de tout cela ne s'active dans l'application Windows ni en local.
(function () {
  const el = App.outils.el;
  // Sur le vrai site (https), ou en local avec ?test-web pour essayer le mode hors ligne.
  const enLigne = (location.protocol === "https:" && !/^(localhost|127\.|\[::1\])/.test(location.hostname)) || /[?&]test-web/.test(location.search);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const installee = window.navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  const CLE_ASTUCE = "langues.astuce-installation";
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

  // Encart affiché sur l'accueil de Safari (iPhone / iPad) tant que l'app n'est pas installée.
  function encart() {
    if (!enLigne || !ios || installee) return null;
    try { if (localStorage.getItem(CLE_ASTUCE)) return null; } catch (e) {}
    const bloc = el("div", { class: "installer" },
      App.ambiance.icone("telephone"),
      el("p", {}, el("strong", {}, "Installez Langues sur votre iPhone. "),
        "Touchez le bouton Partager ", el("span", { class: "partager", "aria-label": "Partager" }, App.ambiance.icone("partager")),
        " puis « Sur l'écran d'accueil ». L'app s'ouvrira en plein écran et marchera sans connexion."),
      el("button", { type: "button", "aria-label": "Fermer", onclick: () => {
        try { localStorage.setItem(CLE_ASTUCE, "1"); } catch (e) {}
        bloc.remove();
      } }, App.ambiance.icone("croix")));
    return bloc;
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
