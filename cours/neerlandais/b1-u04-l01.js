Cours.lecon("neerlandais", {
  id: "b1-u04-l01",
  titre: "Om… te",
  objectifs: ["Exprimer un but", "Employer te + infinitif", "Dire sans et au lieu de"],
  vocabulaire: [
    { id: "nl.om-te", en: "om te", fr: "pour (+ verbe)", exemple: { en: "Ik leer om beter te praten.", fr: "J'apprends pour mieux parler." } },
    { id: "nl.zonder-te", en: "zonder te", fr: "sans (+ verbe)", exemple: { en: "Hij vertrok zonder iets te zeggen.", fr: "Il partit sans rien dire." } },
    { id: "nl.in-plaats-van-te", en: "in plaats van te", fr: "au lieu de", exemple: { en: "Hij speelt in plaats van te werken.", fr: "Il joue au lieu de travailler." } },
    { id: "nl.proberen", en: "proberen", fr: "essayer", exemple: { en: "Ik probeer je te begrijpen.", fr: "J'essaie de te comprendre." } },
    { id: "nl.zin-hebben", en: "zin hebben", fr: "avoir envie", exemple: { en: "Heb je zin om te dansen?", fr: "As-tu envie de danser ?" } },
    { id: "nl.aan-het-koken", en: "aan het koken", fr: "en train de cuisiner", exemple: { en: "Papa is aan het koken.", fr: "Papa est en train de cuisiner." } },
  ],
  grammaire: `## Te juste avant l'infinitif, à la fin
*Ik probeer op tijd **te** komen.* Séparable : *Ik probeer vroeg op **te** staan.* (en trois mots)

## Om… te
- but : *Ik spaar **om** een fiets **te** kopen.*
- après un adjectif, un nom : *Het is leuk **om te** zien.*

## Jamais de te
après *kunnen, moeten, willen, mogen, zullen, gaan, komen, laten* : *Ik **ga** slapen.*

## En train de
| Forme | Exemple |
|---|---|
| ***zijn aan het*** + infinitif | *Ik ben aan het lezen.* |
| ***zitten / staan / liggen te*** | *Ik **zit te** lezen.* (assis, à lire) |

La seconde est typiquement néerlandaise : on dit **dans quelle position** !`,
  exercices: [
    { type: "trous", question: "Ik leer ___ beter te praten.", indice: "pour", reponses: ["om"] },
    { type: "paires", paires: [["om te", "pour (+ verbe)"], ["zonder te", "sans (+ verbe)"], ["in plaats van te", "au lieu de"], ["proberen", "essayer"], ["zin hebben", "avoir envie"]] },
    { type: "trous", question: "Papa is ___ het koken.", indice: "en train de", reponses: ["aan"] },
    { type: "ordre", question: "J'apprends pour mieux parler.", mots: ["Ik", "leer", "om", "beter", "te", "praten."], reponses: ["Ik leer om beter te praten."] },
    { type: "trous", question: "Ik probeer vroeg op ___ staan.", indice: "(se lever)", reponses: ["te"] },
    { type: "dictee", audio: "Hij vertrok zonder iets te zeggen.", traduction: "Il partit sans rien dire.", reponses: ["Hij vertrok zonder iets te zeggen."] },
    { type: "traduction", sens: "fr-en", question: "Je suis en train de lire.", reponses: ["Ik ben aan het lezen. / Ik zit te lezen."] },
    { type: "ecoute", audio: "Hij speelt in plaats van te werken.", traduction: "Il joue au lieu de travailler.", options: ["Hij speelt in plaats van te werken.", "Ik probeer je te begrijpen.", "Heb je zin om te dansen?"], reponse: "Hij speelt in plaats van te werken." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Ik ga slapen.", "Ik ga te slapen.", "Ik ga om slapen."], reponse: "Ik ga slapen." },
    { type: "ordre", question: "Papa est en train de cuisiner.", mots: ["Papa", "is", "aan", "het", "koken."], reponses: ["Papa is aan het koken."] },
    { type: "dictee", audio: "Heb je zin om te dansen?", traduction: "As-tu envie de danser ?", reponses: ["Heb je zin om te dansen?"] },
  ],
});
