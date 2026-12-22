// Normalisation et comparaison des réponses tapées.
(function () {
  function normaliser(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .replace(/ß/g, "ss")
      .replace(/[’‘`´]/g, "'")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,!?;:"«»()…¿¡\-。、？！，．：；「」『』～〜~·]/g, " ")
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

  // Toutes les façons courantes de taper une romanisation au clavier :
  // « ohayō » → ohayou, ohayoo ; « nǐ hǎo » → nihao ; « lǜ » → lv ; « sà-baai dii » → sabaai dii, sabaaidii.
  function romanisations(rom) {
    if (!rom) return [];
    const doubles = { "ā": "aa", "ī": "ii", "ū": "uu", "ē": "ee", "ō": "oo" };
    const formes = [
      rom,
      rom.replace(/[āīūēō]/g, (c) => (c === "ō" ? "ou" : doubles[c])),
      rom.replace(/[āīūēō]/g, (c) => doubles[c]),
      rom.replace(/ē/g, "ei").replace(/ō/g, "ou"),
      rom.replace(/[üǖǘǚǜ]/g, "v"),
    ];
    return [...new Set(formes.flatMap((r) => [r, r.replace(/-/g, ""), r.replace(/[\s\-'’]/g, "")]))];
  }

  // Thaï : il n'y a pas de romanisation unique. On ramène les graphies courantes à une même forme
  // (« aroi » et « à-ràauy », « sabai dee » et « sà-baai dii »).
  function plierThai(s) {
    return normaliser(s).replace(/[\s']/g, "")
      .replace(/aa?[uw]y|oy/g, "oi").replace(/aa?w/g, "o")
      .replace(/bp/g, "p").replace(/dt/g, "t").replace(/g/g, "k")
      .replace(/([aeiou])\1+/g, "$1");
  }

  // Réponse en langue cible : écriture d'origine ou romanisation.
  function comparerCible(saisie, ecritures, roms, langueId) {
    const liste = [...ecritures, ...roms.flatMap(romanisations)];
    const r = comparer(saisie, liste);
    if (r.statut !== "faux" || !/[a-z]/i.test(saisie)) return r;
    // Pinyin avec les tons en chiffres : « ni3 hao3 ».
    if (langueId === "mandarin" && /[a-zü][1-5]/i.test(saisie)) return comparer(saisie.replace(/([a-zü])[1-5]/gi, "$1"), liste);
    if (langueId === "thai") {
      const s = normaliser(saisie);
      const formes = [s, s.replace(/ee/g, "ii"), s.replace(/oo/g, "uu"), s.replace(/ee/g, "ii").replace(/oo/g, "uu")].map(plierThai);
      const trouvee = roms.find((x) => formes.includes(plierThai(x)));
      if (trouvee) return { statut: "presque", attendue: trouvee };
    }
    return r;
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

  App.correction = { normaliser, comparer, comparerCible, romanisations, levenshtein };
})();
