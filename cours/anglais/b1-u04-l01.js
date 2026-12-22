Cours.lecon("anglais", {
  id: "b1-u04-l01",
  titre: "Le passif : it was built in 1900",
  objectifs: ["Mettre l'accent sur ce qui subit l'action", "Former le passif à trois temps", "Traduire « on »"],
  vocabulaire: [
    { id: "en.is-made", en: "is made", fr: "est fabriqué", exemple: { en: "This cheese is made in France.", fr: "Ce fromage est fabriqué en France." } },
    { id: "en.was-built", en: "was built", fr: "a été construit", exemple: { en: "The bridge was built in 1900.", fr: "Le pont a été construit en 1900." } },
    { id: "en.has-been-cancelled", en: "has been cancelled", fr: "a été annulé", exemple: { en: "The concert has been cancelled.", fr: "Le concert a été annulé." } },
    { id: "en.by", en: "by", fr: "par", exemple: { en: "It was written by a teacher.", fr: "Il a été écrit par un professeur." } },
    { id: "en.steal", en: "steal", fr: "voler (dérober)", note: "steal, stole, stolen.", exemple: { en: "My bike was stolen yesterday.", fr: "On m'a volé mon vélo hier." } },
    { id: "en.deliver", en: "deliver", fr: "livrer", exemple: { en: "The parcel will be delivered tomorrow.", fr: "Le colis sera livré demain." } },
    { id: "en.invent", en: "invent", fr: "inventer", exemple: { en: "Who invented the telephone?", fr: "Qui a inventé le téléphone ?" } },
    { id: "en.repair", en: "repair", fr: "réparer", exemple: { en: "My car is being repaired.", fr: "Ma voiture est en réparation." } },
  ],
  grammaire: `## Be + participe passé
C'est **be** qui porte le temps :
| Temps | Exemple |
|---|---|
| présent | *It **is** made here.* |
| prétérit | *It **was** made in 1990.* |
| present perfect | *It **has been** made.* |
| futur | *It **will be** made.* |
| en cours | *It **is being** made.* |

## Quand l'utiliser ?
Quand on ne sait pas qui agit, ou que ce n'est pas important : *My bike was stolen.*

## « On » = souvent un passif
- *English is spoken here.* — **On** parle anglais ici.
- *I was told to wait.* — **On** m'a dit d'attendre.

## Une chose impossible en français
La personne peut devenir sujet : *I **was given** a book.* — On m'a donné un livre.`,
  exercices: [
    { type: "trous", question: "The bridge ___ built in 1900.", indice: "être, passé", reponses: ["was"] },
    { type: "paires", paires: [["is made", "est fabriqué"], ["was built", "a été construit"], ["has been cancelled", "a été annulé"], ["by", "par"], ["steal", "voler (dérober)"]] },
    { type: "trous", question: "English is ___ (speak) here.", indice: "parler", reponses: ["spoken"] },
    { type: "ordre", question: "Ce fromage est fabriqué en France.", mots: ["This", "cheese", "is", "made", "in", "France."], reponses: ["This cheese is made in France."] },
    { type: "trous", question: "The concert has ___ cancelled.", indice: "participe de be", reponses: ["been"] },
    { type: "dictee", audio: "The bridge was built in 1900.", traduction: "Le pont a été construit en 1900.", reponses: ["The bridge was built in 1900."] },
    { type: "traduction", sens: "fr-en", question: "Ma voiture a été volée.", reponses: ["My car was stolen. / My car has been stolen."] },
    { type: "ecoute", audio: "The concert has been cancelled.", traduction: "Le concert a été annulé.", options: ["The concert has been cancelled.", "It was written by a teacher.", "My bike was stolen yesterday."], reponse: "The concert has been cancelled." },
    { type: "traduction", sens: "fr-en", question: "Ce livre a été écrit par un professeur.", reponses: ["This book was written by a teacher."] },
    { type: "ordre", question: "Ma voiture est en réparation.", mots: ["My", "car", "is", "being", "repaired."], reponses: ["My car is being repaired."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« On m'a dit d'attendre. »", options: ["I was told to wait.", "One told me wait.", "I was said to wait."], reponse: "I was told to wait." },
    { type: "dictee", audio: "Who invented the telephone?", traduction: "Qui a inventé le téléphone ?", reponses: ["Who invented the telephone?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Le colis sera livré demain. »", options: ["The parcel will be delivered tomorrow.", "The parcel will deliver tomorrow.", "The parcel is delivered yesterday."], reponse: "The parcel will be delivered tomorrow." },
  ],
});
