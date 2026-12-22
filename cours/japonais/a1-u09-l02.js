Cours.lecon("japonais", {
  id: "a1-u09-l02",
  titre: "Dessus, dessous, dedans",
  objectifs: ["Situer un objet", "Donner la position", "Demander où est quelque chose"],
  vocabulaire: [
    { id: "ja.ue-a1-u09-l02", en: "うえ", rom: "ue", fr: "dessus / au-dessus", exemple: { en: "ねこは いすの うえに います。", rom: "neko wa isu no ue ni imasu.", fr: "Le chat est sur la chaise." } },
    { id: "ja.shita-a1-u09-l02", en: "した", rom: "shita", fr: "dessous", exemple: { en: "くつは ベッドの したに あります。", rom: "kutsu wa beddo no shita ni arimasu.", fr: "Les chaussures sont sous le lit." } },
    { id: "ja.naka", en: "なか", rom: "naka", fr: "dedans", exemple: { en: "かぎは かばんの なかです。", rom: "kagi wa kaban no naka desu.", fr: "La clé est dans le sac." } },
    { id: "ja.mae", en: "まえ", rom: "mae", fr: "devant / avant", exemple: { en: "えきの まえで あいましょう。", rom: "eki no mae de aimashō.", fr: "Retrouvons-nous devant la gare." } },
    { id: "ja.tonari", en: "となり", rom: "tonari", fr: "à côté", exemple: { en: "ぎんこうは ゆうびんきょくの となりです。", rom: "ginkō wa yūbinkyoku no tonari desu.", fr: "La banque est à côté de la poste." } },
    { id: "ja.ushiro", en: "うしろ", rom: "ushiro", fr: "derrière", exemple: { en: "いえの うしろに かわが あります。", rom: "ie no ushiro ni kawa ga arimasu.", fr: "Il y a une rivière derrière la maison." } },
  ],
  grammaire: `## Objet repère + の + position
| Japonais | Français |
|---|---|
| *つくえ の **うえ*** | sur le bureau |
| *つくえ の **した*** | sous le bureau |
| *はこ の **なか*** | dans la boîte |
| *いえ の **まえ*** | devant la maison |
| *いえ の **うしろ*** | derrière la maison |
| *えき の **となり*** | à côté de la gare |
| *えき の **ちかく*** (chikaku) | près de la gare |
| *A と B の **あいだ*** (aida) | entre A et B |

Mot à mot : « le dessus du bureau ».

## Deux phrases, deux idées
- *つくえの うえに **ほんが** あります。* — Il y a **un** livre sur le bureau.
- ***ほんは** つくえの うえに あります。* — **Le** livre est sur le bureau.

## Gauche, droite
*みぎ* (migi) droite, *ひだり* (hidari) gauche`,
  romanisation: {"うえ":"ue","なか":"naka","えきの となり":"eki no tonari","えきの した":"eki no shita","となりの えき":"tonari no eki","ねこは いすの したに います。":"neko wa isu no shita ni imasu","ねこは いすの したです。":"neko wa isu no shita desu"},
  exercices: [
    { type: "trous", question: "つくえの ___に ほんが あります。", indice: "dessus", reponses: ["うえ / 上"] },
    { type: "paires", paires: [["うえ", "dessus / au-dessus"], ["した", "dessous"], ["なか", "dedans"], ["まえ", "devant / avant"], ["となり", "à côté"]] },
    { type: "trous", question: "かばんの ___です。", indice: "dedans", reponses: ["なか / 中"] },
    { type: "ordre", question: "Le chat est sur la chaise.", mots: ["ねこは", "いすの", "うえに", "います。"], reponses: ["ねこは いすの うえに います。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« à côté de la gare »", options: ["えきの となり", "えきの した", "となりの えき"], reponse: "えきの となり" },
    { type: "dictee", audio: "くつは ベッドの したに あります。", traduction: "Les chaussures sont sous le lit.", reponses: ["くつは ベッドの したに あります。"] },
    { type: "traduction", sens: "fr-en", question: "Le chat est sous la chaise.", reponses: ["ねこは いすの したに います。 / 猫はいすの下にいます / 猫は椅子の下にいます / ねこは いすの したです。"] },
    { type: "ecoute", audio: "かぎは かばんの なかです。", traduction: "La clé est dans le sac.", options: ["かぎは かばんの なかです。", "えきの まえで あいましょう。", "ぎんこうは ゆうびんきょくの となりです。"], reponse: "かぎは かばんの なかです。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« みぎ »", options: ["droite", "gauche", "tout droit"], reponse: "droite" },
    { type: "ordre", question: "Il y a une rivière derrière la maison.", mots: ["いえの", "うしろに", "かわが", "あります。"], reponses: ["いえの うしろに かわが あります。"] },
    { type: "dictee", audio: "ぎんこうは ゆうびんきょくの となりです。", traduction: "La banque est à côté de la poste.", reponses: ["ぎんこうは ゆうびんきょくの となりです。"] },
  ],
});
