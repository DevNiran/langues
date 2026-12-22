Cours.lecon("anglais", {
  id: "a2-u01-l04",
  titre: "Raconter une histoire",
  objectifs: ["Construire un récit clair", "Utiliser les mots de liaison du temps", "Réagir à une histoire"],
  vocabulaire: [
    { id: "en.first", en: "first", fr: "d'abord", exemple: { en: "First, we went to the station.", fr: "D'abord, nous sommes allés à la gare." } },
    { id: "en.after-that", en: "after that", fr: "après ça", exemple: { en: "After that, we had lunch.", fr: "Après ça, nous avons déjeuné." } },
    { id: "en.in-the-end", en: "in the end", fr: "finalement / à la fin", exemple: { en: "In the end, everything was fine.", fr: "Finalement, tout s'est bien passé." } },
    { id: "en.one-day", en: "one day", fr: "un jour", exemple: { en: "One day, I met an old friend.", fr: "Un jour, j'ai rencontré un vieil ami." } },
    { id: "en.luckily", en: "luckily", fr: "heureusement", exemple: { en: "Luckily, nobody was hurt.", fr: "Heureusement, personne n'a été blessé." } },
    { id: "en.unfortunately", en: "unfortunately", fr: "malheureusement", exemple: { en: "Unfortunately, the shop was closed.", fr: "Malheureusement, le magasin était fermé." } },
    { id: "en.story", en: "story", fr: "histoire", exemple: { en: "He told us a funny story.", fr: "Il nous a raconté une histoire drôle." } },
    { id: "en.really", en: "really?", fr: "vraiment ?", exemple: { en: "Really? What happened next?", fr: "Vraiment ? Que s'est-il passé ensuite ?" } },
  ],
  grammaire: `## Le plan d'une bonne histoire
1 — Le décor (passé continu) : *It was raining and I was waiting for the bus.*

2 — L'événement (prétérit) : *Suddenly, a man fell.*

3 — La suite : *First, I helped him. Then I called a doctor.*

4 — La fin : *In the end, he was fine.*

## Réagir
- *Really?* — Vraiment ?
- *No way!* — Pas possible !
- *What happened next?* — Et ensuite ?
- *That's awful!* — C'est affreux !

## In the end / at the end
- *in the end* = finalement
- *at the end **of** the film* = à la fin du film`,
  exercices: [
    { type: "trous", question: "In the ___, everything was fine.", indice: "fin", reponses: ["end"] },
    { type: "paires", paires: [["first", "d'abord"], ["after that", "après ça"], ["in the end", "finalement / à la fin"], ["one day", "un jour"], ["luckily", "heureusement"]] },
    { type: "trous", question: "He ___ (tell) us a story.", indice: "raconter", reponses: ["told"] },
    { type: "ordre", question: "D'abord, nous sommes allés à la gare.", mots: ["First,", "we", "went", "to", "the", "station."], reponses: ["First, we went to the station."] },
    { type: "traduction", sens: "fr-en", question: "Malheureusement, le magasin était fermé.", reponses: ["Unfortunately, the shop was closed. / Unfortunately, the store was closed."] },
    { type: "dictee", audio: "After that, we had lunch.", traduction: "Après ça, nous avons déjeuné.", reponses: ["After that, we had lunch."] },
    { type: "traduction", sens: "fr-en", question: "Que s'est-il passé ensuite ?", reponses: ["What happened next? / What happened then? / What happened after that?"] },
    { type: "ecoute", audio: "In the end, everything was fine.", traduction: "Finalement, tout s'est bien passé.", options: ["In the end, everything was fine.", "One day, I met an old friend.", "Luckily, nobody was hurt."], reponse: "In the end, everything was fine." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« à la fin du film »", options: ["at the end of the film", "in the end the film", "finally of the film"], reponse: "at the end of the film" },
    { type: "ordre", question: "Vraiment ? Que s'est-il passé ensuite ?", mots: ["Really?", "What", "happened", "next?"], reponses: ["Really? What happened next?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quel temps pour le décor ?", options: ["It was raining.", "It rains.", "It is going to rain."], reponse: "It was raining." },
    { type: "dictee", audio: "He told us a funny story.", traduction: "Il nous a raconté une histoire drôle.", reponses: ["He told us a funny story."] },
  ],
});
