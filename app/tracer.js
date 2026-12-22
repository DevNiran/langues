// Tracer les lettres au doigt : un modèle pâle à repasser, puis la même lettre de mémoire.
// Les lettres viennent de la leçon d'écriture : trace: [{ nom, lettres: [[lettre, lecture, texteÀDire?], …] }].
// La vérification compare la FORME tracée au modèle ; l'ordre des traits n'est pas contrôlé.
(function () {
  const { el } = App.outils;
  const A = () => App.ambiance;
  const POLICES = {
    japonais: '"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", "Noto Sans CJK JP", sans-serif',
    mandarin: '"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif',
    coreen: '"Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans CJK KR", sans-serif',
    thai: 'Thonburi, "Leelawadee UI", "Noto Sans Thai", sans-serif',
    laotien: '"Lao Sangam MN", "Leelawadee UI", "Noto Looped Lao", "Noto Sans Lao", sans-serif',
    russe: '"Helvetica Neue", Arial, sans-serif',
  };
  const N = 120; // côté de la grille de comparaison
  const CRAYON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="1em" height="1em" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/></svg>';

  // Dessine la lettre centrée, aussi grande que possible, dans un carré de côté t.
  function dessinerLettre(ctx, lettre, t, police, contour) {
    ctx.font = "100px " + police;
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
    const m = ctx.measureText(lettre);
    const g = m.actualBoundingBoxLeft, d = m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent, b = m.actualBoundingBoxDescent;
    const e = Math.min((t * 0.72) / Math.max(1, g + d), (t * 0.72) / Math.max(1, h + b), t / 100);
    ctx.save();
    ctx.translate(t / 2 - ((d - g) / 2) * e, t / 2 + ((h - b) / 2) * e);
    ctx.scale(e, e);
    ctx.fillText(lettre, 0, 0);
    if (contour) { ctx.lineWidth = (2 * contour) / e; ctx.lineJoin = "round"; ctx.strokeText(lettre, 0, 0); }
    ctx.restore();
  }

  function dessinerTraits(ctx, traits, largeur) {
    ctx.lineWidth = largeur; ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (const t of traits) {
      ctx.beginPath();
      ctx.moveTo(t[0][0], t[0][1]);
      if (t.length === 1) ctx.lineTo(t[0][0] + 0.01, t[0][1]);
      for (const p of t.slice(1)) ctx.lineTo(p[0], p[1]);
      ctx.stroke();
    }
  }

  function masque(dessin) {
    const c = document.createElement("canvas");
    c.width = c.height = N;
    const x = c.getContext("2d", { willReadFrequently: true });
    dessin(x);
    const d = x.getImageData(0, 0, N, N).data, m = new Uint8Array(N * N);
    for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 100 ? 1 : 0;
    return m;
  }
  function cadre(points) {
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  }

  // traits en coordonnées 0…1. De mémoire, on recale d'abord le dessin sur la taille du modèle.
  function comparer(lettre, police, traits, recaler) {
    const modele = masque((x) => dessinerLettre(x, lettre, N, police));
    let T = traits.map((t) => t.map(([x, y]) => [x * N, y * N]));
    if (recaler) {
      const pm = [];
      modele.forEach((v, i) => { if (v) pm.push([i % N, Math.floor(i / N)]); });
      const [a, b, c, d] = cadre(pm), [e, f, g, h] = cadre(T.flat());
      const k = Math.max(c - a, d - b) / Math.max(1, g - e, h - f);
      T = T.map((t) => t.map(([x, y]) => [(x - (e + g) / 2) * k + (a + c) / 2, (y - (f + h) / 2) * k + (b + d) / 2]));
    }
    const tol = recaler ? 0.065 : 0.04;
    const large = masque((x) => dessinerLettre(x, lettre, N, police, N * tol));
    const epais = masque((x) => dessinerTraits(x, T, 2 * N * (tol + 0.02)));
    const fin = masque((x) => dessinerTraits(x, T, 2));
    let nm = 0, couvert = 0, nt = 0, dedans = 0;
    for (let i = 0; i < modele.length; i++) {
      if (modele[i]) { nm++; if (epais[i]) couvert++; }
      if (fin[i]) { nt++; if (large[i]) dedans++; }
    }
    return { couvert: nm ? couvert / nm : 0, dedans: nt ? dedans / nt : 0 };
  }

  function verdict(r, recaler) {
    const s = recaler ? 0.78 : 0.86;
    if (r.couvert >= s && r.dedans >= s) return ["juste", "Bravo, la forme est bonne !"];
    if (r.dedans < s && r.couvert >= s) return ["faux", "Tout y est, mais des traits sortent du modèle."];
    if (r.couvert < s && r.dedans >= s) return ["faux", "C'est bien parti, mais il manque un morceau."];
    return ["faux", "Pas encore : comparez avec le modèle et recommencez."];
  }

  function ouvrir(groupes) {
    if (document.querySelector(".tracer")) return;
    const langue = App.langue(), police = POLICES[langue.id] || "sans-serif";
    const reussies = new Set();
    let g = 0, i = 0, traits = [], memoire = false, enCours = null, ratio = 1, cote = 300;

    const onglets = el("div", { class: "tracer-groupes" });
    const bande = el("div", { class: "tracer-bande" });
    const lecture = el("p", { class: "tracer-lecture" });
    const ardoise = el("canvas", { class: "tracer-ardoise", "aria-label": "Ardoise : tracez la lettre au doigt" });
    const avis = el("p", { class: "tracer-avis", "aria-live": "polite" });
    const bMode = el("button", { type: "button", onclick: () => { memoire = !memoire; effacer(); } });
    const bVerif = el("button", { type: "button", class: "principal", onclick: verifier }, "Vérifier");
    const fermer = el("button", { type: "button", class: "fermer", title: "Fermer", "aria-label": "Fermer", onclick: quitter }, A().icone("croix"));
    const boite = el("div", { class: "tracer u-" + langue.couleur, role: "dialog", "aria-modal": "true", "aria-label": "Tracer les lettres" },
      el("div", { class: "tracer-page" },
        el("div", { class: "barre-haut" }, fermer, el("strong", {}, "Tracer les lettres")),
        onglets, bande, lecture, ardoise, avis,
        el("div", { class: "tracer-outils" },
          el("button", { type: "button", onclick: () => { traits.pop(); neuf(); dessiner(); } }, "Annuler"),
          el("button", { type: "button", onclick: effacer }, "Effacer"),
          bMode),
        el("div", { class: "tracer-suite" },
          el("button", { type: "button", onclick: () => aller(-1) }, "Précédente"), bVerif,
          el("button", { type: "button", onclick: () => aller(1) }, "Suivante"))));

    const actuelle = () => groupes[g].lettres[i];
    const cle = () => g + "/" + i;
    const dire = () => App.audio.parler(texte());
    const texte = () => actuelle()[2] || actuelle()[0];

    function dessiner() {
      const x = ardoise.getContext("2d"), style = getComputedStyle(boite);
      x.setTransform(ratio, 0, 0, ratio, 0, 0);
      x.clearRect(0, 0, cote, cote);
      x.strokeStyle = style.getPropertyValue("--bord"); x.lineWidth = 1; x.setLineDash([5, 6]);
      x.beginPath(); x.moveTo(cote / 2, 0); x.lineTo(cote / 2, cote); x.moveTo(0, cote / 2); x.lineTo(cote, cote / 2); x.stroke();
      x.setLineDash([]);
      if (!memoire || bVerif.dataset.fait) {
        x.fillStyle = style.getPropertyValue("--doux"); x.globalAlpha = 0.32;
        dessinerLettre(x, actuelle()[0], cote, police);
        x.globalAlpha = 1;
      }
      x.strokeStyle = style.getPropertyValue("--u");
      dessinerTraits(x, traits.map((t) => t.map(([a, b]) => [a * cote, b * cote])), cote * 0.04);
    }
    // Oublie le dernier verdict dès que le dessin change.
    function neuf() { delete bVerif.dataset.fait; avis.className = "tracer-avis"; avis.textContent = memoire ? "De mémoire : tracez la lettre sans modèle." : "Repassez sur la lettre grise avec le doigt."; }
    function effacer() { traits = []; enCours = null; bMode.textContent = memoire ? "Avec modèle" : "De mémoire"; neuf(); dessiner(); }

    function verifier() {
      if (!traits.length) { avis.textContent = "Tracez d'abord la lettre avec le doigt."; return; }
      const [ton, texte] = verdict(comparer(actuelle()[0], police, traits, memoire), memoire);
      bVerif.dataset.fait = "1";
      avis.className = "tracer-avis " + ton;
      avis.textContent = texte;
      (ton === "juste" ? A().sons.juste : A().sons.faux)();
      if (ton === "juste") { reussies.add(cle()); marquer(); }
      dessiner();
    }

    function marquer() {
      [...bande.children].forEach((b, k) => {
        b.classList.toggle("actif", k === i);
        b.classList.toggle("reussie", reussies.has(g + "/" + k));
      });
      const b = bande.children[i];
      if (b) bande.scrollLeft = b.offsetLeft - bande.offsetLeft - bande.clientWidth / 2 + b.clientWidth / 2;
    }
    function lettre(k, muet) {
      i = k;
      lecture.innerHTML = "";
      lecture.append(el("strong", {}, actuelle()[1]), !App.audio.peutDire(texte()) ? "" : el("button", { type: "button", class: "audio petit", title: "Écouter", "aria-label": "Écouter", onclick: dire }, A().icone("son")));
      marquer(); effacer();
      if (!muet) dire();
    }
    function groupe(n, k, muet) {
      g = n;
      [...onglets.children].forEach((b, j) => b.classList.toggle("actif", j === g));
      bande.innerHTML = "";
      groupes[g].lettres.forEach((l, j) => bande.append(el("button", { type: "button", onclick: () => lettre(j) }, l[0])));
      lettre(k, muet);
    }
    function aller(sens) {
      const k = i + sens;
      if (k >= 0 && k < groupes[g].lettres.length) return lettre(k);
      const n = (g + sens + groupes.length) % groupes.length;
      groupe(n, sens > 0 ? 0 : groupes[n].lettres.length - 1);
    }

    function taille() {
      cote = ardoise.clientWidth;
      ratio = Math.min(3, window.devicePixelRatio || 1);
      ardoise.width = ardoise.height = Math.round(cote * ratio);
      dessiner();
    }
    const point = (e) => { const r = ardoise.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    ardoise.addEventListener("pointerdown", (e) => {
      if (enCours !== null || e.button > 0) return; // un seul doigt à la fois
      e.preventDefault();
      if (bVerif.dataset.fait) { traits = []; neuf(); }
      enCours = e.pointerId;
      try { ardoise.setPointerCapture(e.pointerId); } catch (err) { /* sans capture, le tracé marche quand même */ }
      traits.push([point(e)]);
      dessiner();
    });
    ardoise.addEventListener("pointermove", (e) => {
      if (e.pointerId !== enCours) return;
      e.preventDefault();
      const suite = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      traits[traits.length - 1].push(...(suite.length ? suite : [e]).map(point));
      dessiner();
    });
    const lever = (e) => { if (e.pointerId === enCours) enCours = null; };
    ardoise.addEventListener("pointerup", lever);
    ardoise.addEventListener("pointercancel", lever);
    // Safari : empêche la page de défiler ou de zoomer pendant le tracé.
    ardoise.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
    ardoise.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });

    const touche = (e) => { if (e.key === "Escape") quitter(); };
    function quitter() {
      App.audio.arreter && App.audio.arreter();
      window.removeEventListener("resize", taille);
      window.removeEventListener("hashchange", quitter);
      document.removeEventListener("keydown", touche);
      document.body.classList.remove("sans-defilement");
      boite.remove();
    }
    window.addEventListener("resize", taille);
    window.addEventListener("hashchange", quitter);
    document.addEventListener("keydown", touche);

    groupes.forEach((x, j) => onglets.append(el("button", { type: "button", onclick: () => groupe(j, 0) }, x.nom)));
    document.body.append(boite);
    document.body.classList.add("sans-defilement");
    groupe(0, 0, true);
    taille();
    fermer.focus();
  }

  // Bouton d'accès, ou null si la leçon n'a pas de lettres à tracer.
  function bouton(lecon, classe) {
    if (!lecon || !(lecon.trace || []).length) return null;
    return el("button", { type: "button", class: "bouton-tracer" + (classe ? " " + classe : ""), onclick: () => ouvrir(lecon.trace) }, el("span", { class: "ico", html: CRAYON }), "Tracer les lettres au doigt");
  }

  App.tracer = { ouvrir, bouton, comparer, verdict, POLICES };
})();
