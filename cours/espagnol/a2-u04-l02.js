Cours.lecon("espagnol", {
  id: "a2-u04-l02",
  titre: "Muy, mucho, lentamente : les adverbes",
  objectifs: ["Choisir entre muy et mucho", "Former un adverbe en -mente", "Employer bien et bueno"],
  vocabulaire: [
    { id: "es.lentamente", en: "lentamente", fr: "lentement", exemple: { en: "Camina muy lentamente.", fr: "Il marche très lentement." } },
    { id: "es.normalmente", en: "normalmente", fr: "normalement / d'habitude", exemple: { en: "Normalmente como en casa.", fr: "D'habitude, je mange à la maison." } },
    { id: "es.demasiado", en: "demasiado", fr: "trop", exemple: { en: "Trabajas demasiado.", fr: "Tu travailles trop." } },
    { id: "es.bastante", en: "bastante", fr: "assez", exemple: { en: "La película es bastante buena.", fr: "Le film est assez bon." } },
    { id: "es.casi", en: "casi", fr: "presque", exemple: { en: "Son casi las doce.", fr: "Il est presque midi." } },
    { id: "es.despacio", en: "despacio", fr: "lentement, doucement", exemple: { en: "Hable más despacio, por favor.", fr: "Parlez plus lentement, s'il vous plaît." } },
  ],
  grammaire: `## Muy ou mucho ?
| Mot | Emploi | Exemple |
|---|---|---|
| **muy** | devant un adjectif, un adverbe | *muy bueno, muy bien* |
| **mucho** | après un verbe, seul | *trabajo mucho* |
| **mucho, -a, -os, -as** | devant un nom | *much**a** gente* |

*« ¿Te gusta? — Sí, **mucho**. »* Jamais « muy mucho ».

## Former un adverbe
**féminin + -mente** : *lenta → lenta**mente***, *fácil → fácil**mente***. L'accent écrit de l'adjectif reste.

Deux adverbes de suite : le premier perd *-mente* : *lent**a** y claramente*.

## Bueno ou bien ?
- *bueno* : adjectif — *un libro **bueno***
- *bien* : adverbe — *Cantas **bien**.*

De même *malo* et *mal*.

## La quantité
*nada* < *poco* < *un poco* < *bastante* < *mucho* < *demasiado*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« très fatigué »", options: ["muy cansado", "mucho cansado", "muy mucho cansado"], reponse: "muy cansado" },
    { type: "paires", paires: [["lentamente", "lentement"], ["normalmente", "normalement / d'habitude"], ["demasiado", "trop"], ["bastante", "assez"], ["casi", "presque"]] },
    { type: "trous", question: "Trabajo ___.", indice: "beaucoup", reponses: ["mucho"] },
    { type: "ordre", question: "Il marche très lentement.", mots: ["Camina", "muy", "lentamente."], reponses: ["Camina muy lentamente."] },
    { type: "trous", question: "Hay ___ gente.", indice: "beaucoup de", reponses: ["mucha"] },
    { type: "dictee", audio: "Normalmente como en casa.", traduction: "D'habitude, je mange à la maison.", reponses: ["Normalmente como en casa."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "adverbe de « rápido »", options: ["rápidamente", "rápidomente", "rapidomente"], reponse: "rápidamente" },
    { type: "ecoute", audio: "La película es bastante buena.", traduction: "Le film est assez bon.", options: ["La película es bastante buena.", "Son casi las doce.", "Hable más despacio, por favor."], reponse: "La película es bastante buena." },
    { type: "traduction", sens: "fr-en", question: "Tu chantes bien.", reponses: ["Cantas bien. / Tú cantas bien."] },
    { type: "ordre", question: "Parlez plus lentement, s'il vous plaît.", mots: ["Hable", "más", "despacio,", "por", "favor."], reponses: ["Hable más despacio, por favor."] },
    { type: "dictee", audio: "Son casi las doce.", traduction: "Il est presque midi.", reponses: ["Son casi las doce."] },
  ],
});
