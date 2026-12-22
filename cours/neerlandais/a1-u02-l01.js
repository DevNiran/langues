Cours.lecon("neerlandais", {
  id: "a1-u02-l01",
  titre: "Ik ben, jij bent",
  objectifs: ["Dire qui l'on est", "Conjuguer zijn au singulier", "Poser une question simple"],
  vocabulaire: [
    { id: "nl.ik-ben", en: "ik ben", fr: "je suis", exemple: { en: "Ik ben student.", fr: "Je suis étudiant." } },
    { id: "nl.jij-bent", en: "jij bent", fr: "tu es", exemple: { en: "Jij bent mijn vriend.", fr: "Tu es mon ami." } },
    { id: "nl.hij-is", en: "hij is", fr: "il est", exemple: { en: "Hij is heel aardig.", fr: "Il est très gentil." } },
    { id: "nl.ik-heet", en: "ik heet", fr: "je m'appelle", exemple: { en: "Ik heet Daan de Vries.", fr: "Je m'appelle Daan de Vries." } },
    { id: "nl.uit", en: "uit", fr: "de (origine)", exemple: { en: "Ik kom uit Frankrijk.", fr: "Je viens de France." } },
    { id: "nl.ook", en: "ook", fr: "aussi", exemple: { en: "Ik ben ook nieuw hier.", fr: "Moi aussi, je suis nouveau ici." } },
  ],
  grammaire: `## Zijn au singulier
| Pronom | Verbe |
|---|---|
| ik | *ben* |
| jij / je | *bent* |
| u | *bent* (ou *is*) |
| hij, zij / ze, het | *is* |

*jij* et *zij* insistent ; *je* et *ze* sont les formes courantes, sans accent.

## La question : on inverse
*Jij bent moe.* → ***Ben** jij moe?* — avec *jij* après le verbe, le **-t** tombe !

## Négation
*Ik ben **niet** moe.* — Je ne suis pas fatigué.`,
  exercices: [
    { type: "trous", question: "Ik ___ Emma.", indice: "suis", reponses: ["ben"] },
    { type: "paires", paires: [["ik ben", "je suis"], ["jij bent", "tu es"], ["hij is", "il est"], ["ik heet", "je m'appelle"], ["uit", "de (origine)"]] },
    { type: "trous", question: "___ jij moe?", indice: "es", reponses: ["Ben"] },
    { type: "ordre", question: "Je suis étudiant.", mots: ["Ik", "ben", "student."], reponses: ["Ik ben student."] },
    { type: "traduction", sens: "fr-en", question: "Il est très gentil.", reponses: ["Hij is heel aardig. / Hij is erg aardig."] },
    { type: "dictee", audio: "Jij bent mijn vriend.", traduction: "Tu es mon ami.", reponses: ["Jij bent mijn vriend."] },
    { type: "traduction", sens: "fr-en", question: "Je viens de France.", reponses: ["Ik kom uit Frankrijk."] },
    { type: "ecoute", audio: "Hij is heel aardig.", traduction: "Il est très gentil.", options: ["Hij is heel aardig.", "Ik heet Daan de Vries.", "Ik kom uit Frankrijk."], reponse: "Hij is heel aardig." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle question est correcte ?", options: ["Ben jij moe?", "Bent jij moe?", "Is jij moe?"], reponse: "Ben jij moe?" },
    { type: "ordre", question: "Moi aussi, je suis nouveau ici.", mots: ["Ik", "ben", "ook", "nieuw", "hier."], reponses: ["Ik ben ook nieuw hier."] },
    { type: "dictee", audio: "Ik kom uit Frankrijk.", traduction: "Je viens de France.", reponses: ["Ik kom uit Frankrijk."] },
  ],
});
