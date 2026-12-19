Cours.lecon("japonais", {
  id: "a1-u01-l05",
  titre: "Ten-ten, petit tsu, sons longs",
  objectifs: ["Lire les sons voisés (が, ざ, だ, ば) et ぱ", "Faire la différence entre sons courts et longs", "Lire les petits っ, ゃ, ゅ, ょ"],
  vocabulaire: [
    { id: "ja.mizu", en: "みず", rom: "mizu", fr: "eau", exemple: { en: "みずを ください。", rom: "mizu o kudasai.", fr: "De l'eau, s'il vous plaît." } },
    { id: "ja.gohan", en: "ごはん", rom: "gohan", fr: "riz cuit / repas" },
    { id: "ja.denwa", en: "でんわ", rom: "denwa", fr: "téléphone" },
    { id: "ja.gakko", en: "がっこう", rom: "gakkō", fr: "école", note: "Petit っ : on marque une pause avant le k (« gak-kō »), puis le o est long." },
    { id: "ja.kitte", en: "きって", rom: "kitte", fr: "timbre", note: "« きて » (kite) sans petit っ veut dire « viens » !" },
    { id: "ja.kyo", en: "きょう", rom: "kyō", fr: "aujourd'hui", note: "き + petit ょ = une seule syllabe « kyo », puis う allonge le o." },
    { id: "ja.tokyo", en: "とうきょう", rom: "Tōkyō", fr: "Tokyo", note: "Deux o longs : « Too-kyoo », pas « To-ki-o »." },
    { id: "ja.hyaku", en: "ひゃく", rom: "hyaku", fr: "cent" },
    { id: "ja.obasan", en: "おばさん", rom: "obasan", fr: "tante / dame d'âge mûr" },
    { id: "ja.obaasan", en: "おばあさん", rom: "obāsan", fr: "grand-mère / vieille dame", note: "Un seul son allongé sépare la tante de la grand-mère !" },
    { id: "ja.chotto", en: "ちょっと", rom: "chotto", fr: "un peu", note: "Très utilisé, aussi pour refuser poliment : « ちょっと… » (c'est un peu…)." },
    { id: "ja.budo", en: "ぶどう", rom: "budō", fr: "raisin" },
  ],
  romanisation: {
    "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go",
    "ざ": "za", "じ": "ji", "ず": "zu", "ぜ": "ze", "ぞ": "zo",
    "だ": "da", "で": "de", "ど": "do",
    "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo",
    "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po",
    "きて": "kite", "きゃ": "kya", "しゃ": "sha", "ちゅ": "chu",
    "とうきょうは おおきいです。": "Tōkyō wa ōkii desu.",
  },
  grammaire: `## Ten-ten : les sons voisés
Deux petits traits **゛** (ten-ten) transforment la consonne :

| Base | + ゛ | Exemples |
|---|---|---|
| k → | **g** | *か* ka → *が* ga, *ご* go |
| s → | **z** / j | *さ* sa → *ざ* za, *し* shi → *じ* **ji** |
| t → | **d** | *た* ta → *だ* da, *て* te → *で* de |
| h → | **b** | *は* ha → *ば* ba, *ふ* fu → *ぶ* bu |

Et un petit rond **゜** (maru) donne **p** : *ぱ* pa, *ぴ* pi, *ぷ* pu, *ぺ* pe, *ぽ* po.

## Le petit っ : la consonne double
Un **petit** っ ne se lit pas : il marque une **courte pause** avant la consonne suivante, qui devient double.
- *きて* (kite) — viens
- *きって* (kitte) — timbre

## Les voyelles longues
Une voyelle **longue** dure deux temps. En hiragana, on l'écrit en ajoutant une voyelle : **おう** et **おお** = ō, **えい** = ē (souvent), **ああ** = ā…
- *おばさん* (obasan) — tante
- *おばあさん* (obāsan) — grand-mère

C'est l'une des différences les plus importantes du japonais : un son trop court change le mot.

## Les petits ゃ, ゅ, ょ
Écrits petits après un signe en **i**, ils forment **une seule syllabe** :
- *き* + *ゃ* = きゃ « kya », *し* + *ゅ* = しゅ « shu », *ち* + *ょ* = ちょ « cho ».
- *ひゃく* (hyaku, cent), *きょう* (kyō, aujourd'hui), *ちょっと* (chotto, un peu).

Comparez : *ひやく* (hi-ya-ku, 3 syllabes) et *ひゃく* (hya-ku, 2 syllabes).`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "が", options: ["ga", "ka", "ba"], reponse: "ga" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "じ", options: ["ji", "shi", "zi-zi"], reponse: "ji" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "ぱ", options: ["pa", "ba", "ha"], reponse: "pa", explication: "Le petit rond ゜ donne le son p." },
    { type: "ecoute", sansRom: true, audio: "おばあさん", traduction: "grand-mère", options: ["おばあさん", "おばさん"], reponse: "おばあさん", explication: "Le a est long : « obaasan »." },
    { type: "ecoute", sansRom: true, audio: "きって", traduction: "timbre", options: ["きって", "きて"], reponse: "きって", explication: "La petite pause avant le t, c'est le petit っ." },
    { type: "paires", paires: [["みず", "eau"], ["でんわ", "téléphone"], ["がっこう", "école"], ["ひゃく", "cent"]] },
    { type: "dictee", audio: "みず", traduction: "eau", reponses: ["みず"] },
    { type: "dictee", audio: "ごはん", traduction: "riz cuit / repas", reponses: ["ごはん"] },
    { type: "traduction", sens: "fr-en", question: "aujourd'hui", reponses: ["きょう"], explication: "En romaji : « kyō » (on peut taper « kyo » ou « kyou »)." },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "とうきょう", options: ["Tōkyō", "Tokio", "Tōkiyō"], reponse: "Tōkyō" },
    { type: "traduction", sens: "fr-en", question: "De l'eau, s'il vous plaît.", reponses: ["みずを ください。"] },
    { type: "trous", question: "___ を ください。 (de l'eau)", indice: "eau", reponses: ["みず"] },
    { type: "ecoute", sansRom: true, audio: "ひゃく", traduction: "cent", options: ["ひゃく", "ひやく"], reponse: "ひゃく" },
    { type: "dictee", audio: "ちょっと", traduction: "un peu", reponses: ["ちょっと"] },
    { type: "traduction", sens: "fr-en", question: "timbre", reponses: ["きって"] },
    { type: "traduction", sens: "en-fr", question: "とうきょうは おおきいです。", reponses: ["Tokyo est grand. / Tokyo est grande. / Tokyo, c'est grand."] },
  ],
});
