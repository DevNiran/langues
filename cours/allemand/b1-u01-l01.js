Cours.lecon("allemand", {
  id: "b1-u01-l01",
  titre: "Der gute Mann : l'adjectif après der",
  objectifs: ["Décliner l'adjectif après der", "Choisir entre -e et -en", "Décrire précisément"],
  vocabulaire: [
    { id: "de.der-gute-mann", en: "der gute Mann", fr: "l'homme bon", exemple: { en: "Der gute Mann hilft uns.", fr: "L'homme bon nous aide." } },
    { id: "de.den-neuen-film", en: "den neuen Film", fr: "le nouveau film (accusatif)", exemple: { en: "Hast du den neuen Film gesehen?", fr: "As-tu vu le nouveau film ?" } },
    { id: "de.mit-dem-alten-auto", en: "mit dem alten Auto", fr: "avec la vieille voiture", exemple: { en: "Er fährt mit dem alten Auto.", fr: "Il roule avec la vieille voiture." } },
    { id: "de.die-kleinen-kinder", en: "die kleinen Kinder", fr: "les petits enfants", exemple: { en: "Die kleinen Kinder schlafen schon.", fr: "Les petits enfants dorment déjà." } },
    { id: "de.letzter", en: "letzter", fr: "dernier", exemple: { en: "Das ist der letzte Zug.", fr: "C'est le dernier train." } },
    { id: "de.nachster", en: "nächster", fr: "prochain", exemple: { en: "Wir kommen am nächsten Montag.", fr: "Nous venons lundi prochain." } },
  ],
  grammaire: `## L'idée
Quelqu'un doit montrer le genre et le cas. Si l'article *der, die, das* le fait déjà, l'adjectif se repose : **-e** ou **-en**.

## Le tableau
| | m. | f. | n. | pl. |
|---|---|---|---|---|
| nom. | *der gut**e*** | *die gut**e*** | *das gut**e*** | *die gut**en*** |
| acc. | *den gut**en*** | *die gut**e*** | *das gut**e*** | *die gut**en*** |
| dat. | *dem gut**en*** | *der gut**en*** | *dem gut**en*** | *den gut**en*** |
| gén. | *des gut**en*** | *der gut**en*** | *des gut**en*** | *der gut**en*** |

## En deux phrases
- **-e** : cinq cases, le singulier de *der, die, das* au nominatif, et *die, das* à l'accusatif
- **-en** : tout le reste

## Pareil après
*dieser, jeder, welcher, alle* : *dies**er** gut**e** Mann, alle klein**en** Kinder*

## Après sein : rien
*Der Mann ist **gut**.*`,
  exercices: [
    { type: "trous", question: "der gut___ Freund", indice: "terminaison", reponses: ["e"] },
    { type: "paires", paires: [["der gute Mann", "l'homme bon"], ["den neuen Film", "le nouveau film (accusatif)"], ["mit dem alten Auto", "avec la vieille voiture"], ["die kleinen Kinder", "les petits enfants"], ["letzter", "dernier"]] },
    { type: "trous", question: "Ich sehe den neu___ Film.", indice: "terminaison", reponses: ["en"] },
    { type: "ordre", question: "L'homme bon nous aide.", mots: ["Der", "gute", "Mann", "hilft", "uns."], reponses: ["Der gute Mann hilft uns."] },
    { type: "trous", question: "mit dem alt___ Auto", indice: "terminaison", reponses: ["en"] },
    { type: "dictee", audio: "Hast du den neuen Film gesehen?", traduction: "As-tu vu le nouveau film ?", reponses: ["Hast du den neuen Film gesehen?"] },
    { type: "trous", question: "die klein___ Kinder", indice: "terminaison", reponses: ["en"] },
    { type: "ecoute", audio: "Er fährt mit dem alten Auto.", traduction: "Il roule avec la vieille voiture.", options: ["Er fährt mit dem alten Auto.", "Die kleinen Kinder schlafen schon.", "Das ist der letzte Zug."], reponse: "Er fährt mit dem alten Auto." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das Haus ist … »", options: ["klein", "kleines", "kleine"], reponse: "klein" },
    { type: "ordre", question: "Nous venons lundi prochain.", mots: ["Wir", "kommen", "am", "nächsten", "Montag."], reponses: ["Wir kommen am nächsten Montag."] },
    { type: "traduction", sens: "fr-en", question: "C'est le dernier train.", reponses: ["Das ist der letzte Zug."] },
    { type: "dictee", audio: "Das ist der letzte Zug.", traduction: "C'est le dernier train.", reponses: ["Das ist der letzte Zug."] },
  ],
});
