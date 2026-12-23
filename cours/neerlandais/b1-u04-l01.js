Cours.lecon("neerlandais", {
  id: "b1-u04-l01",
  titre: "Om te, zonder te, in plaats van te",
  objectifs: ["Exprimer un but", "Dire sans et au lieu de", "Placer te"],
  vocabulaire: [
    { id: "nl.om-te", en: "om te", fr: "pour (+ verbe)", exemple: { en: "Ik leer om beter te praten.", fr: "J'apprends pour mieux parler." } },
    { id: "nl.zonder-te", en: "zonder te", fr: "sans (+ verbe)", exemple: { en: "Hij vertrok zonder iets te zeggen.", fr: "Il partit sans rien dire." } },
    { id: "nl.in-plaats-van-te", en: "in plaats van te", fr: "au lieu de", exemple: { en: "Hij speelt in plaats van te werken.", fr: "Il joue au lieu de travailler." } },
    { id: "nl.proberen", en: "proberen", fr: "essayer", exemple: { en: "Ik probeer je te begrijpen.", fr: "J'essaie de te comprendre." } },
    { id: "nl.zin-hebben", en: "zin hebben", fr: "avoir envie", exemple: { en: "Heb je zin om te dansen?", fr: "As-tu envie de danser ?" } },
    { id: "nl.makkelijk", en: "makkelijk", fr: "facile", exemple: { en: "Dat is makkelijk om te leren.", fr: "C'est facile à apprendre." } },
  ],
  grammaire: `## Te juste avant l'infinitif, à la fin
*Ik probeer op tijd **te** komen.* Séparable : *Ik probeer vroeg op **te** staan.* (en trois mots)

## Om… te
- but : *Ik spaar **om** een fiets **te** kopen.*
- après un adjectif, un nom : *Het is leuk **om te** zien.*
- après *vragen, proberen, beloven* : **om** facultatif

## Même sujet, sinon zodat
| Même sujet | Sujets différents |
|---|---|
| *Ik spaar **om** te reizen.* | *Ik spaar **zodat** jij kunt reizen.* |

## Trois tournures jumelles
***om** te…* (pour), ***zonder** te…* (sans), ***in plaats van** te…* (au lieu de), ***door** te…* (en faisant) : *Je leert **door te** oefenen.* — On apprend en s'exerçant.`,
  exercices: [
    { type: "trous", question: "Ik leer ___ beter te praten.", indice: "pour", reponses: ["om"] },
    { type: "paires", paires: [["om te", "pour (+ verbe)"], ["zonder te", "sans (+ verbe)"], ["in plaats van te", "au lieu de"], ["proberen", "essayer"], ["zin hebben", "avoir envie"]] },
    { type: "trous", question: "Ik probeer vroeg op ___ staan.", indice: "(se lever)", reponses: ["te"] },
    { type: "ordre", question: "J'apprends pour mieux parler.", mots: ["Ik", "leer", "om", "beter", "te", "praten."], reponses: ["Ik leer om beter te praten."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« sans rien dire »", options: ["zonder iets te zeggen", "zonder te iets zeggen", "zonder iets zeggen te"], reponse: "zonder iets te zeggen" },
    { type: "dictee", audio: "Hij vertrok zonder iets te zeggen.", traduction: "Il partit sans rien dire.", reponses: ["Hij vertrok zonder iets te zeggen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« On apprend en s'exerçant. »", options: ["Je leert door te oefenen.", "Je leert om te oefenen.", "Je leert zonder te oefenen."], reponse: "Je leert door te oefenen." },
    { type: "ecoute", audio: "Hij speelt in plaats van te werken.", traduction: "Il joue au lieu de travailler.", options: ["Hij speelt in plaats van te werken.", "Ik probeer je te begrijpen.", "Heb je zin om te dansen?"], reponse: "Hij speelt in plaats van te werken." },
    { type: "traduction", sens: "fr-en", question: "J'essaie de te comprendre.", reponses: ["Ik probeer je te begrijpen. / Ik probeer jou te begrijpen."] },
    { type: "ordre", question: "C'est facile à apprendre.", mots: ["Dat", "is", "makkelijk", "om", "te", "leren."], reponses: ["Dat is makkelijk om te leren."] },
    { type: "dictee", audio: "Heb je zin om te dansen?", traduction: "As-tu envie de danser ?", reponses: ["Heb je zin om te dansen?"] },
  ],
});
