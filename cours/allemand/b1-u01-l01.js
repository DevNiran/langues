Cours.lecon("allemand", {
  id: "b1-u01-l01",
  titre: "Les adjectifs déclinés",
  objectifs: ["Décliner l'adjectif après der", "Décliner l'adjectif après ein", "Décrire précisément"],
  vocabulaire: [
    { id: "de.der-gute-mann", en: "der gute Mann", fr: "l'homme bon", exemple: { en: "Der gute Mann hilft uns.", fr: "L'homme bon nous aide." } },
    { id: "de.ein-guter-freund", en: "ein guter Freund", fr: "un bon ami", exemple: { en: "Paul ist ein guter Freund.", fr: "Paul est un bon ami." } },
    { id: "de.ein-kleines-haus", en: "ein kleines Haus", fr: "une petite maison", exemple: { en: "Sie kaufen ein kleines Haus.", fr: "Ils achètent une petite maison." } },
    { id: "de.den-neuen-film", en: "den neuen Film", fr: "le nouveau film (accusatif)", exemple: { en: "Hast du den neuen Film gesehen?", fr: "As-tu vu le nouveau film ?" } },
    { id: "de.mit-gutem-wein", en: "mit gutem Wein", fr: "avec du bon vin", exemple: { en: "Wir feiern mit gutem Wein.", fr: "Nous faisons la fête avec du bon vin." } },
    { id: "de.schon-b1-u01-l01", en: "schön", fr: "beau", exemple: { en: "Das ist eine schöne Stadt.", fr: "C'est une belle ville." } },
  ],
  grammaire: `## L'idée
Quelqu'un doit montrer le genre et le cas : soit l'article, soit l'adjectif.

## 1. Après der, die, das : -e ou -en
| | m. | f. | n. | pl. |
|---|---|---|---|---|
| nom. | *der gut**e*** | *die gut**e*** | *das gut**e*** | *die gut**en*** |
| acc. | *den gut**en*** | *die gut**e*** | *das gut**e*** | *die gut**en*** |
| dat. | *dem gut**en*** | *der gut**en*** | *dem gut**en*** | *den gut**en*** |

## 2. Après ein, mein, kein
Là où *ein* ne montre rien, l'adjectif prend la marque :
*ein gut**er** Mann, ein klein**es** Haus, eine gut**e** Idee*. Ailleurs : **-en**.

## 3. Sans article
L'adjectif prend la terminaison de l'article : *gut**er** Wein, kalt**es** Wasser, mit gut**em** Wein*

## Après sein : rien
*Das Haus ist **klein**.*`,
  exercices: [
    { type: "trous", question: "ein gut___ Freund", indice: "terminaison", reponses: ["er"] },
    { type: "paires", paires: [["der gute Mann", "l'homme bon"], ["ein guter Freund", "un bon ami"], ["ein kleines Haus", "une petite maison"], ["den neuen Film", "le nouveau film (accusatif)"], ["mit gutem Wein", "avec du bon vin"]] },
    { type: "trous", question: "der gut___ Freund", indice: "terminaison", reponses: ["e"] },
    { type: "ordre", question: "L'homme bon nous aide.", mots: ["Der", "gute", "Mann", "hilft", "uns."], reponses: ["Der gute Mann hilft uns."] },
    { type: "trous", question: "ein klein___ Haus", indice: "terminaison", reponses: ["es"] },
    { type: "dictee", audio: "Paul ist ein guter Freund.", traduction: "Paul est un bon ami.", reponses: ["Paul ist ein guter Freund."] },
    { type: "trous", question: "Ich sehe den neu___ Film.", indice: "terminaison", reponses: ["en"] },
    { type: "ecoute", audio: "Sie kaufen ein kleines Haus.", traduction: "Ils achètent une petite maison.", options: ["Sie kaufen ein kleines Haus.", "Hast du den neuen Film gesehen?", "Wir feiern mit gutem Wein."], reponse: "Sie kaufen ein kleines Haus." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mit … Wein » (gut)", options: ["gutem", "guten", "guter"], reponse: "gutem" },
    { type: "ordre", question: "C'est une belle ville.", mots: ["Das", "ist", "eine", "schöne", "Stadt."], reponses: ["Das ist eine schöne Stadt."] },
    { type: "traduction", sens: "fr-en", question: "C'est une belle ville.", reponses: ["Das ist eine schöne Stadt. / Es ist eine schöne Stadt."] },
    { type: "dictee", audio: "Wir feiern mit gutem Wein.", traduction: "Nous faisons la fête avec du bon vin.", reponses: ["Wir feiern mit gutem Wein."] },
  ],
});
