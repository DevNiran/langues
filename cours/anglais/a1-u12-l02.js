Cours.lecon("anglais", {
  id: "a1-u12-l02",
  titre: "Mes projets du week-end",
  objectifs: ["Parler de ses projets", "Proposer une sortie", "Accepter ou refuser"],
  vocabulaire: [
    { id: "en.let-s", en: "let's", fr: "allons / et si on…", exemple: { en: "Let's go to the beach!", fr: "Allons à la plage !" } },
    { id: "en.visit", en: "visit", fr: "rendre visite à / visiter", note: "Marche aussi pour les personnes.", exemple: { en: "I'm going to visit my parents.", fr: "Je vais rendre visite à mes parents." } },
    { id: "en.stay-at-home", en: "stay at home", fr: "rester à la maison", exemple: { en: "I'm going to stay at home.", fr: "Je vais rester à la maison." } },
    { id: "en.go-shopping", en: "go shopping", fr: "faire du shopping", exemple: { en: "We're going to go shopping.", fr: "Nous allons faire du shopping." } },
    { id: "en.go-out", en: "go out", fr: "sortir", exemple: { en: "Do you want to go out tonight?", fr: "Tu veux sortir ce soir ?" } },
    { id: "en.rest", en: "rest", fr: "se reposer", exemple: { en: "He's going to rest on Sunday.", fr: "Il va se reposer dimanche." } },
    { id: "en.maybe", en: "maybe", fr: "peut-être", exemple: { en: "Maybe we can go together.", fr: "On peut peut-être y aller ensemble." } },
    { id: "en.have-a-nice-weekend", en: "have a nice weekend", fr: "bon week-end", exemple: { en: "Have a nice weekend, everyone!", fr: "Bon week-end à tous !" } },
  ],
  grammaire: `## Proposer
- *Let's go to the cinema!* — Allons au cinéma !
- *Do you want to come?* — Tu veux venir ?
- *What about Saturday?* — Et samedi ?

*Let's* est suivi du verbe **sans to**. Négation : *Let's not go.*

## Répondre
| Accepter | Refuser |
|---|---|
| *Great idea!* | *Sorry, I can't.* |
| *Sure, why not?* | *I'm busy.* — Je suis occupé. |
| *I'd love to.* | *Maybe another time.* |

## Go + -ing pour les activités
*go shopping*, *go swimming*, *go running*, *go dancing*

## Un petit récit
*On Saturday, I'm going to go shopping. Then I'm going to see some friends. On Sunday, I'm going to rest.*`,
  exercices: [
    { type: "trous", question: "___ go to the beach!", indice: "allons", reponses: ["Let's / Let us"] },
    { type: "paires", paires: [["let's", "allons / et si on…"], ["visit", "rendre visite à / visiter"], ["stay at home", "rester à la maison"], ["go shopping", "faire du shopping"], ["go out", "sortir"]] },
    { type: "trous", question: "We're going to go ___ (shop).", indice: "shopping", reponses: ["shopping"] },
    { type: "ordre", question: "Allons à la plage !", mots: ["Let's", "go", "to", "the", "beach!"], reponses: ["Let's go to the beach!"] },
    { type: "traduction", sens: "fr-en", question: "Allons au cinéma !", reponses: ["Let's go to the cinema! / Let's go to the movies!"] },
    { type: "dictee", audio: "I'm going to visit my parents.", traduction: "Je vais rendre visite à mes parents.", reponses: ["I'm going to visit my parents. / I am going to visit my parents."] },
    { type: "traduction", sens: "fr-en", question: "Je vais rester à la maison.", reponses: ["I'm going to stay at home. / I'm going to stay home. / I am going to stay at home. / I am going to stay home."] },
    { type: "ecoute", audio: "I'm going to stay at home.", traduction: "Je vais rester à la maison.", options: ["I'm going to stay at home.", "We're going to go shopping.", "Do you want to go out tonight?"], reponse: "I'm going to stay at home." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous refusez poliment :", options: ["Sorry, I can't. I'm busy.", "Great idea!", "Sure, why not?"], reponse: "Sorry, I can't. I'm busy." },
    { type: "ordre", question: "Bon week-end à tous !", mots: ["Have", "a", "nice", "weekend,", "everyone!"], reponses: ["Have a nice weekend, everyone!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Allons nager ! »", options: ["Let's go swimming!", "Let's to go swim!", "Let's going swimming!"], reponse: "Let's go swimming!" },
    { type: "dictee", audio: "Maybe we can go together.", traduction: "On peut peut-être y aller ensemble.", reponses: ["Maybe we can go together."] },
    { type: "traduction", sens: "en-fr", question: "Do you want to go out tonight?", reponses: ["Tu veux sortir ce soir ? / Veux-tu sortir ce soir ? / Voulez-vous sortir ce soir ? / Vous voulez sortir ce soir ? / Est-ce que tu veux sortir ce soir ?"] },
  ],
});
