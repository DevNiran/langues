Cours.lecon("neerlandais", {
  id: "a1-u07-l01",
  titre: "Hoe laat is het?",
  objectifs: ["Demander l'heure", "Dire l'heure", "Éviter le piège de half"],
  vocabulaire: [
    { id: "nl.hoe-laat-is-het", en: "hoe laat is het?", fr: "quelle heure est-il ?", exemple: { en: "Sorry, hoe laat is het?", fr: "Pardon, quelle heure est-il ?" } },
    { id: "nl.het-is-drie-uur", en: "het is drie uur", fr: "il est trois heures", exemple: { en: "Het is drie uur 's middags.", fr: "Il est trois heures de l'après-midi." } },
    { id: "nl.half", en: "half", fr: "et demie (de l'heure suivante)", note: "half acht = 7 h 30.", exemple: { en: "Het is half acht.", fr: "Il est sept heures et demie." } },
    { id: "nl.kwart-over", en: "kwart over", fr: "et quart", exemple: { en: "Het is kwart over negen.", fr: "Il est neuf heures et quart." } },
    { id: "nl.kwart-voor", en: "kwart voor", fr: "moins le quart", exemple: { en: "Het is kwart voor twee.", fr: "Il est deux heures moins le quart." } },
    { id: "nl.om", en: "om", fr: "à (heure)", exemple: { en: "De film begint om acht uur.", fr: "Le film commence à huit heures." } },
  ],
  grammaire: `## Half regarde l'heure suivante
| Heure | Néerlandais |
|---|---|
| 7 h 00 | *zeven uur* |
| 7 h 10 | *tien over zeven* |
| 7 h 15 | *kwart over zeven* |
| 7 h 20 | *tien **voor half** acht* |
| **7 h 30** | ***half acht*** |
| 7 h 40 | *tien **over half** acht* |
| 7 h 45 | *kwart voor acht* |

Autour de la demie, on compte **à partir de half** : 7 h 25 = *vijf voor half acht*.

## Les moments
*'s morgens* (le matin), *'s middags* (l'après-midi), *'s avonds* (le soir), *'s nachts* (la nuit)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "7 h 30", options: ["half acht", "half zeven", "acht half"], reponse: "half acht" },
    { type: "paires", paires: [["hoe laat is het?", "quelle heure est-il ?"], ["het is drie uur", "il est trois heures"], ["half", "et demie (de l'heure suivante)"], ["kwart over", "et quart"], ["kwart voor", "moins le quart"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "7 h 20", options: ["tien voor half acht", "twintig over acht", "tien over half acht"], reponse: "tien voor half acht" },
    { type: "ordre", question: "Pardon, quelle heure est-il ?", mots: ["Sorry,", "hoe", "laat", "is", "het?"], reponses: ["Sorry, hoe laat is het?"] },
    { type: "trous", question: "De les begint ___ negen uur.", indice: "à", reponses: ["om"] },
    { type: "dictee", audio: "Het is drie uur 's middags.", traduction: "Il est trois heures de l'après-midi.", reponses: ["Het is drie uur 's middags."] },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["Hoe laat is het?"] },
    { type: "ecoute", audio: "Het is half acht.", traduction: "Il est sept heures et demie.", options: ["Het is half acht.", "Het is kwart over negen.", "Het is kwart voor twee."], reponse: "Het is half acht." },
    { type: "traduction", sens: "fr-en", question: "Il est neuf heures et quart.", reponses: ["Het is kwart over negen."] },
    { type: "ordre", question: "Le film commence à huit heures.", mots: ["De", "film", "begint", "om", "acht", "uur."], reponses: ["De film begint om acht uur."] },
    { type: "dictee", audio: "Het is kwart voor twee.", traduction: "Il est deux heures moins le quart.", reponses: ["Het is kwart voor twee."] },
  ],
});
