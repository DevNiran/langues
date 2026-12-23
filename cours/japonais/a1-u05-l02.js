Cours.lecon("japonais", {
  id: "a1-u05-l02",
  titre: "L'âge",
  objectifs: ["Demander l'âge", "Dire son âge", "Connaître les lectures irrégulières"],
  vocabulaire: [
    { id: "ja.nansai", en: "なんさい", rom: "nansai", fr: "quel âge", exemple: { en: "おとうとさんは なんさいですか。", rom: "otōto-san wa nansai desu ka.", fr: "Quel âge a votre petit frère ?" } },
    { id: "ja.hatachi", en: "はたち", rom: "hatachi", fr: "vingt ans", note: "Lecture irrégulière !", exemple: { en: "わたしは はたちです。", rom: "watashi wa hatachi desu.", fr: "J'ai vingt ans." } },
    { id: "ja.sai", en: "さい", rom: "sai", fr: "an(s) (âge)", exemple: { en: "あねは さんじゅっさいです。", rom: "ane wa sanjussai desu.", fr: "Ma grande sœur a trente ans." } },
    { id: "ja.wakai", en: "わかい", rom: "wakai", fr: "jeune", exemple: { en: "せんせいは とても わかいです。", rom: "sensei wa totemo wakai desu.", fr: "Le professeur est très jeune." } },
    { id: "ja.otona", en: "おとな", rom: "otona", fr: "adulte", exemple: { en: "おとなは せんえんです。", rom: "otona wa sen'en desu.", fr: "Pour les adultes, c'est mille yens." } },
    { id: "ja.toshiue", en: "としうえ", rom: "toshiue", fr: "plus âgé", exemple: { en: "かれは ふたつ としうえです。", rom: "kare wa futatsu toshiue desu.", fr: "Il a deux ans de plus que moi." } },
  ],
  grammaire: `## Nombre + さい
| Âge | Lecture |
|---|---|
| 1 | *いっさい* issai |
| 8 | *はっさい* hassai |
| 10 | *じゅっさい* jussai |
| 18 | *じゅうはっさい* jūhassai |
| 20 | ***はたち*** hatachi |
| 25 | *にじゅうごさい* nijūgosai |

Pas de verbe « avoir » : on **est** vingt-cinq ans. *にじゅうごさい**です**。*

## Demander
| À qui | Question |
|---|---|
| un enfant, un ami | *なんさいですか。* |
| avec respect | *おいくつですか。* (oikutsu desu ka) |

On évite de demander son âge à quelqu'un qu'on connaît peu.

## Plus vieux, plus jeune
*としうえ* (toshiue) plus âgé, *としした* (toshishita) plus jeune, *おないどし* (onaidoshi) du même âge.`,
  romanisation: {"はたち":"hatachi","にじゅう":"nijū","にさい":"nisai","はっさい":"hassai","はちさい":"hachisai","はつさい":"hatsusai","なんさい":"nansai","おいくつ":"oikutsu","にじゅうごさいです。":"nijūgosai desu.","わたしは にじゅうごさいです。":"watashi wa nijūgosai desu."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« vingt ans »", options: ["はたち", "にじゅう", "にさい"], reponse: "はたち" },
    { type: "paires", paires: [["なんさい", "quel âge"], ["はたち", "vingt ans"], ["さい", "an(s) (âge)"], ["わかい", "jeune"], ["おとな", "adulte"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "8 ans", options: ["はっさい", "はちさい", "はつさい"], reponse: "はっさい" },
    { type: "ordre", question: "Le professeur est très jeune.", mots: ["せんせいは", "とても", "わかいです。"], reponses: ["せんせいは とても わかいです。"] },
    { type: "trous", question: "おとうとさんは ___ですか。", indice: "quel âge", reponses: ["なんさい / 何歳 / おいくつ"] },
    { type: "dictee", audio: "かれは ふたつ としうえです。", traduction: "Il a deux ans de plus que moi.", reponses: ["かれは ふたつ としうえです。"] },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt-cinq ans.", reponses: ["にじゅうごさいです。 / わたしは にじゅうごさいです。 / 二十五歳です / 25歳です"] },
    { type: "ecoute", audio: "おとうとさんは なんさいですか。", traduction: "Quel âge a votre petit frère ?", options: ["おとうとさんは なんさいですか。", "わたしは はたちです。", "あねは さんじゅっさいです。"], reponse: "おとうとさんは なんさいですか。" },
    { type: "ordre", question: "Ma grande sœur a trente ans.", mots: ["あねは", "さんじゅっさいです。"], reponses: ["あねは さんじゅっさいです。"] },
    { type: "dictee", audio: "わたしは はたちです。", traduction: "J'ai vingt ans.", reponses: ["わたしは はたちです。"] },
  ],
});
