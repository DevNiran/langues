Cours.lecon("allemand", {
  id: "b2-u04-l02",
  titre: "-heit, -los, -bar, un- : préfixes et suffixes",
  objectifs: ["Deviner le sens d'un suffixe", "Créer un contraire", "Trouver le genre d'un nom"],
  vocabulaire: [
    { id: "de.die-geschwindigkeit", en: "die Geschwindigkeit", fr: "la vitesse", exemple: { en: "Die Geschwindigkeit ist begrenzt.", fr: "La vitesse est limitée." } },
    { id: "de.die-moglichkeit", en: "die Möglichkeit", fr: "la possibilité", exemple: { en: "Es gibt eine andere Möglichkeit.", fr: "Il y a une autre possibilité." } },
    { id: "de.arbeitslos", en: "arbeitslos", fr: "au chômage", exemple: { en: "Er ist seit Mai arbeitslos.", fr: "Il est au chômage depuis mai." } },
    { id: "de.unmoglich", en: "unmöglich", fr: "impossible", exemple: { en: "Das ist einfach unmöglich!", fr: "C'est tout simplement impossible !" } },
    { id: "de.essbar", en: "essbar", fr: "comestible", exemple: { en: "Sind diese Pilze essbar?", fr: "Ces champignons sont-ils comestibles ?" } },
    { id: "de.die-freundschaft", en: "die Freundschaft", fr: "l'amitié", exemple: { en: "Unsere Freundschaft ist mir wichtig.", fr: "Notre amitié est importante pour moi." } },
  ],
  grammaire: `## Les suffixes de noms
| Suffixe | Genre | Exemple |
|---|---|---|
| **-ung** | die | *wohnen → Wohnung* |
| **-heit, -keit** | die | *frei → Freiheit* |
| **-schaft** | die | *Freund → Freundschaft* |
| **-er, -erin** | der, die | *Lehrer, Lehrerin* |
| **-chen** | das | *Haus → Häuschen* |

## Les suffixes d'adjectifs
| Suffixe | Idée | Exemple |
|---|---|---|
| **-los** | sans | *arbeitslos, kostenlos* |
| **-voll** | plein de | *humorvoll* |
| **-bar** | faisable | *essbar, machbar* |
| **-lich, -ig, -isch** | qualité | *freundlich, sonnig, typisch* |
| **-frei** | exempt de | *zuckerfrei* |

## Le contraire : un-
*möglich → **un**möglich, glücklich → **un**glücklich, freundlich → **un**freundlich*. L'accent est en général sur **un-**.

## Démonter un géant
*Un + ab + häng + ig + keit = Unabhängigkeit* : l'indépendance`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« kostenlos »", options: ["gratuit", "cher", "perdu"], reponse: "gratuit" },
    { type: "paires", paires: [["die Geschwindigkeit", "la vitesse"], ["die Möglichkeit", "la possibilité"], ["arbeitslos", "au chômage"], ["unmöglich", "impossible"], ["essbar", "comestible"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« essbar »", options: ["comestible", "bar à manger", "affamé"], reponse: "comestible" },
    { type: "ordre", question: "La vitesse est limitée.", mots: ["Die", "Geschwindigkeit", "ist", "begrenzt."], reponses: ["Die Geschwindigkeit ist begrenzt."] },
    { type: "trous", question: "frei → die Frei___", indice: "la liberté", reponses: ["heit"] },
    { type: "dictee", audio: "Es gibt eine andere Möglichkeit.", traduction: "Il y a une autre possibilité.", reponses: ["Es gibt eine andere Möglichkeit."] },
    { type: "trous", question: "glücklich → ___glücklich", indice: "malheureux", reponses: ["un"] },
    { type: "ecoute", audio: "Er ist seit Mai arbeitslos.", traduction: "Il est au chômage depuis mai.", options: ["Er ist seit Mai arbeitslos.", "Das ist einfach unmöglich!", "Sind diese Pilze essbar?"], reponse: "Er ist seit Mai arbeitslos." },
    { type: "traduction", sens: "fr-en", question: "Il est au chômage.", reponses: ["Er ist arbeitslos."] },
    { type: "ordre", question: "Notre amitié est importante pour moi.", mots: ["Unsere", "Freundschaft", "ist", "mir", "wichtig."], reponses: ["Unsere Freundschaft ist mir wichtig."] },
    { type: "dictee", audio: "Sind diese Pilze essbar?", traduction: "Ces champignons sont-ils comestibles ?", reponses: ["Sind diese Pilze essbar?"] },
  ],
});
