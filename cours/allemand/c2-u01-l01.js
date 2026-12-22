Cours.lecon("allemand", {
  id: "c2-u01-l01",
  titre: "Humour et ironie",
  objectifs: ["Reconnaître l'humour allemand", "Comprendre un jeu de mots", "Saisir des références"],
  vocabulaire: [
    { id: "de.der-witz", en: "der Witz", fr: "la blague", exemple: { en: "Kennst du einen guten Witz?", fr: "Tu connais une bonne blague ?" } },
    { id: "de.na-toll", en: "na toll", fr: "ah bravo (ironique)", exemple: { en: "Na toll, der Zug ist weg.", fr: "Ah bravo, le train est parti." } },
    { id: "de.der-feierabend", en: "der Feierabend", fr: "la fin de journée de travail", exemple: { en: "Endlich Feierabend!", fr: "Enfin la fin de la journée !" } },
    { id: "de.die-schadenfreude", en: "die Schadenfreude", fr: "la joie du malheur d'autrui", exemple: { en: "Schadenfreude ist die schönste Freude.", fr: "La joie mauvaise est la plus belle des joies." } },
    { id: "de.der-zeigefinger", en: "der Zeigefinger", fr: "l'index / le ton moralisateur", exemple: { en: "Er spricht immer mit erhobenem Zeigefinger.", fr: "Il parle toujours sur un ton moralisateur." } },
    { id: "de.jemanden-auf-den-arm-nehmen", en: "jemanden auf den Arm nehmen", fr: "faire marcher quelqu'un", exemple: { en: "Du nimmst mich auf den Arm!", fr: "Tu me fais marcher !" } },
  ],
  grammaire: `## L'ironie sèche
- ***Na toll!*** — Ah bravo.
- ***Das fängt ja gut an!*** — Ça commence bien !
- ***Du bist mir ja einer!*** — Toi alors !
- *Nicht schlecht!* — Pas mal = très bien ! (et *Nicht geschimpft ist genug gelobt* : ne pas gronder, c'est déjà féliciter)

## Jeux de mots
Les mots composés s'y prêtent : *der Kater* = le matou **et** la gueule de bois. *Ich habe einen Kater. — Wie heißt er denn?*

## Références
| Allusion | Origine |
|---|---|
| *des Pudels Kern* | *Faust* de Goethe : le fin mot de l'histoire |
| *Dinner for One* | sketch vu chaque 31 décembre : *The same procedure as every year* |
| *Wir schaffen das.* | Angela Merkel, 2015 |
| *Ostalgie* | *Ost* + *Nostalgie* : nostalgie de l'ex-RDA |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Na toll! » veut souvent dire", options: ["Ah bravo… (déçu)", "C'est génial !", "Salut !"], reponse: "Ah bravo… (déçu)" },
    { type: "paires", paires: [["der Witz", "la blague"], ["na toll", "ah bravo (ironique)"], ["der Feierabend", "la fin de journée de travail"], ["die Schadenfreude", "la joie du malheur d'autrui"], ["der Zeigefinger", "l'index / le ton moralisateur"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ich habe einen Kater. »", options: ["J'ai la gueule de bois (ou un chat).", "J'ai un traiteur.", "J'ai quatre ans."], reponse: "J'ai la gueule de bois (ou un chat)." },
    { type: "ordre", question: "Tu connais une bonne blague ?", mots: ["Kennst", "du", "einen", "guten", "Witz?"], reponses: ["Kennst du einen guten Witz?"] },
    { type: "trous", question: "Du nimmst mich auf den ___!", indice: "tu me fais marcher", reponses: ["Arm"] },
    { type: "dictee", audio: "Na toll, der Zug ist weg.", traduction: "Ah bravo, le train est parti.", reponses: ["Na toll, der Zug ist weg."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ostalgie »", options: ["nostalgie de la RDA", "douleur osseuse", "goût pour l'Orient"], reponse: "nostalgie de la RDA" },
    { type: "ecoute", audio: "Schadenfreude ist die schönste Freude.", traduction: "La joie mauvaise est la plus belle des joies.", options: ["Schadenfreude ist die schönste Freude.", "Er spricht immer mit erhobenem Zeigefinger.", "Du nimmst mich auf den Arm!"], reponse: "Schadenfreude ist die schönste Freude." },
    { type: "traduction", sens: "fr-en", question: "Tu connais une bonne blague ?", reponses: ["Kennst du einen guten Witz?"] },
    { type: "ordre", question: "Tu me fais marcher !", mots: ["Du", "nimmst", "mich", "auf", "den", "Arm!"], reponses: ["Du nimmst mich auf den Arm!"] },
    { type: "dictee", audio: "Er spricht immer mit erhobenem Zeigefinger.", traduction: "Il parle toujours sur un ton moralisateur.", reponses: ["Er spricht immer mit erhobenem Zeigefinger."] },
  ],
});
