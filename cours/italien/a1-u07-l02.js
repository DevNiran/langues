Cours.lecon("italien", {
  id: "a1-u07-l02",
  titre: "Les jours et les mois",
  objectifs: ["Dire le jour", "Donner la date", "Situer dans la semaine"],
  vocabulaire: [
    { id: "it.lunedi", en: "lunedì", fr: "lundi", exemple: { en: "Lunedì comincio il corso.", fr: "Lundi, je commence le cours." } },
    { id: "it.il-sabato", en: "il sabato", fr: "le samedi (chaque)", exemple: { en: "Il sabato gioco a calcio.", fr: "Le samedi, je joue au foot." } },
    { id: "it.oggi", en: "oggi", fr: "aujourd'hui", exemple: { en: "Oggi è giovedì.", fr: "Aujourd'hui, c'est jeudi." } },
    { id: "it.domani", en: "domani", fr: "demain", exemple: { en: "Domani è festa.", fr: "Demain, c'est férié." } },
    { id: "it.ieri", en: "ieri", fr: "hier", exemple: { en: "Ieri era il primo maggio.", fr: "Hier, c'était le premier mai." } },
    { id: "it.il-mese", en: "il mese", fr: "le mois", exemple: { en: "Il mese prossimo vado in Sicilia.", fr: "Le mois prochain, je vais en Sicile." } },
  ],
  grammaire: `## Les jours
*lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica* (féminin : ***la** domenica*)
- *lunedì* seul = ce lundi
- ***il** lunedì* = tous les lundis

## Les mois
*gennaio, febbraio, marzo, aprile, maggio, giugno, luglio, agosto, settembre, ottobre, novembre, dicembre*

## La date
*È **il** 12 marzo 2025.* — ***Il primo** maggio* pour le 1ᵉʳ.

## Les saisons
*in primavera, d'estate / in estate, in autunno, d'inverno / in inverno*`,
  exercices: [
    { type: "trous", question: "___ domenica dormo. (chaque dimanche)", indice: "le", reponses: ["La"] },
    { type: "paires", paires: [["lunedì", "lundi"], ["il sabato", "le samedi (chaque)"], ["oggi", "aujourd'hui"], ["domani", "demain"], ["ieri", "hier"]] },
    { type: "trous", question: "Oggi è ___ 12 marzo.", indice: "le", reponses: ["il"] },
    { type: "ordre", question: "Lundi, je commence le cours.", mots: ["Lunedì", "comincio", "il", "corso."], reponses: ["Lunedì comincio il corso."] },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, c'est mercredi.", reponses: ["Oggi è mercoledì."] },
    { type: "dictee", audio: "Il sabato gioco a calcio.", traduction: "Le samedi, je joue au foot.", reponses: ["Il sabato gioco a calcio."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "après « giovedì »", options: ["venerdì", "mercoledì", "sabato"], reponse: "venerdì" },
    { type: "ecoute", audio: "Oggi è giovedì.", traduction: "Aujourd'hui, c'est jeudi.", options: ["Oggi è giovedì.", "Domani è festa.", "Ieri era il primo maggio."], reponse: "Oggi è giovedì." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« juillet »", options: ["luglio", "giugno", "gennaio"], reponse: "luglio" },
    { type: "ordre", question: "Le mois prochain, je vais en Sicile.", mots: ["Il", "mese", "prossimo", "vado", "in", "Sicilia."], reponses: ["Il mese prossimo vado in Sicilia."] },
    { type: "dictee", audio: "Ieri era il primo maggio.", traduction: "Hier, c'était le premier mai.", reponses: ["Ieri era il primo maggio."] },
  ],
});
