Cours.lecon("neerlandais", {
  id: "a2-u03-l03",
  titre: "Ik denk dat… : rapporter une idée",
  objectifs: ["Relier avec dat", "Donner un avis", "Mettre le verbe à la fin"],
  vocabulaire: [
    { id: "nl.dat", en: "dat", fr: "que", exemple: { en: "Ik denk dat hij komt.", fr: "Je pense qu'il vient." } },
    { id: "nl.denken", en: "denken", fr: "penser", exemple: { en: "Wat denk jij ervan?", fr: "Qu'en penses-tu ?" } },
    { id: "nl.belangrijk", en: "belangrijk", fr: "important", exemple: { en: "Het is belangrijk dat je komt.", fr: "C'est important que tu viennes." } },
    { id: "nl.zeker", en: "zeker", fr: "sûr / certainement", exemple: { en: "Ben je zeker van je antwoord?", fr: "Es-tu sûr de ta réponse ?" } },
    { id: "nl.hopen", en: "hopen", fr: "espérer", exemple: { en: "Ik hoop dat je wint.", fr: "J'espère que tu gagnes." } },
    { id: "nl.zeggen", en: "zeggen", fr: "dire", exemple: { en: "Zij zegt dat ze ziek is.", fr: "Elle dit qu'elle est malade." } },
  ],
  grammaire: `## Dat : verbe à la fin
*Hij komt morgen.* → *Ik denk **dat** hij morgen **komt**.*

## Jamais facultatif
Contrairement à l'anglais, on ne supprime pas *dat* : *Ik denk **dat** hij komt.*

## Après quoi ?
- penser, dire : *ik denk, ik vind, ik geloof, ik hoop, ik weet, hij zegt*
- *het is* + adjectif : *het is leuk / belangrijk / jammer **dat**…*

## Pas de subjonctif
« Il est important que tu **viennes** » → *Het is belangrijk dat je **komt**.*

## Oui, non : van wel, van niet
*Komt hij? — Ik denk **van wel**.* (Je pense que oui.) — *Ik denk **van niet**.* (Je pense que non.)`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je pense qu'il vient.", reponses: ["Ik denk dat hij komt."] },
    { type: "paires", paires: [["dat", "que"], ["denken", "penser"], ["belangrijk", "important"], ["zeker", "sûr / certainement"], ["hopen", "espérer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Zij zegt dat… »", options: ["ze ziek is", "ze is ziek", "is ze ziek"], reponse: "ze ziek is" },
    { type: "ordre", question: "Je pense qu'il vient.", mots: ["Ik", "denk", "dat", "hij", "komt."], reponses: ["Ik denk dat hij komt."] },
    { type: "trous", question: "Het is belangrijk ___ je komt.", indice: "que", reponses: ["dat"] },
    { type: "dictee", audio: "Wat denk jij ervan?", traduction: "Qu'en penses-tu ?", reponses: ["Wat denk jij ervan?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je pense que oui. »", options: ["Ik denk van wel.", "Ik denk dat ja.", "Ik denk ja."], reponse: "Ik denk van wel." },
    { type: "ecoute", audio: "Het is belangrijk dat je komt.", traduction: "C'est important que tu viennes.", options: ["Het is belangrijk dat je komt.", "Ben je zeker van je antwoord?", "Ik hoop dat je wint."], reponse: "Het is belangrijk dat je komt." },
    { type: "traduction", sens: "fr-en", question: "J'espère que tu gagnes.", reponses: ["Ik hoop dat je wint. / Ik hoop dat jij wint."] },
    { type: "ordre", question: "Elle dit qu'elle est malade.", mots: ["Zij", "zegt", "dat", "ze", "ziek", "is."], reponses: ["Zij zegt dat ze ziek is."] },
    { type: "dictee", audio: "Ik hoop dat je wint.", traduction: "J'espère que tu gagnes.", reponses: ["Ik hoop dat je wint."] },
  ],
});
