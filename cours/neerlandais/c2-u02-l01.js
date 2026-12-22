Cours.lecon("neerlandais", {
  id: "c2-u02-l01",
  titre: "Littérature et presse",
  objectifs: ["Lire un texte littéraire", "Décoder un titre de presse", "Repérer les formes anciennes"],
  vocabulaire: [
    { id: "nl.de-roman", en: "de roman", fr: "le roman", exemple: { en: "De roman speelt in Amsterdam.", fr: "Le roman se passe à Amsterdam." } },
    { id: "nl.de-schrijver", en: "de schrijver", fr: "l'écrivain", exemple: { en: "De schrijver won een prijs.", fr: "L'écrivain a remporté un prix." } },
    { id: "nl.de-kop", en: "de kop", fr: "le titre de presse / la tête (animal)", exemple: { en: "Ik las alleen de kop.", fr: "Je n'ai lu que le titre." } },
    { id: "nl.des", en: "des", fr: "du (ancien génitif)", exemple: { en: "Hij is de man des huizes.", fr: "C'est le maître de maison." } },
    { id: "nl.vermoedelijk", en: "vermoedelijk", fr: "présumé / vraisemblablement", exemple: { en: "De vermoedelijke dader is gepakt.", fr: "L'auteur présumé a été arrêté." } },
    { id: "nl.het-dagboek", en: "het dagboek", fr: "le journal intime", exemple: { en: "Het dagboek van Anne Frank is wereldberoemd.", fr: "Le journal d'Anne Frank est mondialement connu." } },
  ],
  grammaire: `## Un début célèbre
*Ik ben makelaar in koffie, en woon op de Lauriergracht, No 37.* (Multatuli, *Max Havelaar*, 1860)

« Je suis courtier en café, et j'habite au 37, Lauriergracht. » Le ton du commerçant satisfait annonce déjà la satire du système colonial.

## Vieux cas figés
| Forme | Sens |
|---|---|
| *de heer **des** huizes* | le maître de maison |
| *'**s** morgens* (= *des morgens*) | le matin |
| ***ter** plaatse* | sur place |
| ***ten** slotte* | enfin |
| *in **der** minne* | à l'amiable |
| *Den Haag, 's-Gravenhage* | « le bois du comte » |

## Les titres
- articles et auxiliaires supprimés : *Man aangehouden na inbraak* — Un homme arrêté après un cambriolage
- *zou* = information non confirmée`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 's morgens » vient de", options: ["des morgens", "is morgens", "als morgens"], reponse: "des morgens" },
    { type: "paires", paires: [["de roman", "le roman"], ["de schrijver", "l'écrivain"], ["de kop", "le titre de presse / la tête (animal)"], ["des", "du (ancien génitif)"], ["vermoedelijk", "présumé / vraisemblablement"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Man aangehouden »", options: ["un homme a été arrêté", "un homme s'est arrêté", "l'homme tient bon"], reponse: "un homme a été arrêté" },
    { type: "ordre", question: "Le roman se passe à Amsterdam.", mots: ["De", "roman", "speelt", "in", "Amsterdam."], reponses: ["De roman speelt in Amsterdam."] },
    { type: "trous", question: "de heer ___ huizes", indice: "de la (ancien)", reponses: ["des"] },
    { type: "dictee", audio: "De schrijver won een prijs.", traduction: "L'écrivain a remporté un prix.", reponses: ["De schrijver won een prijs."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Multatuli est l'auteur de", options: ["Max Havelaar", "Het Achterhuis", "De Aanslag"], reponse: "Max Havelaar" },
    { type: "ecoute", audio: "Ik las alleen de kop.", traduction: "Je n'ai lu que le titre.", options: ["Ik las alleen de kop.", "Hij is de man des huizes.", "De vermoedelijke dader is gepakt."], reponse: "Ik las alleen de kop." },
    { type: "traduction", sens: "fr-en", question: "Le roman se passe à Amsterdam.", reponses: ["De roman speelt in Amsterdam. / De roman speelt zich af in Amsterdam."] },
    { type: "ordre", question: "Le journal d'Anne Frank est mondialement connu.", mots: ["Het", "dagboek", "van", "Anne", "Frank", "is", "wereldberoemd."], reponses: ["Het dagboek van Anne Frank is wereldberoemd."] },
    { type: "dictee", audio: "De vermoedelijke dader is gepakt.", traduction: "L'auteur présumé a été arrêté.", reponses: ["De vermoedelijke dader is gepakt."] },
  ],
});
