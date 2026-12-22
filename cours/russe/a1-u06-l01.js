Cours.lecon("russe", {
  id: "a1-u06-l01",
  titre: "Les membres de la famille",
  objectifs: ["Nommer sa famille", "Présenter ses proches", "Former quelques pluriels"],
  vocabulaire: [
    { id: "ru.semya", en: "семья", fr: "famille", exemple: { en: "У нас большая семья.", fr: "Nous avons une grande famille." } },
    { id: "ru.roditeli", en: "родители", fr: "parents", exemple: { en: "Мои родители живут в деревне.", fr: "Mes parents vivent à la campagne." } },
    { id: "ru.otets", en: "отец", fr: "père", note: "Familier : папа.", exemple: { en: "Мой отец много работает.", fr: "Mon père travaille beaucoup." } },
    { id: "ru.sestra", en: "сестра", fr: "sœur", exemple: { en: "Моя сестра учится в школе.", fr: "Ma sœur va à l'école." } },
    { id: "ru.syn", en: "сын", fr: "fils", exemple: { en: "Наш сын очень высокий.", fr: "Notre fils est très grand." } },
    { id: "ru.babushka", en: "бабушка", fr: "grand-mère", exemple: { en: "Моя бабушка хорошо готовит.", fr: "Ma grand-mère cuisine bien." } },
  ],
  grammaire: `## La famille
| Masculin | Féminin |
|---|---|
| *отец, папа* | *мать, мама* |
| *брат* | *сестра* |
| *сын* | *дочь* |
| *дедушка* | *бабушка* |
| *дядя* oncle | *тётя* tante |
| *муж* mari | *жена* femme |

## Le pluriel : -ы, -и, -а
| Singulier | Pluriel |
|---|---|
| *студент* | *студент**ы*** |
| *сестра* | *сёстр**ы*** |
| *книга* | *книг**и*** (après г, к, х, ж, ш, ч, щ) |
| *окно* | *окн**а*** |

## Des pluriels à part
*брат → **братья**, сын → **сыновья**, друг → **друзья**, ребёнок → **дети**, человек → **люди***`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« мой муж »", options: ["mon mari", "ma femme", "mon homme"], reponse: "mon mari" },
    { type: "paires", paires: [["семья", "famille"], ["родители", "parents"], ["отец", "père"], ["сестра", "sœur"], ["сын", "fils"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « друг »", options: ["друзья", "други", "друга"], reponse: "друзья" },
    { type: "ordre", question: "Nous avons une grande famille.", mots: ["У", "нас", "большая", "семья."], reponses: ["У нас большая семья."] },
    { type: "trous", question: "Моя ___ хорошо готовит.", indice: "grand-mère", reponses: ["бабушка"] },
    { type: "dictee", audio: "Мои родители живут в деревне.", traduction: "Mes parents vivent à la campagne.", reponses: ["Мои родители живут в деревне."] },
    { type: "traduction", sens: "fr-en", question: "C'est ma sœur.", reponses: ["Это моя сестра."] },
    { type: "ecoute", audio: "Мой отец много работает.", traduction: "Mon père travaille beaucoup.", options: ["Мой отец много работает.", "Моя сестра учится в школе.", "Наш сын очень высокий."], reponse: "Мой отец много работает." },
    { type: "traduction", sens: "fr-en", question: "Mes parents vivent ici.", reponses: ["Мои родители живут здесь."] },
    { type: "ordre", question: "Ma grand-mère cuisine bien.", mots: ["Моя", "бабушка", "хорошо", "готовит."], reponses: ["Моя бабушка хорошо готовит."] },
    { type: "dictee", audio: "Наш сын очень высокий.", traduction: "Notre fils est très grand.", reponses: ["Наш сын очень высокий."] },
  ],
});
