Cours.lecon("allemand", {
  id: "b1-u01-l02",
  titre: "Ein guter Mann : l'adjectif après ein",
  objectifs: ["Décliner l'adjectif après ein", "Savoir quand il porte la marque", "Employer mein et kein"],
  vocabulaire: [
    { id: "de.ein-guter-freund", en: "ein guter Freund", fr: "un bon ami", exemple: { en: "Paul ist ein guter Freund.", fr: "Paul est un bon ami." } },
    { id: "de.ein-kleines-haus", en: "ein kleines Haus", fr: "une petite maison", exemple: { en: "Sie kaufen ein kleines Haus.", fr: "Ils achètent une petite maison." } },
    { id: "de.schon-b1-u01-l01", en: "schön", fr: "beau", exemple: { en: "Das ist eine schöne Stadt.", fr: "C'est une belle ville." } },
    { id: "de.einen-warmen-mantel", en: "einen warmen Mantel", fr: "un manteau chaud (accusatif)", exemple: { en: "Ich brauche einen warmen Mantel.", fr: "J'ai besoin d'un manteau chaud." } },
    { id: "de.meine-neuen-nachbarn", en: "meine neuen Nachbarn", fr: "mes nouveaux voisins", exemple: { en: "Meine neuen Nachbarn sind nett.", fr: "Mes nouveaux voisins sont gentils." } },
    { id: "de.so-ein", en: "so ein", fr: "un tel", exemple: { en: "So ein schönes Geschenk!", fr: "Un si beau cadeau !" } },
  ],
  grammaire: `## Où ein ne dit rien, l'adjectif parle
*ein* est le même au masculin et au neutre : l'adjectif prend la marque de *d**er*** et *da**s***.
| | m. | f. | n. | pl. (kein, mein) |
|---|---|---|---|---|
| nom. | *ein gut**er*** | *eine gut**e*** | *ein gut**es*** | *meine gut**en*** |
| acc. | *einen gut**en*** | *eine gut**e*** | *ein gut**es*** | *meine gut**en*** |
| dat. | *einem gut**en*** | *einer gut**en*** | *einem gut**en*** | *meinen gut**en*** |

## Trois cases seulement diffèrent de der
| Avec der | Avec ein |
|---|---|
| *der gut**e** Mann* | *ein gut**er** Mann* |
| *das klein**e** Haus* (nom. et acc.) | *ein klein**es** Haus* |

## Pareil après
*mein, dein, sein, ihr, unser, euer, kein*

## Deux adjectifs, même terminaison
*ein klein**es**, alt**es** Haus*`,
  exercices: [
    { type: "trous", question: "ein gut___ Freund", indice: "terminaison", reponses: ["er"] },
    { type: "paires", paires: [["ein guter Freund", "un bon ami"], ["ein kleines Haus", "une petite maison"], ["schön", "beau"], ["einen warmen Mantel", "un manteau chaud (accusatif)"], ["meine neuen Nachbarn", "mes nouveaux voisins"]] },
    { type: "trous", question: "ein klein___ Haus", indice: "terminaison", reponses: ["es"] },
    { type: "ordre", question: "Paul est un bon ami.", mots: ["Paul", "ist", "ein", "guter", "Freund."], reponses: ["Paul ist ein guter Freund."] },
    { type: "trous", question: "Ich brauche einen warm___ Mantel.", indice: "terminaison", reponses: ["en"] },
    { type: "dictee", audio: "Sie kaufen ein kleines Haus.", traduction: "Ils achètent une petite maison.", reponses: ["Sie kaufen ein kleines Haus."] },
    { type: "traduction", sens: "fr-en", question: "C'est une belle ville.", reponses: ["Das ist eine schöne Stadt. / Es ist eine schöne Stadt."] },
    { type: "ecoute", audio: "Das ist eine schöne Stadt.", traduction: "C'est une belle ville.", options: ["Das ist eine schöne Stadt.", "Ich brauche einen warmen Mantel.", "Meine neuen Nachbarn sind nett."], reponse: "Das ist eine schöne Stadt." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mes nouveaux voisins »", options: ["meine neuen Nachbarn", "meine neue Nachbarn", "meine neuer Nachbarn"], reponse: "meine neuen Nachbarn" },
    { type: "ordre", question: "Un si beau cadeau !", mots: ["So", "ein", "schönes", "Geschenk!"], reponses: ["So ein schönes Geschenk!"] },
    { type: "dictee", audio: "Meine neuen Nachbarn sind nett.", traduction: "Mes nouveaux voisins sont gentils.", reponses: ["Meine neuen Nachbarn sind nett."] },
  ],
});
