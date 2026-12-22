Cours.lecon("japonais", {
  id: "a2-u04-l01",
  titre: "Kara et node",
  objectifs: ["Donner une raison", "Choisir から ou ので", "Opposer avec けど"],
  vocabulaire: [
    { id: "ja.kara-a2-u04-l01", en: "から", rom: "kara", fr: "parce que / donc", exemple: { en: "さむいから、 まどを しめて。", rom: "samui kara, mado o shimete.", fr: "Il fait froid, alors ferme la fenêtre." } },
    { id: "ja.node", en: "ので", rom: "node", fr: "comme / parce que (poli)", exemple: { en: "あたまが いたいので、 かえります。", rom: "atama ga itai node, kaerimasu.", fr: "Comme j'ai mal à la tête, je rentre." } },
    { id: "ja.kedo", en: "けど", rom: "kedo", fr: "mais", exemple: { en: "たかいけど、 おいしい。", rom: "takai kedo, oishii.", fr: "C'est cher, mais c'est bon." } },
    { id: "ja.doshite", en: "どうして", rom: "dōshite", fr: "pourquoi", exemple: { en: "どうして こなかったの？", rom: "dōshite konakatta no?", fr: "Pourquoi tu n'es pas venu ?" } },
    { id: "ja.dakara", en: "だから", rom: "dakara", fr: "c'est pourquoi", exemple: { en: "あめだ。 だから、 いかない。", rom: "ame da. dakara, ikanai.", fr: "Il pleut. C'est pourquoi je n'y vais pas." } },
    { id: "ja.demo", en: "でも", rom: "demo", fr: "mais (début de phrase)", exemple: { en: "いきたい。 でも、 じかんが ない。", rom: "ikitai. demo, jikan ga nai.", fr: "J'ai envie d'y aller. Mais je n'ai pas le temps." } },
  ],
  grammaire: `## La raison d'abord
| Raison | | Conséquence |
|---|---|---|
| *さむい* | ***から**、* | *まどを しめます。* |

L'ordre est inversé par rapport à « … **parce que** … ».

## から ou ので ?
| から | ので |
|---|---|
| direct, personnel | doux, objectif |
| ordres, avis | excuses, travail |

## Après un nom ou un adjectif en な
- *がくせい **だから***
- *がくせい **なので***

## Mais
| | |
|---|---|
| *けど* kedo | courant |
| *が* ga | poli, écrit : *たかいです**が**、おいしいです。* |
| *でも* demo | en début de phrase |

## Réponse à « pourquoi ? »
*いそがしかった**から**。* (isogashikatta kara) — Parce que j'étais occupé.`,
  romanisation: {"から":"kara","ので":"node","けど":"kedo","が":"ga","がくせいなので":"gakusei na node","がくせいので":"gakusei node","がくせいいので":"gakuseii node","どうして？":"dōshite","なんで？":"nande","なぜ？":"naze","どうしてですか。":"dōshite desu ka","だから":"dakara","でも":"demo"},
  exercices: [
    { type: "trous", question: "さむい___、 まどを しめて。", indice: "donc / parce que", reponses: ["から / ので"] },
    { type: "paires", paires: [["から", "parce que / donc"], ["ので", "comme / parce que (poli)"], ["けど", "mais"], ["どうして", "pourquoi"], ["だから", "c'est pourquoi"]] },
    { type: "trous", question: "たかい___、 おいしい。", indice: "mais", reponses: ["けど / が"] },
    { type: "ordre", question: "Il fait froid, alors ferme la fenêtre.", mots: ["さむいから、", "まどを", "しめて。"], reponses: ["さむいから、 まどを しめて。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« comme je suis étudiant »", options: ["がくせいなので", "がくせいので", "がくせいいので"], reponse: "がくせいなので" },
    { type: "dictee", audio: "あたまが いたいので、 かえります。", traduction: "Comme j'ai mal à la tête, je rentre.", reponses: ["あたまが いたいので、 かえります。"] },
    { type: "traduction", sens: "fr-en", question: "Pourquoi ?", reponses: ["どうして？ / なんで？ / なぜ？ / どうしてですか。"] },
    { type: "ecoute", audio: "あめだ。 だから、 いかない。", traduction: "Il pleut. C'est pourquoi je n'y vais pas.", options: ["あめだ。 だから、 いかない。", "いきたい。 でも、 じかんが ない。", "たかいけど、 おいしい。"], reponse: "あめだ。 だから、 いかない。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour s'excuser auprès de son chef", options: ["ので", "だから", "でも"], reponse: "ので" },
    { type: "ordre", question: "C'est cher, mais c'est bon.", mots: ["たかいけど、", "おいしい。"], reponses: ["たかいけど、 おいしい。"] },
    { type: "dictee", audio: "いきたい。 でも、 じかんが ない。", traduction: "J'ai envie d'y aller. Mais je n'ai pas le temps.", reponses: ["いきたい。 でも、 じかんが ない。"] },
  ],
});
