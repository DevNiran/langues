// Liste de toutes les phrases qu'une leçon peut faire prononcer (pour les enregistrer à l'avance).
(function () {
  const { variantes, markdown } = App.outils;

  // Clé commune entre l'enregistrement et la lecture : espaces normalisés.
  function cle(texte) { return String(texte).trim().replace(/\s+/g, " "); }

  function italiques(md) {
    const html = markdown(md || "");
    const res = [];
    html.replace(/<em>([\s\S]*?)<\/em>/g, (_, t) => {
      const d = document.createElement("div");
      d.innerHTML = t;
      res.push(d.textContent);
      return "";
    });
    return res;
  }

  function textesLecon(def) {
    const t = [];
    for (const v of def.vocabulaire || []) {
      t.push(...variantes(v.en));
      if (v.exemple && v.exemple.en) t.push(v.exemple.en);
    }
    t.push(...italiques(def.grammaire));
    for (const ex of def.exercices || []) {
      if (ex.audio) t.push(ex.audio);
      if (ex.type === "traduction") {
        if (ex.sens === "en-fr") t.push(ex.question);
        else t.push(...(ex.reponses || []).flatMap(variantes));
      }
    }
    return t;
  }

  function textes(lecons) {
    const vus = new Set();
    for (const def of lecons) for (const x of textesLecon(def)) { const k = cle(x); if (k) vus.add(k); }
    return [...vus].sort();
  }

  App.textesAudio = { cle, textesLecon, textes };
})();
