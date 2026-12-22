Cours.lecon("espagnol", {
  id: "a2-u06-l01",
  titre: "Ven, dime, hazlo",
  objectifs: ["Donner un ordre à un ami", "Retenir huit impératifs courts", "Coller les pronoms"],
  vocabulaire: [
    { id: "es.ven", en: "ven", fr: "viens", exemple: { en: "¡Ven aquí, por favor!", fr: "Viens ici, s'il te plaît !" } },
    { id: "es.dime", en: "dime", fr: "dis-moi", exemple: { en: "Dime la verdad.", fr: "Dis-moi la vérité." } },
    { id: "es.haz", en: "haz", fr: "fais", exemple: { en: "Haz lo que quieras.", fr: "Fais ce que tu veux." } },
    { id: "es.escucha", en: "escucha", fr: "écoute", exemple: { en: "Escucha bien esta canción.", fr: "Écoute bien cette chanson." } },
    { id: "es.pon", en: "pon", fr: "mets", exemple: { en: "Pon la mesa, por favor.", fr: "Mets la table, s'il te plaît." } },
    { id: "es.espera", en: "espera", fr: "attends", exemple: { en: "¡Espera un momento!", fr: "Attends un moment !" } },
  ],
  grammaire: `## Tú : comme il / elle au présent
*habla* (parle), *come* (mange), *abre* (ouvre)

## Huit irréguliers
*di* (decir), *haz* (hacer), *ve* (ir), *pon* (poner), *sal* (salir), *sé* (ser), *ten* (tener), *ven* (venir)

## Vosotros et usted
- vosotros : -r devient **-d** — *hablad, comed, venid*
- usted : la voyelle s'inverse — *hable, coma, venga*

## Les pronoms se collent
*di + me = **dime***, *haz + lo = **hazlo***, *espera + me = **espérame*** (on ajoute l'accent)`,
  exercices: [
    { type: "trous", question: "¡___ aquí! (venir)", indice: "viens", reponses: ["Ven"] },
    { type: "paires", paires: [["ven", "viens"], ["dime", "dis-moi"], ["haz", "fais"], ["escucha", "écoute"], ["pon", "mets"]] },
    { type: "trous", question: "___ la verdad. (à moi)", indice: "dis-moi", reponses: ["Dime"] },
    { type: "ordre", question: "Viens ici, s'il te plaît !", mots: ["¡Ven", "aquí,", "por", "favor!"], reponses: ["¡Ven aquí, por favor!"] },
    { type: "traduction", sens: "fr-en", question: "Fais-le !", reponses: ["¡Hazlo!"] },
    { type: "dictee", audio: "Dime la verdad.", traduction: "Dis-moi la vérité.", reponses: ["Dime la verdad."] },
    { type: "traduction", sens: "fr-en", question: "Attends-moi !", reponses: ["¡Espérame!"] },
    { type: "ecoute", audio: "Haz lo que quieras.", traduction: "Fais ce que tu veux.", options: ["Haz lo que quieras.", "Escucha bien esta canción.", "Pon la mesa, por favor."], reponse: "Haz lo que quieras." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un inconnu (usted) :", options: ["Hable más despacio.", "Habla más despacio, tío.", "Hablad despacio."], reponse: "Hable más despacio." },
    { type: "ordre", question: "Attends un moment !", mots: ["¡Espera", "un", "momento!"], reponses: ["¡Espera un momento!"] },
    { type: "dictee", audio: "Pon la mesa, por favor.", traduction: "Mets la table, s'il te plaît.", reponses: ["Pon la mesa, por favor."] },
  ],
});
