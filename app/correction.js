// Normalisation et comparaison des réponses tapées.
(function () {
  function normaliser(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/ß/g, "ss")
      .replace(/[’‘`´]/g, "'")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,!?;:"«»()…¿¡\-。、？！，．：；「」『』～·]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      // Japonais, chinois, thaï s'écrivent sans espaces : on les ignore.
      .replace(/(?<=[\u3040-\u30ff\u3400-\u9fff\u0e00-\u0e7f]) (?=[\u3040-\u30ff\u3400-\u9fff\u0e00-\u0e7f])/g, "");
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    let prec = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cour = [i];
      for (let j = 1; j <= n; j++) {
        cour[j] = Math.min(prec[j] + 1, cour[j - 1] + 1, prec[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prec = cour;
    }
    return prec[n];
  }

  function comparer(saisie, acceptees) {
    const liste = (acceptees || []).filter((r) => r != null);
    const s = normaliser(saisie);
    if (!s || !liste.length) return { statut: "faux", attendue: liste[0] || "" };
    for (const r of liste) if (normaliser(r) === s) return { statut: "correct", attendue: r };
    for (const r of liste) {
      const n = normaliser(r);
      if (n.length >= 4 && levenshtein(s, n) === 1) return { statut: "presque", attendue: r };
    }
    return { statut: "faux", attendue: liste[0] };
  }

  App.correction = { normaliser, comparer, levenshtein };
})();
