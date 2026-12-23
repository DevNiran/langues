Cours.lecon("japonais", {
  id: "a1-u03-l04",
  titre: "じゃないです : dire que non",
  objectifs: ["Nier avec じゃないです", "Choisir le bon niveau de politesse", "Dire « aussi » et « non plus » avec も"],
  vocabulaire: [
    { id: "ja.ja-nai-desu", en: "じゃないです", rom: "ja nai desu", fr: "ce n'est pas / je ne suis pas", note: "Plus formel : ではありません (dewa arimasen).", exemple: { en: "わたしは せんせいじゃないです。", rom: "watashi wa sensei ja nai desu.", fr: "Je ne suis pas professeur." } },
    { id: "ja.mo", en: "も", rom: "mo", fr: "aussi", exemple: { en: "わたしも フランスじんです。", rom: "watashi mo furansujin desu.", fr: "Moi aussi, je suis français(e)." } },
    { id: "ja.isha", en: "いしゃ", rom: "isha", fr: "médecin", exemple: { en: "ちちは いしゃじゃないです。", rom: "chichi wa isha ja nai desu.", fr: "Mon père n'est pas médecin." } },
    { id: "ja.honto", en: "ほんとう", rom: "hontō", fr: "vrai / vérité", exemple: { en: "それは ほんとうじゃないです。", rom: "sore wa hontō ja nai desu.", fr: "Ce n'est pas vrai." } },
    { id: "ja.ten-in", en: "てんいん", rom: "ten'in", fr: "vendeur / vendeuse", exemple: { en: "わたしは てんいんじゃないです。", rom: "watashi wa ten'in ja nai desu.", fr: "Je ne suis pas vendeur." } },
    { id: "ja.kankoku", en: "かんこく", rom: "kankoku", fr: "la Corée du Sud", exemple: { en: "ここは かんこくじゃないです。", rom: "koko wa kankoku ja nai desu.", fr: "Ici, ce n'est pas la Corée." } },
  ],
  grammaire: `## La négation de です
| Style | Forme |
|---|---|
| courant | *がくせい **じゃないです*** (ja nai desu) |
| poli | *がくせい **じゃありません*** (ja arimasen) |
| formel | *がくせい **ではありません*** (dewa arimasen) |

Les trois veulent dire la même chose. Le premier suffit partout.

## も : aussi, non plus
**も** remplace *は* :
- *たなかさん**も** がくせいです。* — Tanaka est étudiant **aussi**.
- *たなかさん**も** がくせいじゃないです。* — Tanaka n'est pas étudiant **non plus**.

## Corriger avec douceur
*いいえ、 がくせいじゃないです。 **かいしゃいんです**。* (iie, gakusei ja nai desu. kaishain desu.) — Non, je ne suis pas étudiant. Je suis employé.`,
  romanisation: {"も":"mo","じゃない":"ja nai","ではない":"dewa nai","わたしは せんせいじゃないです。":"watashi wa sensei ja nai desu.","わたしは せんせいじゃありません。":"watashi wa sensei ja arimasen.","わたしは せんせいではありません。":"watashi wa sensei dewa arimasen.","がくせいではありません":"gakusei dewa arimasen","がくせいじゃないです":"gakusei ja nai desu","がくせいです":"gakusei desu"},
  exercices: [
    { type: "trous", question: "わたし___ がくせいです。", indice: "aussi", reponses: ["も"] },
    { type: "paires", paires: [["じゃないです", "ce n'est pas / je ne suis pas"], ["も", "aussi"], ["いしゃ", "médecin"], ["ほんとう", "vrai / vérité"], ["てんいん", "vendeur / vendeuse"]] },
    { type: "trous", question: "ちちは いしゃ___です。", indice: "n'est pas", reponses: ["じゃない / ではない"] },
    { type: "ordre", question: "Je ne suis pas professeur.", mots: ["わたしは", "せんせいじゃないです。"], reponses: ["わたしは せんせいじゃないです。"] },
    { type: "traduction", sens: "fr-en", question: "Je ne suis pas professeur.", reponses: ["わたしは せんせいじゃないです。 / 私は先生じゃないです / わたしは せんせいじゃありません。 / わたしは せんせいではありません。"] },
    { type: "dictee", audio: "わたしも フランスじんです。", traduction: "Moi aussi, je suis français(e).", reponses: ["わたしも フランスじんです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus formel", options: ["がくせいではありません", "がくせいじゃないです", "がくせいです"], reponse: "がくせいではありません" },
    { type: "ecoute", audio: "ちちは いしゃじゃないです。", traduction: "Mon père n'est pas médecin.", options: ["ちちは いしゃじゃないです。", "それは ほんとうじゃないです。", "わたしは てんいんじゃないです。"], reponse: "ちちは いしゃじゃないです。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« たなかさんも がくせいじゃないです。 »", options: ["Tanaka n'est pas étudiant non plus.", "Tanaka est étudiant aussi.", "Tanaka est-il étudiant ?"], reponse: "Tanaka n'est pas étudiant non plus." },
    { type: "ordre", question: "Je ne suis pas vendeur.", mots: ["わたしは", "てんいんじゃないです。"], reponses: ["わたしは てんいんじゃないです。"] },
    { type: "dictee", audio: "それは ほんとうじゃないです。", traduction: "Ce n'est pas vrai.", reponses: ["それは ほんとうじゃないです。"] },
  ],
});
