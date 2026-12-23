Cours.lecon("japonais", {
  id: "c2-u03-l02",
  titre: "Le tour des dialectes",
  objectifs: ["Situer les dialectes", "Reconnaître leurs terminaisons", "Savoir quand on passe au standard"],
  vocabulaire: [
    { id: "ja.hogen", en: "方言", rom: "hōgen", fr: "dialecte", exemple: { en: "方言は地域によって違う。", rom: "hōgen wa chiiki ni yotte chigau.", fr: "Les dialectes varient selon les régions." } },
    { id: "ja.hyojungo", en: "標準語", rom: "hyōjungo", fr: "langue standard", exemple: { en: "ニュースは標準語で話す。", rom: "nyūsu wa hyōjungo de hanasu.", fr: "Les informations sont en langue standard." } },
    { id: "ja.namari", en: "訛り", rom: "namari", fr: "accent régional", exemple: { en: "祖父の訛りは強い。", rom: "sofu no namari wa tsuyoi.", fr: "Mon grand-père a un fort accent." } },
    { id: "ja.jimoto", en: "地元", rom: "jimoto", fr: "région d'origine, chez soi", exemple: { en: "地元に帰ると方言が出る。", rom: "jimoto ni kaeru to hōgen ga deru.", fr: "Quand je rentre chez moi, le dialecte ressort." } },
    { id: "ja.tohoku", en: "東北", rom: "tōhoku", fr: "le Tōhoku (nord-est)", exemple: { en: "東北の冬は厳しい。", rom: "tōhoku no fuyu wa kibishii.", fr: "L'hiver du Tōhoku est rude." } },
    { id: "ja.okinawa", en: "沖縄", rom: "okinawa", fr: "Okinawa", exemple: { en: "沖縄には独自の言葉がある。", rom: "okinawa ni wa dokuji no kotoba ga aru.", fr: "Okinawa possède ses propres langues." } },
  ],
  grammaire: `## Région par région
| Région | Trait |
|---|---|
| Tōhoku (nord) | *〜べ*, sons étouffés |
| Nagoya | *〜だがや* |
| Kansai | *〜や, 〜へん* |
| Hiroshima | *〜じゃ, 〜けん* |
| Fukuoka | *〜と？, 〜ばい* : *何しとうと？* (nan shitō to) |
| Okinawa | langues ryūkyū, distinctes du japonais |

## « Il ne faut pas » selon l'endroit
| Tokyo | Osaka | Fukuoka |
|---|---|---|
| *だめ* | *あかん* | *いかん* |

## À Osaka, la mélodie est presque inversée
Un Osakaïte et un Tokyoïte peuvent échanger *橋* et *箸*. Le contexte sauve tout le monde.

## Quand passe-t-on au standard ?
Au travail, aux informations, avec un inconnu. En famille ou *地元で*, le dialecte revient tout seul : il marque la **proximité**.`,
  romanisation: {"標準語":"hyōjungo","方言は地域によって違う。":"hōgen wa chiiki ni yotte chigau.","方言は地域によって違います。":"hōgen wa chiiki ni yotte chigaimasu."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 何しとうと？ » s'entend", options: ["à Fukuoka", "à Tokyo", "à Sapporo"], reponse: "à Fukuoka" },
    { type: "paires", paires: [["方言", "dialecte"], ["標準語", "langue standard"], ["訛り", "accent régional"], ["地元", "région d'origine, chez soi"], ["東北", "le Tōhoku (nord-est)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 〜べ » fait penser", options: ["au Tōhoku", "à Okinawa", "à Osaka"], reponse: "au Tōhoku" },
    { type: "ordre", question: "Les dialectes varient selon les régions.", mots: ["方言", "は", "地域", "に", "よって", "違う。"], reponses: ["方言 は 地域 に よって 違う。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Les parlers d'Okinawa sont", options: ["des langues distinctes du japonais", "un accent de Tokyo", "du chinois"], reponse: "des langues distinctes du japonais" },
    { type: "dictee", audio: "ニュースは標準語で話す。", traduction: "Les informations sont en langue standard.", reponses: ["ニュースは標準語で話す。"] },
    { type: "trous", question: "ニュースは___で話す。", indice: "langue standard", reponses: ["標準語 / ひょうじゅんご"] },
    { type: "ecoute", audio: "祖父の訛りは強い。", traduction: "Mon grand-père a un fort accent.", options: ["祖父の訛りは強い。", "地元に帰ると方言が出る。", "東北の冬は厳しい。"], reponse: "祖父の訛りは強い。" },
    { type: "traduction", sens: "fr-en", question: "Les dialectes varient selon les régions.", reponses: ["方言は地域によって違う。 / 方言は地域によって違います。"] },
    { type: "ordre", question: "Okinawa possède ses propres langues.", mots: ["沖縄", "に", "は", "独自", "の", "言葉", "が", "ある。"], reponses: ["沖縄 に は 独自 の 言葉 が ある。"] },
    { type: "dictee", audio: "東北の冬は厳しい。", traduction: "L'hiver du Tōhoku est rude.", reponses: ["東北の冬は厳しい。"] },
  ],
});
