Cours.lecon("neerlandais", {
  id: "b2-u04-l02",
  titre: "-heid, -loos, -baar, on- : préfixes et suffixes",
  objectifs: ["Deviner le sens d'un suffixe", "Créer un contraire", "Trouver l'article d'un nom"],
  vocabulaire: [
    { id: "nl.de-mogelijkheid", en: "de mogelijkheid", fr: "la possibilité", exemple: { en: "Er is nog een mogelijkheid.", fr: "Il y a encore une possibilité." } },
    { id: "nl.werkloos", en: "werkloos", fr: "au chômage", exemple: { en: "Hij is sinds mei werkloos.", fr: "Il est au chômage depuis mai." } },
    { id: "nl.onmogelijk", en: "onmogelijk", fr: "impossible", exemple: { en: "Dat is echt onmogelijk.", fr: "C'est vraiment impossible." } },
    { id: "nl.eetbaar", en: "eetbaar", fr: "comestible", exemple: { en: "Is deze bloem eetbaar?", fr: "Cette fleur est-elle comestible ?" } },
    { id: "nl.de-vrijheid", en: "de vrijheid", fr: "la liberté", exemple: { en: "Vrijheid is niet gratis.", fr: "La liberté n'est pas gratuite." } },
    { id: "nl.de-vriendschap", en: "de vriendschap", fr: "l'amitié", exemple: { en: "Onze vriendschap duurt al jaren.", fr: "Notre amitié dure depuis des années." } },
  ],
  grammaire: `## Les suffixes de noms
| Suffixe | Article | Exemple |
|---|---|---|
| **-heid** | de | *vrij → vrijheid* |
| **-ing** | de | *wandelen → wandeling* |
| **-schap** | de (parfois het) | *vriendschap* |
| **-er, -aar** | de | *bakker, leraar* |
| **-tie, -teit** | de | *vakantie, universiteit* |

*-heid* fait **-heden** au pluriel : *mogelijk**heden***.

## Les suffixes d'adjectifs
| Suffixe | Idée | Exemple |
|---|---|---|
| **-loos** | sans | *werkloos, draadloos* (sans fil) |
| **-vol** | plein de | *waardevol* (précieux) |
| **-baar** | faisable | *eetbaar, betaalbaar* |
| **-lijk, -ig, -isch** | qualité | *vriendelijk, zonnig, logisch* |

## Les préfixes
*on-* contraire (*ongelukkig*), *her-* de nouveau (*herhalen*), *ver-* changement (*verbeteren*, améliorer), *wan-* mauvais (*wanorde*, désordre)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« eetbaar »", options: ["comestible", "bar à manger", "affamé"], reponse: "comestible" },
    { type: "paires", paires: [["de mogelijkheid", "la possibilité"], ["werkloos", "au chômage"], ["onmogelijk", "impossible"], ["eetbaar", "comestible"], ["de vrijheid", "la liberté"]] },
    { type: "trous", question: "vrij → de vrij___", indice: "la liberté", reponses: ["heid"] },
    { type: "ordre", question: "Il y a encore une possibilité.", mots: ["Er", "is", "nog", "een", "mogelijkheid."], reponses: ["Er is nog een mogelijkheid."] },
    { type: "traduction", sens: "fr-en", question: "C'est impossible.", reponses: ["Dat is onmogelijk. / Het is onmogelijk."] },
    { type: "dictee", audio: "Hij is sinds mei werkloos.", traduction: "Il est au chômage depuis mai.", reponses: ["Hij is sinds mei werkloos."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « mogelijkheid »", options: ["mogelijkheden", "mogelijkheiden", "mogelijkheids"], reponse: "mogelijkheden" },
    { type: "ecoute", audio: "Dat is echt onmogelijk.", traduction: "C'est vraiment impossible.", options: ["Dat is echt onmogelijk.", "Is deze bloem eetbaar?", "Vrijheid is niet gratis."], reponse: "Dat is echt onmogelijk." },
    { type: "trous", question: "gelukkig → ___gelukkig", indice: "malheureux", reponses: ["on"] },
    { type: "ordre", question: "Notre amitié dure depuis des années.", mots: ["Onze", "vriendschap", "duurt", "al", "jaren."], reponses: ["Onze vriendschap duurt al jaren."] },
    { type: "dictee", audio: "Vrijheid is niet gratis.", traduction: "La liberté n'est pas gratuite.", reponses: ["Vrijheid is niet gratis."] },
  ],
});
