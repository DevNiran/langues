Cours.lecon("neerlandais", {
  id: "a2-u03-l02",
  titre: "Als et of",
  objectifs: ["Exprimer une condition", "Rapporter une question", "Distinguer als et of"],
  vocabulaire: [
    { id: "nl.als", en: "als", fr: "si / quand", exemple: { en: "Als het regent, lees ik.", fr: "Quand il pleut, je lis." } },
    { id: "nl.of", en: "of", fr: "si (question) / ou", exemple: { en: "Ik weet niet of hij komt.", fr: "Je ne sais pas s'il vient." } },
    { id: "nl.vragen", en: "vragen", fr: "demander", exemple: { en: "Vraag hem of hij tijd heeft.", fr: "Demande-lui s'il a le temps." } },
    { id: "nl.weten", en: "weten", fr: "savoir", exemple: { en: "Weet je waar ze woont?", fr: "Sais-tu où elle habite ?" } },
    { id: "nl.voordat", en: "voordat", fr: "avant que / avant de", exemple: { en: "Bel me voordat je komt.", fr: "Appelle-moi avant de venir." } },
    { id: "nl.zeker", en: "zeker", fr: "sûr / certainement", exemple: { en: "Ben je zeker van je antwoord?", fr: "Es-tu sûr de ta réponse ?" } },
  ],
  grammaire: `## Deux « si »
| Mot | Sens | Exemple |
|---|---|---|
| **als** | condition, « quand » | *Ik kom **als** ik tijd heb.* |
| **of** | oui ou non ? | *Ik weet niet **of** ik tijd heb.* |

*of* veut aussi dire « ou » : *thee **of** koffie?*

## Question indirecte : verbe à la fin
*Waar woont ze?* → *Weet je waar ze **woont**?*

## Savoir ou connaître
- ***weten*** : un fait — *Ik weet het.*
- ***kennen*** : une personne, une chose — *Ik ken Tim.*
- ***kunnen*** : savoir faire — *Ik kan zwemmen.*`,
  exercices: [
    { type: "trous", question: "Ik weet niet ___ hij komt.", indice: "si", reponses: ["of"] },
    { type: "paires", paires: [["als", "si / quand"], ["of", "si (question) / ou"], ["vragen", "demander"], ["weten", "savoir"], ["voordat", "avant que / avant de"]] },
    { type: "trous", question: "___ het regent, lees ik.", indice: "quand / si", reponses: ["Als / Wanneer"] },
    { type: "ordre", question: "Quand il pleut, je lis.", mots: ["Als", "het", "regent,", "lees", "ik."], reponses: ["Als het regent, lees ik."] },
    { type: "traduction", sens: "fr-en", question: "Sais-tu où elle habite ?", reponses: ["Weet je waar ze woont? / Weet jij waar zij woont? / Weet je waar zij woont?"] },
    { type: "dictee", audio: "Ik weet niet of hij komt.", traduction: "Je ne sais pas s'il vient.", reponses: ["Ik weet niet of hij komt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je connais Tim. »", options: ["Ik ken Tim.", "Ik weet Tim.", "Ik kan Tim."], reponse: "Ik ken Tim." },
    { type: "ecoute", audio: "Vraag hem of hij tijd heeft.", traduction: "Demande-lui s'il a le temps.", options: ["Vraag hem of hij tijd heeft.", "Weet je waar ze woont?", "Bel me voordat je komt."], reponse: "Vraag hem of hij tijd heeft." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Weet je wanneer… »", options: ["de trein komt", "komt de trein", "de komt trein"], reponse: "de trein komt" },
    { type: "ordre", question: "Es-tu sûr de ta réponse ?", mots: ["Ben", "je", "zeker", "van", "je", "antwoord?"], reponses: ["Ben je zeker van je antwoord?"] },
    { type: "dictee", audio: "Bel me voordat je komt.", traduction: "Appelle-moi avant de venir.", reponses: ["Bel me voordat je komt."] },
  ],
});
