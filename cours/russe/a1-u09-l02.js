Cours.lecon("russe", {
  id: "a1-u09-l02",
  titre: "Куда ? Aller quelque part",
  objectifs: ["Dire où l'on va", "Distinguer где et куда", "Conjuguer идти et ехать"],
  vocabulaire: [
    { id: "ru.kuda", en: "куда", fr: "où (direction)", exemple: { en: "Куда ты идёшь?", fr: "Où vas-tu ?" } },
    { id: "ru.idti", en: "идти", fr: "aller (à pied)", exemple: { en: "Я иду в магазин.", fr: "Je vais au magasin." } },
    { id: "ru.yekhat", en: "ехать", fr: "aller (en véhicule)", exemple: { en: "Мы едем в Петербург.", fr: "Nous allons à Saint-Pétersbourg." } },
    { id: "ru.domoy", en: "домой", fr: "à la maison (direction)", exemple: { en: "Я иду домой.", fr: "Je rentre à la maison." } },
    { id: "ru.tuda", en: "туда", fr: "là-bas (direction)", exemple: { en: "Не ходи туда!", fr: "Ne va pas là-bas !" } },
    { id: "ru.na-poyezde", en: "на поезде", fr: "en train", exemple: { en: "Они едут на поезде.", fr: "Ils y vont en train." } },
  ],
  grammaire: `## Même préposition, autre cas
| Где? (où l'on est) | Куда? (où l'on va) |
|---|---|
| prépositionnel | **accusatif** |
| *Я в школ**е**.* | *Я иду в школ**у**.* |
| *Я на работ**е**.* | *Я иду на работ**у**.* |
| *Я в театр**е**.* | *Я иду в театр.* |
| *дома, здесь, там* | *домой, сюда, туда* |

## À pied ou en véhicule ?
| | идти | ехать |
|---|---|---|
| я | *иду* | *еду* |
| ты | *идёшь* | *едешь* |
| он | *идёт* | *едет* |
| мы | *идём* | *едем* |
| вы | *идёте* | *едете* |
| они | *идут* | *едут* |

## En… : на + prépositionnel
*на машине, на автобусе, на метро* ; à pied : *пешком*`,
  exercices: [
    { type: "trous", question: "___ ты идёшь?", indice: "où (direction)", reponses: ["Куда"] },
    { type: "paires", paires: [["куда", "où (direction)"], ["идти", "aller (à pied)"], ["ехать", "aller (en véhicule)"], ["домой", "à la maison (direction)"], ["туда", "là-bas (direction)"]] },
    { type: "trous", question: "Я иду в ___ (школа).", indice: "école", reponses: ["школу"] },
    { type: "ordre", question: "Où vas-tu ?", mots: ["Куда", "ты", "идёшь?"], reponses: ["Куда ты идёшь?"] },
    { type: "trous", question: "Мы ___ на поезде. (ехать)", indice: "allons", reponses: ["едем"] },
    { type: "dictee", audio: "Я иду в магазин.", traduction: "Je vais au magasin.", reponses: ["Я иду в магазин."] },
    { type: "traduction", sens: "fr-en", question: "Je rentre à la maison. (à pied)", reponses: ["Я иду домой."] },
    { type: "ecoute", audio: "Мы едем в Петербург.", traduction: "Nous allons à Saint-Pétersbourg.", options: ["Мы едем в Петербург.", "Я иду домой.", "Не ходи туда!"], reponse: "Мы едем в Петербург." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis au théâtre. »", options: ["Я в театре.", "Я в театр.", "Я иду театре."], reponse: "Я в театре." },
    { type: "ordre", question: "Ils y vont en train.", mots: ["Они", "едут", "на", "поезде."], reponses: ["Они едут на поезде."] },
    { type: "dictee", audio: "Не ходи туда!", traduction: "Ne va pas là-bas !", reponses: ["Не ходи туда!"] },
  ],
});
