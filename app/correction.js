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
      // Laotien : une même lettre peut se taper de deux façons (ຳ, ໜ, ໝ, ຫຼ).
      .replace(/\u0eb3/g, "\u0ecd\u0eb2").replace(/([\u0ec8-\u0ecb])\u0ecd/g, "\u0ecd$1")
      .replace(/\u0edc/g, "\u0eab\u0e99").replace(/\u0edd/g, "\u0eab\u0ea1").replace(/\u0eab\u0ebc/g, "\u0eab\u0ea5")
      // Japonais, chinois, thaï, laotien s'écrivent sans espaces : on les ignore.
      .replace(/(?<=[\u3040-\u30ff\u3400-\u9fff\u0e00-\u0eff]) (?=[\u3040-\u30ff\u3400-\u9fff\u0e00-\u0eff])/g, "");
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

  // Laotien : mêmes repères que le thaï, plus les graphies courantes (« khop chai », « Vientiane », « vat »/« wat »).
  function plierLao(s) {
    return plierThai(normaliser(s).replace(/vientiane/g, "viang jan").replace(/luang prabang/g, "luang pha bang").replace(/ou/g, "u").replace(/ch/g, "j").replace(/w(?=[aeiou])/g, "v").replace(/x/g, "s").replace(/gn/g, "ny"));
  }

  // Japonais : kana tapés alors que la réponse est en kanji. On lit les kana en rōmaji et on compare aux
  // romanisations, en repliant les voyelles longues et les particules は, へ, を.
  const KANA = {};
  "あa いi うu えe おo かka きki くku けke こko さsa しshi すsu せse そso たta ちchi つtsu てte とto なna にni ぬnu ねne のno はha ひhi ふfu へhe ほho まma みmi むmu めme もmo やya ゆyu よyo らra りri るru れre ろro わwa をo んn がga ぎgi ぐgu げge ごgo ざza じji ずzu ぜze ぞzo だda ぢji づzu でde どdo ばba びbi ぶbu べbe ぼbo ぱpa ぴpi ぷpu ぺpe ぽpo ゔvu"
    .split(" ").forEach((x) => { KANA[x[0]] = x.slice(1); });
  function kanaRomaji(s) {
    const h = s.normalize("NFC").replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/[\sー]/g, "");
    if (!/^[\u3041-\u3096]+$/.test(h)) return null;
    let r = "";
    for (const c of h) {
      const petit = { "ゃ": "ya", "ゅ": "yu", "ょ": "yo", "ぁ": "a", "ぃ": "i", "ぅ": "u", "ぇ": "e", "ぉ": "o" }[c];
      if (c === "っ") r += "*";
      else if (petit) r = r.replace(/[iueo]$/, "") + (petit.length > 1 && /(sh|ch|j)$/.test(r.replace(/i$/, "")) ? petit.slice(1) : petit);
      else r += KANA[c] || "?";
    }
    return r.replace(/\*(.)/g, (m, c) => (c === "c" ? "t" : c) + c).replace(/\*/g, "");
  }
  function plierRomaji(s) {
    return normaliser(String(s).replace(/[āīūēō]/g, (c) => ({ "ā": "a", "ī": "i", "ū": "u", "ē": "e", "ō": "o" }[c])))
      .replace(/[\s']/g, "").replace(/wa/g, "ha").replace(/he/g, "e").replace(/wo/g, "o")
      .replace(/ou/g, "o").replace(/([aeiou])\1+/g, "$1");
  }
  // Kanji tapés (le clavier convertit tout seul) alors que la réponse est en kana : les kana doivent
  // correspondre, chaque suite de kanji remplace quelques kana.
  function kanjiPourKana(saisie, ecritures) {
    const net = (x) => normaliser(x).normalize("NFC").replace(/\s/g, "");
    const s = net(saisie), kana = s.replace(/[^\u3041-\u30ff]/g, ""), kanji = s.replace(/[^\u3400-\u9fff々]/g, "");
    if (!kanji || kana.length < 2 || kana.length < kanji.length || kana.length + kanji.length !== s.length) return null;
    const motif = new RegExp("^" + s.replace(/[\u3400-\u9fff々]+/g, (k) => "[\\u3041-\\u3096]{" + k.length + "," + k.length * 4 + "}") + "$");
    return ecritures.find((e) => motif.test(net(e)));
  }

  // Réponse en langue cible : écriture d'origine ou romanisation.
  function comparerCible(saisie, ecritures, roms, langueId) {
    const liste = [...ecritures, ...roms.flatMap(romanisations)];
    const r = comparer(saisie, liste);
    if (r.statut === "correct") return r;
    if (langueId === "japonais") {
      const lu = kanaRomaji(normaliser(saisie));
      if (lu && roms.some((x) => plierRomaji(x) === plierRomaji(lu))) return { statut: "correct", attendue: ecritures[0] };
      const kana = kanjiPourKana(saisie, ecritures);
      if (kana && r.statut === "faux") return { statut: "presque", attendue: kana };
    }
    if (r.statut !== "faux" || !/[a-z]/i.test(saisie)) return r;
    // Pinyin avec les tons en chiffres : « ni3 hao3 ».
    if (langueId === "mandarin" && /[a-zü][1-5]/i.test(saisie)) return comparer(saisie.replace(/([a-zü])[1-5]/gi, "$1"), liste);
    if (langueId === "thai" || langueId === "laotien") {
      const plier = langueId === "thai" ? plierThai : plierLao;
      const s = normaliser(saisie);
      const formes = [s, s.replace(/ee/g, "ii"), s.replace(/oo/g, "uu"), s.replace(/ee/g, "ii").replace(/oo/g, "uu")].map(plier);
      const trouvee = roms.find((x) => formes.includes(plier(x)));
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
