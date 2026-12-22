Cours.lecon("russe", {
  id: "a1-u04-l02",
  titre: "Мой, моя, моё : les possessifs",
  objectifs: ["Dire mon, ton, son", "Accorder le possessif", "Demander à qui c'est"],
  vocabulaire: [
    { id: "ru.moy", en: "мой", fr: "mon", exemple: { en: "Это мой чемодан.", fr: "C'est ma valise." } },
    { id: "ru.moya", en: "моя", fr: "ma", exemple: { en: "Моя сестра живёт здесь.", fr: "Ma sœur habite ici." } },
    { id: "ru.moyo", en: "моё", fr: "mon / ma (neutre)", exemple: { en: "Моё имя Ольга.", fr: "Mon prénom est Olga." } },
    { id: "ru.moi", en: "мои", fr: "mes", exemple: { en: "Это мои дети.", fr: "Ce sont mes enfants." } },
    { id: "ru.yego", en: "его", fr: "son / sa (à lui)", note: "Se prononce « yi-VO ».", exemple: { en: "Это его машина.", fr: "C'est sa voiture (à lui)." } },
    { id: "ru.chey", en: "чей", fr: "à qui (est)", exemple: { en: "Чей это телефон?", fr: "À qui est ce téléphone ?" } },
  ],
  grammaire: `## Les possessifs
| | m. | f. | n. | pl. |
|---|---|---|---|---|
| mon | *мой* | *моя* | *моё* | *мои* |
| ton | *твой* | *твоя* | *твоё* | *твои* |
| notre | *наш* | *наша* | *наше* | *наши* |
| votre | *ваш* | *ваша* | *ваше* | *ваши* |

## Trois invariables
- ***его*** : à lui
- ***её*** : à elle
- ***их*** : à eux, à elles

*его машина, его дом, его дети* : aucun changement.

## À qui ?
***Чей** это дом? **Чья** это книга? **Чьё** это письмо? **Чьи** это дети?*`,
  exercices: [
    { type: "trous", question: "Это ___ сестра.", indice: "ma", reponses: ["моя"] },
    { type: "paires", paires: [["мой", "mon"], ["моя", "ma"], ["моё", "mon / ma (neutre)"], ["мои", "mes"], ["его", "son / sa (à lui)"]] },
    { type: "trous", question: "Это ___ дом.", indice: "mon", reponses: ["мой"] },
    { type: "ordre", question: "C'est ma valise.", mots: ["Это", "мой", "чемодан."], reponses: ["Это мой чемодан."] },
    { type: "trous", question: "Это ___ книга. (à elle)", indice: "son", reponses: ["её"] },
    { type: "dictee", audio: "Моя сестра живёт здесь.", traduction: "Ma sœur habite ici.", reponses: ["Моя сестра живёт здесь."] },
    { type: "traduction", sens: "fr-en", question: "Ce sont mes amis.", reponses: ["Это мои друзья."] },
    { type: "ecoute", audio: "Моё имя Ольга.", traduction: "Mon prénom est Olga.", options: ["Моё имя Ольга.", "Это мои дети.", "Это его машина."], reponse: "Моё имя Ольга." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« À qui est ce livre ? »", options: ["Чья это книга?", "Чей это книга?", "Кто это книга?"], reponse: "Чья это книга?" },
    { type: "ordre", question: "À qui est ce téléphone ?", mots: ["Чей", "это", "телефон?"], reponses: ["Чей это телефон?"] },
    { type: "dictee", audio: "Это его машина.", traduction: "C'est sa voiture (à lui).", reponses: ["Это его машина."] },
  ],
});
