Cours.lecon("italien", {
  id: "c2-u02-l02",
  titre: "La presse",
  objectifs: ["Décoder un titre de presse", "Repérer l'information non confirmée", "Connaître le vocabulaire politique"],
  vocabulaire: [
    { id: "it.il-titolo", en: "il titolo", fr: "le titre", exemple: { en: "Ho letto solo il titolo.", fr: "Je n'ai lu que le titre." } },
    { id: "it.avrebbe", en: "avrebbe", fr: "aurait (dit-on)", exemple: { en: "Il ladro avrebbe agito da solo.", fr: "Le voleur aurait agi seul." } },
    { id: "it.il-governo", en: "il governo", fr: "le gouvernement", exemple: { en: "Il governo ha approvato la legge.", fr: "Le gouvernement a approuvé la loi." } },
    { id: "it.lo-sciopero", en: "lo sciopero", fr: "la grève", exemple: { en: "Domani c'è sciopero dei treni.", fr: "Demain, il y a grève des trains." } },
    { id: "it.dimettersi", en: "dimettersi", fr: "démissionner (d'une fonction)", exemple: { en: "Il ministro si è dimesso ieri.", fr: "Le ministre a démissionné hier." } },
    { id: "it.il-giornalista", en: "il giornalista", fr: "le journaliste", exemple: { en: "Il giornalista cita le sue fonti.", fr: "Le journaliste cite ses sources." } },
  ],
  grammaire: `## Lire un titre
| Titre | Phrase complète |
|---|---|
| *Maltempo, scuole chiuse al Sud* | *A causa del maltempo, le scuole **sono** chiuse.* |
| *Governo, sì alla riforma* | *Il governo **ha approvato** la riforma.* |
| *Rapina in centro, due arresti* | *Dopo una rapina, la polizia **ha arrestato** due persone.* |

Le **thème** d'abord, une virgule, puis l'information : ni verbe ni article.

## Conditionnel = non confirmé
*Il ministro **sarebbe** pronto a dimettersi.* — Il serait prêt à démissionner, dit-on.

## Citer ses sources
*secondo fonti vicine al governo* (selon des sources proches), *stando a…* (à en croire), *a quanto pare* (à ce qu'il paraît)

## Les noms qui remplacent
| On lit | On comprend |
|---|---|
| *Palazzo Chigi* | le chef du gouvernement |
| *il Quirinale* | le président de la République |
| *il Viminale* | le ministère de l'Intérieur |
| *la Farnesina* | les Affaires étrangères |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il ministro sarebbe pronto a dimettersi. »", options: ["Il serait prêt à démissionner, dit-on.", "Il devrait démissionner.", "Il a démissionné."], reponse: "Il serait prêt à démissionner, dit-on." },
    { type: "paires", paires: [["il titolo", "le titre"], ["avrebbe", "aurait (dit-on)"], ["il governo", "le gouvernement"], ["lo sciopero", "la grève"], ["dimettersi", "démissionner (d'une fonction)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« il Quirinale » désigne", options: ["le président de la République", "la police", "le football"], reponse: "le président de la République" },
    { type: "ordre", question: "Je n'ai lu que le titre.", mots: ["Ho", "letto", "solo", "il", "titolo."], reponses: ["Ho letto solo il titolo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« a quanto pare »", options: ["à ce qu'il paraît", "à part égale", "combien ça coûte"], reponse: "à ce qu'il paraît" },
    { type: "dictee", audio: "Il ladro avrebbe agito da solo.", traduction: "Le voleur aurait agi seul.", reponses: ["Il ladro avrebbe agito da solo."] },
    { type: "trous", question: "Domani c'è ___ dei treni.", indice: "grève", reponses: ["sciopero"] },
    { type: "ecoute", audio: "Il governo ha approvato la legge.", traduction: "Le gouvernement a approuvé la loi.", options: ["Il governo ha approvato la legge.", "Domani c'è sciopero dei treni.", "Il ministro si è dimesso ieri."], reponse: "Il governo ha approvato la legge." },
    { type: "traduction", sens: "fr-en", question: "Je n'ai lu que le titre.", reponses: ["Ho letto solo il titolo. / Ho letto soltanto il titolo."] },
    { type: "ordre", question: "Le journaliste cite ses sources.", mots: ["Il", "giornalista", "cita", "le", "sue", "fonti."], reponses: ["Il giornalista cita le sue fonti."] },
    { type: "dictee", audio: "Il ministro si è dimesso ieri.", traduction: "Le ministre a démissionné hier.", reponses: ["Il ministro si è dimesso ieri."] },
  ],
});
