Cours.lecon("espagnol", {
  id: "a1-u04-l03",
  titre: "Hay : il y a",
  objectifs: ["Dire ce qu'il y a", "Distinguer hay et está", "Demander s'il y a"],
  vocabulaire: [
    { id: "es.hay", en: "hay", fr: "il y a", exemple: { en: "Hay un banco aquí.", fr: "Il y a une banque ici." } },
    { id: "es.no-hay", en: "no hay", fr: "il n'y a pas", exemple: { en: "No hay leche en casa.", fr: "Il n'y a pas de lait à la maison." } },
    { id: "es.la-calle", en: "la calle", fr: "la rue", exemple: { en: "Hay mucha gente en la calle.", fr: "Il y a beaucoup de monde dans la rue." } },
    { id: "es.mucho", en: "mucho", fr: "beaucoup de", exemple: { en: "Hay muchos coches.", fr: "Il y a beaucoup de voitures." } },
    { id: "es.el-supermercado", en: "el supermercado", fr: "le supermarché", exemple: { en: "¿Hay un supermercado cerca?", fr: "Y a-t-il un supermarché près d'ici ?" } },
    { id: "es.la-mesa", en: "la mesa", fr: "la table", exemple: { en: "Las llaves están en la mesa.", fr: "Les clés sont sur la table." } },
  ],
  grammaire: `## Hay ne change jamais
*Hay un gato.* — *Hay tres gatos.* : une seule forme, singulier ou pluriel.

## Hay ou está ?
| hay | está / están |
|---|---|
| chose **non précise** : un, dos, muchos | chose **précise** : el, la, mi |
| *Hay **un** banco.* | ***El** banco está aquí.* |

« Hay el banco » est **faux**.

## Mucho s'accorde
*much**o** ruido*, *much**a** gente*, *much**os** coches*, *much**as** casas*`,
  exercices: [
    { type: "trous", question: "___ un hotel en esta calle.", indice: "il y a", reponses: ["Hay"] },
    { type: "paires", paires: [["hay", "il y a"], ["no hay", "il n'y a pas"], ["la calle", "la rue"], ["mucho", "beaucoup de"], ["el supermercado", "le supermarché"]] },
    { type: "trous", question: "El hotel ___ en esta calle.", indice: "est", reponses: ["está"] },
    { type: "ordre", question: "Il y a une banque ici.", mots: ["Hay", "un", "banco", "aquí."], reponses: ["Hay un banco aquí."] },
    { type: "traduction", sens: "fr-en", question: "Il n'y a pas de lait.", reponses: ["No hay leche."] },
    { type: "dictee", audio: "No hay leche en casa.", traduction: "Il n'y a pas de lait à la maison.", reponses: ["No hay leche en casa."] },
    { type: "traduction", sens: "fr-en", question: "Il y a beaucoup de voitures.", reponses: ["Hay muchos coches. / Hay muchos carros."] },
    { type: "ecoute", audio: "Hay mucha gente en la calle.", traduction: "Il y a beaucoup de monde dans la rue.", options: ["Hay mucha gente en la calle.", "Hay muchos coches.", "¿Hay un supermercado cerca?"], reponse: "Hay mucha gente en la calle." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Hay una farmacia.", "Hay la farmacia.", "Está una farmacia hay."], reponse: "Hay una farmacia." },
    { type: "ordre", question: "Les clés sont sur la table.", mots: ["Las", "llaves", "están", "en", "la", "mesa."], reponses: ["Las llaves están en la mesa."] },
    { type: "dictee", audio: "¿Hay un supermercado cerca?", traduction: "Y a-t-il un supermarché près d'ici ?", reponses: ["¿Hay un supermercado cerca?"] },
  ],
});
