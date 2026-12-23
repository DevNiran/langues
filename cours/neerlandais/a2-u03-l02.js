Cours.lecon("neerlandais", {
  id: "a2-u03-l02",
  titre: "Als ou of ? : les deux « si »",
  objectifs: ["Exprimer une condition", "Rapporter une question", "Ne plus confondre les deux"],
  vocabulaire: [
    { id: "nl.als", en: "als", fr: "si / quand", exemple: { en: "Als het regent, lees ik.", fr: "Quand il pleut, je lis." } },
    { id: "nl.of", en: "of", fr: "si (question) / ou", exemple: { en: "Ik weet niet of hij komt.", fr: "Je ne sais pas s'il vient." } },
    { id: "nl.vragen", en: "vragen", fr: "demander", exemple: { en: "Vraag hem of hij tijd heeft.", fr: "Demande-lui s'il a le temps." } },
    { id: "nl.voordat", en: "voordat", fr: "avant que / avant de", exemple: { en: "Bel me voordat je komt.", fr: "Appelle-moi avant de venir." } },
    { id: "nl.twijfelen", en: "twijfelen", fr: "hésiter, douter", exemple: { en: "Ik twijfel of het waar is.", fr: "Je doute que ce soit vrai." } },
    { id: "nl.het-weer", en: "het weer", fr: "le temps (météo)", exemple: { en: "Als het weer goed is, gaan we fietsen.", fr: "S'il fait beau, nous allons faire du vélo." } },
  ],
  grammaire: `## Deux « si »
| Mot | Sens | Exemple |
|---|---|---|
| **als** | condition, « quand » | *Ik kom **als** ik tijd heb.* |
| **of** | oui ou non ? | *Ik weet niet **of** ik tijd heb.* |

Le test : si l'on peut ajouter « oui ou non », c'est **of**.

## Le verbe à la fin, dans les deux cas
*Als je honger **hebt**, **eten** we.* : subordonnée en tête, le verbe principal suit la virgule.

## Of veut aussi dire « ou »
*thee **of** koffie?*

## Of vient d'une question en oui / non
*Komt hij?* → *Ik weet niet **of** hij komt.*`,
  exercices: [
    { type: "trous", question: "Ik weet niet ___ hij komt.", indice: "si", reponses: ["of"] },
    { type: "paires", paires: [["als", "si / quand"], ["of", "si (question) / ou"], ["vragen", "demander"], ["voordat", "avant que / avant de"], ["twijfelen", "hésiter, douter"]] },
    { type: "trous", question: "___ het regent, lees ik.", indice: "quand / si", reponses: ["Als / Wanneer"] },
    { type: "ordre", question: "Quand il pleut, je lis.", mots: ["Als", "het", "regent,", "lees", "ik."], reponses: ["Als het regent, lees ik."] },
    { type: "trous", question: "Vraag hem ___ hij honger heeft.", indice: "si", reponses: ["of"] },
    { type: "dictee", audio: "Ik weet niet of hij komt.", traduction: "Je ne sais pas s'il vient.", reponses: ["Ik weet niet of hij komt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« thee of koffie »", options: ["thé ou café", "si thé café", "thé et café"], reponse: "thé ou café" },
    { type: "ecoute", audio: "Vraag hem of hij tijd heeft.", traduction: "Demande-lui s'il a le temps.", options: ["Vraag hem of hij tijd heeft.", "Bel me voordat je komt.", "Ik twijfel of het waar is."], reponse: "Vraag hem of hij tijd heeft." },
    { type: "traduction", sens: "fr-en", question: "Je viens si j'ai le temps.", reponses: ["Ik kom als ik tijd heb. / Als ik tijd heb, kom ik."] },
    { type: "ordre", question: "S'il fait beau, nous allons faire du vélo.", mots: ["Als", "het", "weer", "goed", "is,", "gaan", "we", "fietsen."], reponses: ["Als het weer goed is, gaan we fietsen."] },
    { type: "dictee", audio: "Ik twijfel of het waar is.", traduction: "Je doute que ce soit vrai.", reponses: ["Ik twijfel of het waar is."] },
  ],
});
