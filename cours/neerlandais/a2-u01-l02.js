Cours.lecon("neerlandais", {
  id: "a2-u01-l02",
  titre: "Ik ben gegaan",
  objectifs: ["Employer zijn au passé", "Savoir quels verbes le prennent", "Raconter un déplacement"],
  vocabulaire: [
    { id: "nl.ik-ben-gegaan", en: "ik ben gegaan", fr: "je suis allé", exemple: { en: "Ik ben naar huis gegaan.", fr: "Je suis rentré à la maison." } },
    { id: "nl.gekomen", en: "gekomen", fr: "venu", exemple: { en: "Zij is te laat gekomen.", fr: "Elle est venue trop tard." } },
    { id: "nl.gebleven", en: "gebleven", fr: "resté", exemple: { en: "Hij is thuis gebleven.", fr: "Il est resté à la maison." } },
    { id: "nl.geweest", en: "geweest", fr: "été", exemple: { en: "Ben je ooit in Rome geweest?", fr: "Es-tu déjà allé à Rome ?" } },
    { id: "nl.begonnen", en: "begonnen", fr: "commencé", exemple: { en: "De film is al begonnen.", fr: "Le film a déjà commencé." } },
    { id: "nl.gebeurd", en: "gebeurd", fr: "arrivé (événement)", exemple: { en: "Wat is er gebeurd?", fr: "Que s'est-il passé ?" } },
  ],
  grammaire: `## Zijn pour…
- **un changement** de lieu ou d'état : *gaan, komen, vertrekken, vallen, sterven, worden*
- ***zijn, blijven, beginnen, stoppen, gebeuren***

## Un même verbe, deux auxiliaires
| Avec destination : zijn | Sans : hebben |
|---|---|
| *Ik **ben naar** Gent gefietst.* | *Ik **heb** gefietst.* |
| *Ik **ben naar** school gelopen.* | *Ik **heb** veel gelopen.* |

## Pas d'accord
*Zij is **gekomen**.* — *Wij zijn **gekomen**.*

## J'ai été
*Ik **ben** geweest* — pas « ik heb geweest ».`,
  exercices: [
    { type: "trous", question: "Ik ___ naar huis gegaan.", indice: "suis", reponses: ["ben"] },
    { type: "paires", paires: [["ik ben gegaan", "je suis allé"], ["gekomen", "venu"], ["gebleven", "resté"], ["geweest", "été"], ["begonnen", "commencé"]] },
    { type: "trous", question: "De film ___ begonnen.", indice: "a", reponses: ["is"] },
    { type: "ordre", question: "Je suis rentré à la maison.", mots: ["Ik", "ben", "naar", "huis", "gegaan."], reponses: ["Ik ben naar huis gegaan."] },
    { type: "trous", question: "Ik ___ naar Gent gefietst.", indice: "suis (allé à vélo)", reponses: ["ben"] },
    { type: "dictee", audio: "Zij is te laat gekomen.", traduction: "Elle est venue trop tard.", reponses: ["Zij is te laat gekomen."] },
    { type: "traduction", sens: "fr-en", question: "Que s'est-il passé ?", reponses: ["Wat is er gebeurd?"] },
    { type: "ecoute", audio: "Hij is thuis gebleven.", traduction: "Il est resté à la maison.", options: ["Hij is thuis gebleven.", "Ben je ooit in Rome geweest?", "De film is al begonnen."], reponse: "Hij is thuis gebleven." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai été malade. »", options: ["Ik ben ziek geweest.", "Ik heb ziek geweest.", "Ik ben ziek gewest."], reponse: "Ik ben ziek geweest." },
    { type: "ordre", question: "Que s'est-il passé ?", mots: ["Wat", "is", "er", "gebeurd?"], reponses: ["Wat is er gebeurd?"] },
    { type: "dictee", audio: "De film is al begonnen.", traduction: "Le film a déjà commencé.", reponses: ["De film is al begonnen."] },
  ],
});
