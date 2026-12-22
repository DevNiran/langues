Cours.lecon("japonais", {
  id: "a1-u03-l02",
  titre: "Questions et négation",
  objectifs: ["Poser une question avec か", "Nier avec じゃないです", "Employer も"],
  vocabulaire: [
    { id: "ja.ka", en: "か", rom: "ka", fr: "(marque la question)", exemple: { en: "がくせいですか。", rom: "gakusei desu ka.", fr: "Êtes-vous étudiant(e) ?" } },
    { id: "ja.hai", en: "はい", rom: "hai", fr: "oui", exemple: { en: "はい、 そうです。", rom: "hai, sō desu.", fr: "Oui, c'est ça." } },
    { id: "ja.iie", en: "いいえ", rom: "iie", fr: "non", exemple: { en: "いいえ、 ちがいます。", rom: "iie, chigaimasu.", fr: "Non, ce n'est pas ça." } },
    { id: "ja.ja-nai-desu", en: "じゃないです", rom: "ja nai desu", fr: "ce n'est pas / je ne suis pas", note: "Plus formel : ではありません (dewa arimasen).", exemple: { en: "わたしは せんせいじゃないです。", rom: "watashi wa sensei ja nai desu.", fr: "Je ne suis pas professeur." } },
    { id: "ja.nan", en: "なん", rom: "nan", fr: "quoi", exemple: { en: "これは なんですか。", rom: "kore wa nan desu ka.", fr: "Qu'est-ce que c'est ?" } },
    { id: "ja.mo", en: "も", rom: "mo", fr: "aussi", exemple: { en: "わたしも フランスじんです。", rom: "watashi mo furansujin desu.", fr: "Moi aussi, je suis français(e)." } },
  ],
  grammaire: `## Une question = phrase + か
| Affirmation | Question |
|---|---|
| *がくせいです。* | *がくせいです**か**。* |

L'ordre ne change pas, et pas besoin de « ? ».

## La négation
| Style | Forme |
|---|---|
| courant | *がくせい **じゃないです*** (ja nai desu) |
| poli | *がくせい **じゃありません*** (ja arimasen) |
| formel | *がくせい **ではありません*** (dewa arimasen) |

## も remplace は
*わたし**は** がくせいです。たなかさん**も** がくせいです。* — Tanaka est étudiant **aussi**.

## Mots interrogatifs
*なん* (nan) quoi, *だれ* (dare) qui, *どこ* (doko) où, *いつ* (itsu) quand`,
  romanisation: {"か":"ka","も":"mo","これは なんですか。":"kore wa nan desu ka","なんですか。":"nan desu ka","わたしは せんせいじゃないです。":"watashi wa sensei ja nai desu","わたしは せんせいじゃありません。":"watashi wa sensei ja arimasen","わたしは せんせいではありません。":"watashi wa sensei dewa arimasen"},
  exercices: [
    { type: "trous", question: "がくせいです___。", indice: "(question)", reponses: ["か"] },
    { type: "paires", paires: [["か", "(marque la question)"], ["はい", "oui"], ["いいえ", "non"], ["じゃないです", "ce n'est pas / je ne suis pas"], ["なん", "quoi"]] },
    { type: "trous", question: "わたし___ がくせいです。", indice: "aussi", reponses: ["も"] },
    { type: "ordre", question: "Oui, c'est ça.", mots: ["はい、", "そうです。"], reponses: ["はい、 そうです。"] },
    { type: "traduction", sens: "fr-en", question: "Qu'est-ce que c'est ?", reponses: ["これは なんですか。 / これは何ですか / なんですか。 / 何ですか"] },
    { type: "dictee", audio: "いいえ、 ちがいます。", traduction: "Non, ce n'est pas ça.", reponses: ["いいえ、 ちがいます。"] },
    { type: "traduction", sens: "fr-en", question: "Je ne suis pas professeur.", reponses: ["わたしは せんせいじゃないです。 / 私は先生じゃないです / わたしは せんせいじゃありません。 / わたしは せんせいではありません。"] },
    { type: "ecoute", audio: "わたしは せんせいじゃないです。", traduction: "Je ne suis pas professeur.", options: ["わたしは せんせいじゃないです。", "これは なんですか。", "わたしも フランスじんです。"], reponse: "わたしは せんせいじゃないです。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« はい、そうです。 »", options: ["Oui, c'est ça.", "Non, merci.", "Oui, un peu."], reponse: "Oui, c'est ça." },
    { type: "ordre", question: "Moi aussi, je suis français(e).", mots: ["わたしも", "フランスじんです。"], reponses: ["わたしも フランスじんです。"] },
    { type: "dictee", audio: "これは なんですか。", traduction: "Qu'est-ce que c'est ?", reponses: ["これは なんですか。"] },
  ],
});
