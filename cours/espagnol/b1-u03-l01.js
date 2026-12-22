Cours.lecon("espagnol", {
  id: "b1-u03-l01",
  titre: "Ser et estar, niveau 2",
  objectifs: ["Choisir entre ser et estar avec un adjectif", "Connaître les doubles sens", "Éviter les gaffes"],
  vocabulaire: [
    { id: "es.estar-listo", en: "estar listo", fr: "être prêt", exemple: { en: "¿Estás listo para salir?", fr: "Es-tu prêt à sortir ?" } },
    { id: "es.ser-listo", en: "ser listo", fr: "être intelligent / malin", exemple: { en: "Tu hijo es muy listo.", fr: "Ton fils est très malin." } },
    { id: "es.estar-aburrido", en: "estar aburrido", fr: "s'ennuyer", exemple: { en: "Estoy aburrido en casa.", fr: "Je m'ennuie à la maison." } },
    { id: "es.ser-aburrido", en: "ser aburrido", fr: "être ennuyeux", exemple: { en: "Este libro es aburrido.", fr: "Ce livre est ennuyeux." } },
    { id: "es.estar-bueno", en: "estar bueno", fr: "être bon (goût) / être sexy", exemple: { en: "La sopa está muy buena.", fr: "La soupe est très bonne." } },
    { id: "es.ser-malo", en: "ser malo", fr: "être méchant / mauvais", exemple: { en: "El lobo es malo.", fr: "Le loup est méchant." } },
  ],
  grammaire: `## Un adjectif, deux sens
| Adjectif | ser | estar |
|---|---|---|
| listo | intelligent | prêt |
| aburrido | ennuyeux | qui s'ennuie |
| malo | méchant, mauvais | malade |
| bueno | bon, gentil | délicieux ; sexy (personne) |
| rico | riche | délicieux |
| verde | vert | pas mûr |
| seguro | sûr, sans danger | certain |
| vivo | vif | vivant |

## Attention à la gaffe
*Ana **es** buena* = Ana est gentille ; *Ana **está** buena* = elle est sexy.

## Être mort, marié
*Está muerto*, *está casado* : des résultats, donc **estar**. Un événement a lieu : **ser** — *La fiesta **es** en mi casa.*`,
  exercices: [
    { type: "trous", question: "___ aburrido, no hay nada que hacer. (yo)", indice: "je m'ennuie", reponses: ["Estoy"] },
    { type: "paires", paires: [["estar listo", "être prêt"], ["ser listo", "être intelligent / malin"], ["estar aburrido", "s'ennuyer"], ["ser aburrido", "être ennuyeux"], ["estar bueno", "être bon (goût) / être sexy"]] },
    { type: "trous", question: "La fiesta ___ en mi casa.", indice: "a lieu", reponses: ["es"] },
    { type: "ordre", question: "Es-tu prêt à sortir ?", mots: ["¿Estás", "listo", "para", "salir?"], reponses: ["¿Estás listo para salir?"] },
    { type: "traduction", sens: "fr-en", question: "Es-tu prêt ?", reponses: ["¿Estás listo? / ¿Estás lista?"] },
    { type: "dictee", audio: "Tu hijo es muy listo.", traduction: "Ton fils est très malin.", reponses: ["Tu hijo es muy listo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est malade. »", options: ["Está malo.", "Es malo.", "Es mal."], reponse: "Está malo." },
    { type: "ecoute", audio: "Estoy aburrido en casa.", traduction: "Je m'ennuie à la maison.", options: ["Estoy aburrido en casa.", "Este libro es aburrido.", "La sopa está muy buena."], reponse: "Estoy aburrido en casa." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mi tío es rico. »", options: ["Mon oncle est riche.", "Mon oncle est délicieux.", "Mon oncle est rigolo."], reponse: "Mon oncle est riche." },
    { type: "ordre", question: "Le loup est méchant.", mots: ["El", "lobo", "es", "malo."], reponses: ["El lobo es malo."] },
    { type: "dictee", audio: "La sopa está muy buena.", traduction: "La soupe est très bonne.", reponses: ["La sopa está muy buena."] },
  ],
});
