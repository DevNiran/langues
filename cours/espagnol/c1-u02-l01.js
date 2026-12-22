Cours.lecon("espagnol", {
  id: "c1-u02-l01",
  titre: "Les registres",
  objectifs: ["Changer de niveau de langue", "Comprendre un texte administratif", "Reconnaître l'argot"],
  vocabulaire: [
    { id: "es.estimado", en: "estimado", fr: "cher (lettre formelle)", exemple: { en: "Estimado señor Gómez:", fr: "Cher Monsieur Gómez," } },
    { id: "es.solicitar", en: "solicitar", fr: "solliciter / demander", exemple: { en: "Deseo solicitar una beca.", fr: "Je souhaite demander une bourse." } },
    { id: "es.adjuntar", en: "adjuntar", fr: "joindre", exemple: { en: "Le adjunto los documentos necesarios.", fr: "Je vous joins les documents nécessaires." } },
    { id: "es.currar", en: "currar", fr: "bosser (Espagne)", exemple: { en: "Mañana curro hasta las diez.", fr: "Demain, je bosse jusqu'à dix heures." } },
    { id: "es.la-pasta", en: "la pasta", fr: "le fric (Espagne) / les pâtes", exemple: { en: "No tengo pasta para salir.", fr: "Je n'ai pas de fric pour sortir." } },
    { id: "es.molar", en: "molar", fr: "être cool / kiffer (Espagne)", exemple: { en: "Me mola mucho tu casa.", fr: "Je kiffe trop ta maison." } },
  ],
  grammaire: `## Une même idée, trois tons
| Familier | Neutre | Soutenu |
|---|---|---|
| *currar* | *trabajar* | *desempeñar un cargo* |
| *la pasta* | *el dinero* | *los fondos* |
| *el curro* | *el trabajo* | *la ocupación* |
| *mogollón de* | *mucho* | *numerosos* |

## Le style administratif
- *El/la abajo firmante…* — le soussigné
- *Rogamos se presente…* — nous vous prions de vous présenter
- *en virtud de*, *a tenor de* — en vertu de
- le *que* disparaît : *Le ruego **me informe**.*

## Respect
*don / doña* + prénom : *don Antonio*. *Usted* s'écrit parfois *Vd.* ou *Ud.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« currar »", options: ["bosser", "courir", "guérir"], reponse: "bosser" },
    { type: "paires", paires: [["estimado", "cher (lettre formelle)"], ["solicitar", "solliciter / demander"], ["adjuntar", "joindre"], ["currar", "bosser (Espagne)"], ["la pasta", "le fric (Espagne) / les pâtes"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus soutenu :", options: ["Le ruego me informe.", "Dime algo, tío.", "¿Me lo cuentas?"], reponse: "Le ruego me informe." },
    { type: "ordre", question: "Cher Monsieur Gómez,", mots: ["Estimado", "señor", "Gómez:"], reponses: ["Estimado señor Gómez:"] },
    { type: "trous", question: "Le ___ los documentos. (joindre)", indice: "joins", reponses: ["adjunto"] },
    { type: "dictee", audio: "Deseo solicitar una beca.", traduction: "Je souhaite demander une bourse.", reponses: ["Deseo solicitar una beca."] },
    { type: "trous", question: "___ señor Gómez:", indice: "cher (formel)", reponses: ["Estimado"] },
    { type: "ecoute", audio: "Le adjunto los documentos necesarios.", traduction: "Je vous joins les documents nécessaires.", options: ["Le adjunto los documentos necesarios.", "Mañana curro hasta las diez.", "No tengo pasta para salir."], reponse: "Le adjunto los documentos necesarios." },
    { type: "traduction", sens: "fr-en", question: "Je souhaite demander une bourse.", reponses: ["Deseo solicitar una beca. / Quisiera solicitar una beca."] },
    { type: "ordre", question: "Je kiffe trop ta maison.", mots: ["Me", "mola", "mucho", "tu", "casa."], reponses: ["Me mola mucho tu casa."] },
    { type: "dictee", audio: "No tengo pasta para salir.", traduction: "Je n'ai pas de fric pour sortir.", reponses: ["No tengo pasta para salir."] },
  ],
});
