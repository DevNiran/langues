Cours.lecon("allemand", {
  id: "b2-u01-l01",
  titre: "Le passif",
  objectifs: ["Former le passif", "Distinguer action et résultat", "Nommer l'auteur"],
  vocabulaire: [
    { id: "de.wird-gebaut", en: "wird gebaut", fr: "est construit / se construit", exemple: { en: "Hier wird ein Haus gebaut.", fr: "On construit une maison ici." } },
    { id: "de.wurde-erfunden", en: "wurde erfunden", fr: "a été inventé", exemple: { en: "Das Telefon wurde 1876 erfunden.", fr: "Le téléphone a été inventé en 1876." } },
    { id: "de.ist-worden", en: "ist worden", fr: "a été (parfait passif)", exemple: { en: "Das Auto ist repariert worden.", fr: "La voiture a été réparée." } },
    { id: "de.muss-gemacht-werden", en: "muss gemacht werden", fr: "doit être fait", exemple: { en: "Das muss heute gemacht werden.", fr: "Ça doit être fait aujourd'hui." } },
    { id: "de.von-b2-u01-l01", en: "von", fr: "par (auteur)", exemple: { en: "Er wurde von allen gelobt.", fr: "Il fut félicité par tous." } },
    { id: "de.man", en: "man", fr: "on", exemple: { en: "Hier darf man nicht rauchen.", fr: "Ici, on n'a pas le droit de fumer." } },
  ],
  grammaire: `## Werden + participe
| Temps | Exemple |
|---|---|
| présent | *Das Haus **wird** gebaut.* |
| prétérit | *Das Haus **wurde** gebaut.* |
| parfait | *Das Haus **ist** gebaut **worden**.* (pas « geworden ») |
| modal | *Das Haus **muss** gebaut **werden**.* |

## Action ou état ?
- *Die Tür **wird** geschlossen.* — On ferme la porte.
- *Die Tür **ist** geschlossen.* — La porte est fermée.

## Par
***von*** + datif (auteur) ; ***durch*** + accusatif (moyen, cause)

## Le passif sans sujet
*Hier **wird** getanzt!* — Ici, on danse ! *Es wird viel gelacht.*

## Autres façons
*man* + actif ; *sich lassen* : *Das **lässt sich** machen.* — Ça peut se faire.`,
  exercices: [
    { type: "trous", question: "Hier ___ ein Haus gebaut.", indice: "est (en cours)", reponses: ["wird"] },
    { type: "paires", paires: [["wird gebaut", "est construit / se construit"], ["wurde erfunden", "a été inventé"], ["ist worden", "a été (parfait passif)"], ["muss gemacht werden", "doit être fait"], ["von", "par (auteur)"]] },
    { type: "trous", question: "Das Auto ist repariert ___.", indice: "été", reponses: ["worden"] },
    { type: "ordre", question: "On construit une maison ici.", mots: ["Hier", "wird", "ein", "Haus", "gebaut."], reponses: ["Hier wird ein Haus gebaut."] },
    { type: "trous", question: "Er wurde ___ allen gelobt.", indice: "par", reponses: ["von"] },
    { type: "dictee", audio: "Das Telefon wurde 1876 erfunden.", traduction: "Le téléphone a été inventé en 1876.", reponses: ["Das Telefon wurde 1876 erfunden."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« La porte est fermée. » (état)", options: ["Die Tür ist geschlossen.", "Die Tür wird geschlossen.", "Die Tür wurde geschlossen."], reponse: "Die Tür ist geschlossen." },
    { type: "ecoute", audio: "Das Auto ist repariert worden.", traduction: "La voiture a été réparée.", options: ["Das Auto ist repariert worden.", "Das muss heute gemacht werden.", "Er wurde von allen gelobt."], reponse: "Das Auto ist repariert worden." },
    { type: "traduction", sens: "fr-en", question: "Ça doit être fait aujourd'hui.", reponses: ["Das muss heute gemacht werden."] },
    { type: "ordre", question: "Ici, on n'a pas le droit de fumer.", mots: ["Hier", "darf", "man", "nicht", "rauchen."], reponses: ["Hier darf man nicht rauchen."] },
    { type: "dictee", audio: "Er wurde von allen gelobt.", traduction: "Il fut félicité par tous.", reponses: ["Er wurde von allen gelobt."] },
  ],
});
