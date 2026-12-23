Cours.lecon("espagnol", {
  id: "c2-u02-l02",
  titre: "La presse",
  objectifs: ["Décoder la presse", "Repérer l'information non confirmée", "Distinguer les genres d'articles"],
  vocabulaire: [
    { id: "es.el-titular", en: "el titular", fr: "le gros titre", exemple: { en: "Leí el titular esta mañana.", fr: "J'ai lu le gros titre ce matin." } },
    { id: "es.presunto", en: "presunto", fr: "présumé", exemple: { en: "El presunto ladrón fue detenido.", fr: "Le voleur présumé a été arrêté." } },
    { id: "es.habria-dimitido", en: "habría dimitido", fr: "aurait démissionné (dit-on)", exemple: { en: "El ministro habría dimitido anoche.", fr: "Le ministre aurait démissionné hier soir." } },
    { id: "es.la-fuente", en: "la fuente", fr: "la source", exemple: { en: "El periodista protege sus fuentes.", fr: "Le journaliste protège ses sources." } },
    { id: "es.desmentir", en: "desmentir", fr: "démentir", exemple: { en: "La actriz desmintió el rumor.", fr: "L'actrice a démenti la rumeur." } },
    { id: "es.el-editorial", en: "el editorial", fr: "l'éditorial", note: "Masculin ! La editorial = la maison d'édition.", exemple: { en: "El editorial critica la reforma.", fr: "L'éditorial critique la réforme." } },
  ],
  grammaire: `## Lire un article
Titre, chapeau (*entradilla*), puis cherchez **qui, quoi, où, quand**.

## La prudence du journaliste
| Forme | Sens |
|---|---|
| *presunto, supuesto* | présumé, prétendu |
| *el ministro **habría dimitido*** | il aurait démissionné, dit-on |
| *al parecer* | apparemment |
| *según fuentes cercanas a…* | selon des sources proches de… |
| *se desconoce…* | on ignore… |

Le conditionnel de rumeur vient du français : les puristes préfèrent *al parecer*.

## Du titre à la phrase
*Detenido un joven por robar un tren* → *La policía **ha detenido** a un joven por robar un tren.* Le participe en tête = passif raccourci.

## Les genres
*la noticia* (information), *el reportaje* (reportage), *la crónica*, *la columna* (chronique d'opinion), *la entrevista* (interview)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« el ministro habría dimitido » dans un journal", options: ["il aurait démissionné, dit-on", "il doit démissionner", "il a refusé de démissionner"], reponse: "il aurait démissionné, dit-on" },
    { type: "paires", paires: [["el titular", "le gros titre"], ["presunto", "présumé"], ["habría dimitido", "aurait démissionné (dit-on)"], ["la fuente", "la source"], ["desmentir", "démentir"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« el presunto ladrón »", options: ["le voleur présumé", "le voleur prétentieux", "le voleur pressé"], reponse: "le voleur présumé" },
    { type: "ordre", question: "J'ai lu le gros titre ce matin.", mots: ["Leí", "el", "titular", "esta", "mañana."], reponses: ["Leí el titular esta mañana."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« el editorial »", options: ["l'éditorial", "la maison d'édition", "l'éditeur"], reponse: "l'éditorial" },
    { type: "dictee", audio: "El presunto ladrón fue detenido.", traduction: "Le voleur présumé a été arrêté.", reponses: ["El presunto ladrón fue detenido."] },
    { type: "trous", question: "La actriz ___ el rumor. (desmentir, passé)", indice: "a démenti", reponses: ["desmintió"] },
    { type: "ecoute", audio: "El ministro habría dimitido anoche.", traduction: "Le ministre aurait démissionné hier soir.", options: ["El ministro habría dimitido anoche.", "El periodista protege sus fuentes.", "La actriz desmintió el rumor."], reponse: "El ministro habría dimitido anoche." },
    { type: "traduction", sens: "fr-en", question: "J'ai lu le gros titre ce matin.", reponses: ["Leí el titular esta mañana. / He leído el titular esta mañana. / Esta mañana he leído el titular."] },
    { type: "ordre", question: "L'éditorial critique la réforme.", mots: ["El", "editorial", "critica", "la", "reforma."], reponses: ["El editorial critica la reforma."] },
    { type: "dictee", audio: "La actriz desmintió el rumor.", traduction: "L'actrice a démenti la rumeur.", reponses: ["La actriz desmintió el rumor."] },
  ],
});
