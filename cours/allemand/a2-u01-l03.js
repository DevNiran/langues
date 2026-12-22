Cours.lecon("allemand", {
  id: "a2-u01-l03",
  titre: "Les participes irréguliers",
  objectifs: ["Mémoriser les participes forts", "Les regrouper par voyelle", "Les réutiliser"],
  vocabulaire: [
    { id: "de.gegessen", en: "gegessen", fr: "mangé", exemple: { en: "Wir haben Fisch gegessen.", fr: "Nous avons mangé du poisson." } },
    { id: "de.getrunken", en: "getrunken", fr: "bu", exemple: { en: "Wer hat meinen Kaffee getrunken?", fr: "Qui a bu mon café ?" } },
    { id: "de.geschrieben", en: "geschrieben", fr: "écrit", exemple: { en: "Sie hat mir geschrieben.", fr: "Elle m'a écrit." } },
    { id: "de.gesehen", en: "gesehen", fr: "vu", exemple: { en: "Ich habe ihn gestern gesehen.", fr: "Je l'ai vu hier." } },
    { id: "de.gesprochen", en: "gesprochen", fr: "parlé", exemple: { en: "Wir haben lange gesprochen.", fr: "Nous avons longtemps parlé." } },
    { id: "de.vergessen", en: "vergessen", fr: "oublié", exemple: { en: "Ich habe deinen Namen vergessen.", fr: "J'ai oublié ton nom." } },
  ],
  grammaire: `## ge- + radical + -en
| Voyelle | Exemples |
|---|---|
| ei → ie | *schreiben → geschrieben, bleiben → geblieben* |
| i → u | *trinken → getrunken, finden → gefunden, singen → gesungen* |
| e → o | *sprechen → gesprochen, helfen → geholfen, nehmen → genommen* |
| pas de changement | *sehen → gesehen, lesen → gelesen, fahren → gefahren, geben → gegeben* |
| i, ie → o | *beginnen → begonnen, fliegen → geflogen, verlieren → verloren* |

## Mixtes : voyelle changée **et** -t
*bringen → gebracht, denken → gedacht, wissen → gewusst, kennen → gekannt*

## Le conseil
Apprenez par trois : *trinken – trank – getrunken*.`,
  exercices: [
    { type: "trous", question: "Hast du Wasser ___ (trinken)?", indice: "bu", reponses: ["getrunken"] },
    { type: "paires", paires: [["gegessen", "mangé"], ["getrunken", "bu"], ["geschrieben", "écrit"], ["gesehen", "vu"], ["gesprochen", "parlé"]] },
    { type: "trous", question: "Sie hat einen Brief ___ (schreiben).", indice: "écrit", reponses: ["geschrieben"] },
    { type: "ordre", question: "Nous avons mangé du poisson.", mots: ["Wir", "haben", "Fisch", "gegessen."], reponses: ["Wir haben Fisch gegessen."] },
    { type: "trous", question: "Ich habe das nicht ___ (wissen).", indice: "su", reponses: ["gewusst"] },
    { type: "dictee", audio: "Wer hat meinen Kaffee getrunken?", traduction: "Qui a bu mon café ?", reponses: ["Wer hat meinen Kaffee getrunken?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai oublié ton nom.", reponses: ["Ich habe deinen Namen vergessen."] },
    { type: "ecoute", audio: "Sie hat mir geschrieben.", traduction: "Elle m'a écrit.", options: ["Sie hat mir geschrieben.", "Ich habe ihn gestern gesehen.", "Wir haben lange gesprochen."], reponse: "Sie hat mir geschrieben." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "participe de « nehmen »", options: ["genommen", "genehmt", "genahmen"], reponse: "genommen" },
    { type: "ordre", question: "J'ai oublié ton nom.", mots: ["Ich", "habe", "deinen", "Namen", "vergessen."], reponses: ["Ich habe deinen Namen vergessen."] },
    { type: "dictee", audio: "Wir haben lange gesprochen.", traduction: "Nous avons longtemps parlé.", reponses: ["Wir haben lange gesprochen."] },
  ],
});
