Cours.lecon("neerlandais", {
  id: "a2-u06-l01",
  titre: "Kom! Wacht even! : l'impératif",
  objectifs: ["Donner un ordre", "L'adoucir", "Interdire"],
  vocabulaire: [
    { id: "nl.kom", en: "kom", fr: "viens", exemple: { en: "Kom eens hier!", fr: "Viens un peu ici !" } },
    { id: "nl.wacht", en: "wacht", fr: "attends", exemple: { en: "Wacht even, ik kom!", fr: "Attends un peu, j'arrive !" } },
    { id: "nl.vergeet-niet", en: "vergeet niet", fr: "n'oublie pas", exemple: { en: "Vergeet je paspoort niet!", fr: "N'oublie pas ton passeport !" } },
    { id: "nl.ga-zitten", en: "ga zitten", fr: "assieds-toi", exemple: { en: "Ga maar zitten, hoor.", fr: "Assieds-toi donc." } },
    { id: "nl.komt-u-binnen", en: "komt u binnen", fr: "entrez (poli)", exemple: { en: "Komt u binnen, mevrouw.", fr: "Entrez, madame." } },
    { id: "nl.pas-op", en: "pas op", fr: "attention", exemple: { en: "Pas op, de trap is nat!", fr: "Attention, l'escalier est mouillé !" } },
  ],
  grammaire: `## Une seule forme : le radical
***Kom! Wacht! Kijk! Luister!*** — pour une ou plusieurs personnes.

Un seul verbe à part : *zijn → **wees*** : ***Wees** voorzichtig!* — Sois prudent !

## Avec u
*Verbe + u* : ***Komt u** binnen! **Gaat u** zitten!*

## Verbes séparables
*opstaan → **Sta op**! ; meekomen → **Kom mee**!*

## Adoucir
*even, eens, maar* : *Kom **maar** binnen.* — *Wacht **even**.* — *Kijk **eens**!*

## Interdire
| Forme | Exemple |
|---|---|
| verbe + *niet* | *Doe dat **niet**!* |
| panneau : *niet* + infinitif | ***Niet** roken!* |
| *geen* + nom | *Maak **geen** lawaai!* (Ne fais pas de bruit !) |`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Attends un peu !", reponses: ["Wacht even!"] },
    { type: "paires", paires: [["kom", "viens"], ["wacht", "attends"], ["vergeet niet", "n'oublie pas"], ["ga zitten", "assieds-toi"], ["komt u binnen", "entrez (poli)"]] },
    { type: "trous", question: "___ voorzichtig! (zijn)", indice: "sois", reponses: ["Wees"] },
    { type: "ordre", question: "Viens un peu ici !", mots: ["Kom", "eens", "hier!"], reponses: ["Kom eens hier!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Lève-toi ! »", options: ["Sta op!", "Opsta!", "Staat je op!"], reponse: "Sta op!" },
    { type: "dictee", audio: "Wacht even, ik kom!", traduction: "Attends un peu, j'arrive !", reponses: ["Wacht even, ik kom!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le panneau « interdit de fumer » :", options: ["Niet roken!", "Geen roken doe!", "Rook je niet!"], reponse: "Niet roken!" },
    { type: "ecoute", audio: "Vergeet je paspoort niet!", traduction: "N'oublie pas ton passeport !", options: ["Vergeet je paspoort niet!", "Ga maar zitten, hoor.", "Komt u binnen, mevrouw."], reponse: "Vergeet je paspoort niet!" },
    { type: "trous", question: "___ u binnen, mevrouw. (komen)", indice: "entrez", reponses: ["Komt"] },
    { type: "ordre", question: "Attention, l'escalier est mouillé !", mots: ["Pas", "op,", "de", "trap", "is", "nat!"], reponses: ["Pas op, de trap is nat!"] },
    { type: "dictee", audio: "Komt u binnen, mevrouw.", traduction: "Entrez, madame.", reponses: ["Komt u binnen, mevrouw."] },
  ],
});
