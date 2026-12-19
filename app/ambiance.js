// Icônes, sons, notifications et célébrations.
(function () {
  const svg = (chemin, extra) => '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (extra || "") + ">" + chemin + "</svg>";
  const ICONES = {
    flamme: svg('<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.7 1.2 2.7 2 3-.8-3 0-5.5 1-8.5z"/>'),
    bas: svg('<path d="M6 9l6 6 6-6"/>', ' stroke-width="2.5"'),
    cible: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
    coche: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', ' stroke-width="3"'),
    cadenas: svg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    lecture: svg('<path d="M8 5v14l11-7z" fill="currentColor"/>'),
    son: svg('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>'),
    croix: svg('<path d="M6 6l12 12M18 6L6 18"/>', ' stroke-width="2.5"'),
    etoile: svg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
    livre: svg('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'),
    cartes: svg('<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>'),
    graphe: svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    tortue: svg('<path d="M4 15c0-4 3.5-7 8-7s7 3 7 6v1H4z"/><path d="M19 13h1.5a1.5 1.5 0 0 0 0-3H19M7 15v3M15 15v3M9 8.5l1.5 3.5h3L15 8.5"/>'),
    lune: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
    soleil: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    maison: svg('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
    sablier: svg('<path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9"/>'),
    trophee: svg('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>'),
    globe: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    bulles: svg('<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-3"/>'),
    droite: svg('<path d="M9 6l6 6-6 6"/>', ' stroke-width="2.5"'),
    telephone: svg('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'),
    partager: svg('<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>'),
    horloge: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    ampoule: svg('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>'),
  };

  function icone(nom, classe) {
    const s = document.createElement("span");
    s.className = "ico" + (classe ? " " + classe : "");
    s.innerHTML = ICONES[nom] || "";
    return s;
  }

  // --- Sons (générés, aucun fichier) ---
  let ctx = null;
  function note(freq, debut, duree, type, volume) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, ctx.currentTime + debut);
    g.gain.linearRampToValueAtTime(volume || 0.18, ctx.currentTime + debut + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + debut + duree);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + debut);
    o.stop(ctx.currentTime + debut + duree + 0.05);
  }
  function jouer(notes) {
    if (!App.etat || App.etat.reglages.son === false) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      notes.forEach((n) => note(...n));
    } catch (e) { /* pas de son disponible */ }
  }
  const sons = {
    juste: () => jouer([[659, 0, 0.12, "triangle"], [988, 0.09, 0.22, "triangle"]]),
    faux: () => jouer([[220, 0, 0.18, "square", 0.06], [185, 0.12, 0.25, "square", 0.06]]),
    fin: () => jouer([[523, 0, 0.15, "triangle"], [659, 0.12, 0.15, "triangle"], [784, 0.24, 0.15, "triangle"], [1047, 0.36, 0.4, "triangle"]]),
  };

  // --- Notification éphémère ---
  function toast(texte, nomIcone) {
    const t = document.createElement("div");
    t.className = "toast";
    if (nomIcone) t.append(icone(nomIcone));
    t.append(texte);
    document.body.append(t);
    requestAnimationFrame(() => t.classList.add("visible"));
    setTimeout(() => { t.classList.remove("visible"); setTimeout(() => t.remove(), 400); }, 3200);
  }

  // --- Confettis ---
  function confettis(conteneur) {
    const couleurs = ["#7F77DD", "#1D9E75", "#EF9F27", "#D4537E", "#378ADD", "#D85A30"];
    const zone = document.createElement("div");
    zone.className = "confettis";
    for (let i = 0; i < 70; i++) {
      const c = document.createElement("i");
      c.style.left = Math.random() * 100 + "%";
      c.style.background = couleurs[i % couleurs.length];
      c.style.animationDelay = Math.random() * 0.6 + "s";
      c.style.animationDuration = 1.8 + Math.random() * 1.4 + "s";
      c.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      zone.append(c);
    }
    (conteneur || document.body).append(zone);
    setTimeout(() => zone.remove(), 3800);
  }

  // Couleur d'une unité (cycle de palettes).
  const PALETTES = ["violet", "sarcelle", "corail", "rose", "ambre", "bleu", "vert", "violet", "sarcelle", "corail"];
  function couleurUnite(index) { return PALETTES[index % PALETTES.length]; }

  // Anneau de progression SVG.
  function anneau(valeur, max, taille, epaisseur) {
    const r = (taille - epaisseur) / 2, c = 2 * Math.PI * r;
    const p = Math.max(0, Math.min(1, max ? valeur / max : 0));
    const d = document.createElement("div");
    d.className = "anneau";
    d.style.width = d.style.height = taille + "px";
    d.innerHTML = '<svg width="' + taille + '" height="' + taille + '"><circle cx="' + taille / 2 + '" cy="' + taille / 2 + '" r="' + r + '" stroke-width="' + epaisseur + '" class="fond"/><circle cx="' + taille / 2 + '" cy="' + taille / 2 + '" r="' + r + '" stroke-width="' + epaisseur + '" class="plein" stroke-dasharray="' + c + '" stroke-dashoffset="' + c * (1 - p) + '"/></svg>';
    return d;
  }

  // Thème réellement affiché : choix « auto » = celui de Windows.
  function themeEffectif(choix, systemeSombre) {
    if (choix === "sombre" || choix === "clair") return choix;
    return systemeSombre ? "sombre" : "clair";
  }

  App.ambiance = { themeEffectif, ICONES, icone, sons, toast, confettis, couleurUnite, anneau };
})();
