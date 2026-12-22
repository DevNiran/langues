Cours.lecon("japonais", {
  id: "c1-u02-l01",
  titre: "Les registres",
  objectifs: ["Reconnaître le registre d'un mot", "Passer d'un registre à l'autre", "Choisir wago ou kango"],
  vocabulaire: [
    { id: "ja.kaishi-suru", en: "開始する", rom: "kaishi suru", fr: "commencer (formel)", exemple: { en: "会議を開始します。", rom: "kaigi o kaishi shimasu.", fr: "Nous commençons la réunion." } },
    { id: "ja.konyu", en: "購入", rom: "kōnyū", fr: "achat (formel)", exemple: { en: "オンラインで購入できます。", rom: "onrain de kōnyū dekimasu.", fr: "On peut l'acheter en ligne." } },
    { id: "ja.ore", en: "俺", rom: "ore", fr: "moi (familier, masculin)", exemple: { en: "俺がやるよ。", rom: "ore ga yaru yo.", fr: "C'est moi qui m'en charge." } },
    { id: "ja.yabai", en: "やばい", rom: "yabai", fr: "craignos / génial (argot)", exemple: { en: "このラーメン、やばい！", rom: "kono rāmen, yabai!", fr: "Ces rāmen sont une tuerie !" } },
    { id: "ja.metcha", en: "めっちゃ", rom: "metcha", fr: "super / vachement", note: "Venu du Kansai.", exemple: { en: "めっちゃ楽しかった。", rom: "metcha tanoshikatta.", fr: "C'était super amusant." } },
    { id: "ja.goenryo-kudasai", en: "ご遠慮ください", rom: "goenryo kudasai", fr: "merci de vous abstenir", exemple: { en: "喫煙はご遠慮ください。", rom: "kitsuen wa goenryo kudasai.", fr: "Merci de ne pas fumer." } },
  ],
  grammaire: `## Trois couches de vocabulaire
| Origine | Effet | « acheter » | « commencer » |
|---|---|---|---|
| **wago** (japonais) | doux, quotidien | *買う* kau | *始める* hajimeru |
| **kango** (chinois) | formel, précis | *購入する* kōnyū suru | *開始する* kaishi suru |
| **gairaigo** (étranger) | moderne | *ショッピング* | *スタートする* |

## Dire « je »
| | |
|---|---|
| *わたくし* | très formel |
| *わたし* | neutre |
| *僕* boku | masculin, doux |
| *俺* ore | masculin, familier |
| *自分* jibun | sportif, militaire |

Le plus souvent : **rien**.

## L'administration parle à demi-mot
| Texte | Sens réel |
|---|---|
| *ご遠慮ください* | c'est **interdit** |
| *ご了承ください* (goryōshō) | c'est comme ça, acceptez-le |
| *検討します* (kentō shimasu) | souvent : **non** |`,
  romanisation: {"購入する":"kōnyū suru","開始する":"kaishi suru","売る":"uru","めっちゃ":"metcha","すごく":"sugoku","会議を開始します。":"kaigi o kaishi shimasu","会議を始めます。":"kaigi o hajimemasu"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ご遠慮ください »", options: ["c'est interdit", "n'hésitez pas", "soyez le bienvenu"], reponse: "c'est interdit" },
    { type: "paires", paires: [["開始する", "commencer (formel)"], ["購入", "achat (formel)"], ["俺", "moi (familier, masculin)"], ["やばい", "craignos / génial (argot)"], ["めっちゃ", "super / vachement"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "équivalent formel de « 買う »", options: ["購入する", "開始する", "売る"], reponse: "購入する" },
    { type: "ordre", question: "On peut l'acheter en ligne.", mots: ["オンラインで", "購入", "できます。"], reponses: ["オンラインで 購入 できます。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 検討します » d'un partenaire veut souvent dire", options: ["non", "oui, demain", "merci"], reponse: "non" },
    { type: "dictee", audio: "このラーメン、やばい！", traduction: "Ces rāmen sont une tuerie !", reponses: ["このラーメン、やばい！"] },
    { type: "trous", question: "___楽しかった。(familier)", indice: "super", reponses: ["めっちゃ / すごく"] },
    { type: "ecoute", audio: "喫煙はご遠慮ください。", traduction: "Merci de ne pas fumer.", options: ["喫煙はご遠慮ください。", "会議を開始します。", "俺がやるよ。"], reponse: "喫煙はご遠慮ください。" },
    { type: "traduction", sens: "fr-en", question: "Nous commençons la réunion. (formel)", reponses: ["会議を開始します。 / 会議を始めます。"] },
    { type: "ordre", question: "C'est moi qui m'en charge.", mots: ["俺が", "やるよ。"], reponses: ["俺が やるよ。"] },
    { type: "dictee", audio: "会議を開始します。", traduction: "Nous commençons la réunion.", reponses: ["会議を開始します。"] },
  ],
});
