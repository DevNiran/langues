Cours.lecon("japonais", {
  id: "a2-u11-l01",
  titre: "〜ています : en train de",
  objectifs: ["Dire ce qu'on est en train de faire", "Décrire un état", "Dire son métier et où l'on habite"],
  vocabulaire: [
    { id: "ja.tabete-imasu", en: "たべて います", rom: "tabete imasu", fr: "être en train de manger", exemple: { en: "いま あさごはんを たべて います。", rom: "ima asagohan o tabete imasu.", fr: "Je suis en train de prendre mon petit-déjeuner." } },
    { id: "ja.sunde-imasu", en: "すんで います", rom: "sunde imasu", fr: "habiter", exemple: { en: "とうきょうに すんで います。", rom: "tōkyō ni sunde imasu.", fr: "J'habite à Tokyo." } },
    { id: "ja.hataraite-imasu", en: "はたらいて います", rom: "hataraite imasu", fr: "travailler", exemple: { en: "ぎんこうで はたらいて います。", rom: "ginkō de hataraite imasu.", fr: "Je travaille dans une banque." } },
    { id: "ja.kekkon-shite-imasu", en: "けっこんして います", rom: "kekkon shite imasu", fr: "être marié", exemple: { en: "あねは けっこんして います。", rom: "ane wa kekkon shite imasu.", fr: "Ma grande sœur est mariée." } },
    { id: "ja.shitte-imasu", en: "しって います", rom: "shitte imasu", fr: "savoir / connaître", exemple: { en: "その ひとを しって います。", rom: "sono hito o shitte imasu.", fr: "Je connais cette personne." } },
    { id: "ja.kite-imasu", en: "きて います", rom: "kite imasu", fr: "porter (un vêtement)", exemple: { en: "あかい シャツを きて います。", rom: "akai shatsu o kite imasu.", fr: "Il porte une chemise rouge." } },
  ],
  grammaire: `## La forme て + います
| Temps | Forme |
|---|---|
| présent | *たべて **います*** |
| négatif | *たべて **いません*** |
| passé | *たべて **いました*** |

À l'oral, le *い* tombe : *たべ**てる*** (tabeteru).

## Deux sens
| Sens | Exemple |
|---|---|
| action en cours | *よんで います* (yonde imasu) je suis en train de lire |
| état qui dure | *けっこんして います* je **suis** marié |

L'état est le **résultat** d'une action : *けっこんします* (je me marie) → *けっこんして います* (je suis marié).

## Le piège de « savoir »
- oui : *しって **います**。* (shitte imasu)
- non : ***しりません**。* (shirimasen) — jamais *しって いません*.

## Porter : un verbe par vêtement
| Verbe | Pour |
|---|---|
| *きて います* | le haut, une robe |
| *はいて います* haite imasu | pantalon, chaussures |
| *かぶって います* kabutte imasu | chapeau |
| *かけて います* kakete imasu | lunettes |`,
  romanisation: {"います":"imasu","いる":"iru","に":"ni","しりません。":"shirimasen.","しって いません。":"shitte imasen.","しって います。":"shitte imasu.","ぎんこうで はたらいて います。":"ginkō de hataraite imasu.","わたしは ぎんこうで はたらいて います。":"watashi wa ginkō de hataraite imasu."},
  exercices: [
    { type: "trous", question: "いま あさごはんを たべて ___。", indice: "(en train de)", reponses: ["います / いる"] },
    { type: "paires", paires: [["たべて います", "être en train de manger"], ["すんで います", "habiter"], ["はたらいて います", "travailler"], ["けっこんして います", "être marié"], ["しって います", "savoir / connaître"]] },
    { type: "trous", question: "とうきょう___ すんで います。", indice: "à", reponses: ["に"] },
    { type: "ordre", question: "Je suis en train de prendre mon petit-déjeuner.", mots: ["いま", "あさごはんを", "たべて", "います。"], reponses: ["いま あさごはんを たべて います。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne sais pas. »", options: ["しりません。", "しって いません。", "しって います。"], reponse: "しりません。" },
    { type: "dictee", audio: "とうきょうに すんで います。", traduction: "J'habite à Tokyo.", reponses: ["とうきょうに すんで います。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« けっこんして います »", options: ["je suis marié", "je me marie demain", "j'étais marié"], reponse: "je suis marié" },
    { type: "ecoute", audio: "ぎんこうで はたらいて います。", traduction: "Je travaille dans une banque.", options: ["ぎんこうで はたらいて います。", "あねは けっこんして います。", "その ひとを しって います。"], reponse: "ぎんこうで はたらいて います。" },
    { type: "traduction", sens: "fr-en", question: "Je travaille dans une banque.", reponses: ["ぎんこうで はたらいて います。 / わたしは ぎんこうで はたらいて います。 / 銀行で働いています。"] },
    { type: "ordre", question: "Il porte une chemise rouge.", mots: ["あかい", "シャツを", "きて", "います。"], reponses: ["あかい シャツを きて います。"] },
    { type: "dictee", audio: "その ひとを しって います。", traduction: "Je connais cette personne.", reponses: ["その ひとを しって います。"] },
  ],
});
