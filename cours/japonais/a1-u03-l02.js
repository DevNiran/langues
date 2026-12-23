Cours.lecon("japonais", {
  id: "a1-u03-l02",
  titre: "Poser une question : か",
  objectifs: ["Poser une question avec か", "Répondre oui ou non", "Connaître les mots interrogatifs"],
  vocabulaire: [
    { id: "ja.ka", en: "か", rom: "ka", fr: "(marque la question)", exemple: { en: "がくせいですか。", rom: "gakusei desu ka.", fr: "Êtes-vous étudiant(e) ?" } },
    { id: "ja.hai", en: "はい", rom: "hai", fr: "oui", exemple: { en: "はい、 そうです。", rom: "hai, sō desu.", fr: "Oui, c'est ça." } },
    { id: "ja.iie", en: "いいえ", rom: "iie", fr: "non", exemple: { en: "いいえ、 ちがいます。", rom: "iie, chigaimasu.", fr: "Non, ce n'est pas ça." } },
    { id: "ja.nan", en: "なん", rom: "nan", fr: "quoi", exemple: { en: "これは なんですか。", rom: "kore wa nan desu ka.", fr: "Qu'est-ce que c'est ?" } },
    { id: "ja.dare", en: "だれ", rom: "dare", fr: "qui", exemple: { en: "あの ひとは だれですか。", rom: "ano hito wa dare desu ka.", fr: "Qui est cette personne ?" } },
    { id: "ja.doko", en: "どこ", rom: "doko", fr: "où", exemple: { en: "トイレは どこですか。", rom: "toire wa doko desu ka.", fr: "Où sont les toilettes ?" } },
  ],
  grammaire: `## Une question = phrase + か
| Affirmation | Question |
|---|---|
| *がくせいです。* | *がくせいです**か**。* |

L'ordre ne change pas, et pas besoin de « ? ».

## Répondre
| | |
|---|---|
| oui | *はい、 そうです。* (hai, sō desu) |
| non | *いいえ、 ちがいます。* (iie, chigaimasu) |

*ちがいます* veut dire « c'est différent » : plus doux qu'un non sec.

## Les mots interrogatifs
| | | |
|---|---|---|
| *なん* | nan | quoi |
| *だれ* | dare | qui |
| *どこ* | doko | où |
| *いつ* | itsu | quand |
| *いくら* | ikura | combien (prix) |

Ils prennent la **place de la réponse** : *これは **なん**ですか。 — これは **ほん**です。*`,
  romanisation: {"か":"ka","だれ":"dare","これは なんですか。":"kore wa nan desu ka.","なんですか。":"nan desu ka.","トイレは どこですか。":"toire wa doko desu ka.","トイレは どこに ありますか。":"toire wa doko ni arimasu ka."},
  exercices: [
    { type: "trous", question: "がくせいです___。", indice: "(question)", reponses: ["か"] },
    { type: "paires", paires: [["か", "(marque la question)"], ["はい", "oui"], ["いいえ", "non"], ["なん", "quoi"], ["だれ", "qui"]] },
    { type: "trous", question: "あの ひとは ___ですか。", indice: "qui", reponses: ["だれ / 誰"] },
    { type: "ordre", question: "Qui est cette personne ?", mots: ["あの", "ひとは", "だれですか。"], reponses: ["あの ひとは だれですか。"] },
    { type: "traduction", sens: "fr-en", question: "Qu'est-ce que c'est ?", reponses: ["これは なんですか。 / これは何ですか / なんですか。 / 何ですか"] },
    { type: "dictee", audio: "はい、 そうです。", traduction: "Oui, c'est ça.", reponses: ["はい、 そうです。"] },
    { type: "traduction", sens: "fr-en", question: "Où sont les toilettes ?", reponses: ["トイレは どこですか。 / トイレは どこに ありますか。"] },
    { type: "ecoute", audio: "いいえ、 ちがいます。", traduction: "Non, ce n'est pas ça.", options: ["いいえ、 ちがいます。", "これは なんですか。", "トイレは どこですか。"], reponse: "いいえ、 ちがいます。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« はい、そうです。 »", options: ["Oui, c'est ça.", "Non, merci.", "Oui, un peu."], reponse: "Oui, c'est ça." },
    { type: "ordre", question: "Où sont les toilettes ?", mots: ["トイレは", "どこですか。"], reponses: ["トイレは どこですか。"] },
    { type: "dictee", audio: "これは なんですか。", traduction: "Qu'est-ce que c'est ?", reponses: ["これは なんですか。"] },
  ],
});
