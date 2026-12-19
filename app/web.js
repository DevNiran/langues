// Version web (iPhone, iPad, navigateur) : mode hors ligne, installation sur l'écran d'accueil,
// mises à jour. Rien de tout cela ne s'active dans l'application Windows ni en local.
(function () {
  const el = App.outils.el;
  // Sur le vrai site (https), ou en local avec ?test-web pour essayer le mode hors ligne.
  const enLigne = (location.protocol === "https:" && !/^(localhost|127\.|\[::1\])/.test(location.hostname)) || /[?&]test-web/.test(location.search);
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const installee = window.navigator.standalone === true || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  const CLE_ASTUCE = "langues.astuce-installation";
  let pastille = null, aRecharger = false;

  function afficherProgression(pc) {
    if (!pastille) {
      pastille = el("div", { class: "telechargement", role: "status" });
      document.body.append(pastille);
    }
    pastille.textContent = "Préparation du mode hors ligne… " + pc + " %";
    if (pc >= 100) setTimeout(() => { pastille && pastille.remove(); pastille = null; }, 600);
  }

  function enregistrer() {
    if (!enLigne || !("serviceWorker" in navigator)) return;
    const avait = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("message", (e) => {
      const m = e.data || {};
      if (m.type === "progression" && m.premiere) afficherProgression(m.pc);
      if (m.type === "pret") {
        if (!avait) App.ambiance.toast("Prêt hors ligne : tout le cours fonctionne sans connexion", "coche");
        else {
          // Nouvelle version : on recharge dès que l'on revient à l'accueil (jamais au milieu d'une leçon).
          aRecharger = true;
          if (!document.body.classList.contains("concentre")) location.reload();
        }
      }
    });
    window.addEventListener("hashchange", () => { if (aRecharger && !document.body.classList.contains("concentre")) location.reload(); });
    navigator.serviceWorker.register("sw.js").catch(() => {});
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

  App.web = { enLigne, ios, installee, enregistrer, encart, partagerFichier };
  enregistrer();
})();
