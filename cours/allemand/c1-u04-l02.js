Cours.lecon("allemand", {
  id: "c1-u04-l02",
  titre: "Nur, erst, sogar, ausgerechnet",
  objectifs: ["Distinguer nur et erst", "Dire même et même pas", "Placer ces mots"],
  vocabulaire: [
    { id: "de.erst", en: "erst", fr: "seulement / pas avant", exemple: { en: "Er kommt erst morgen.", fr: "Il n'arrive que demain." } },
    { id: "de.sogar", en: "sogar", fr: "même", exemple: { en: "Sogar mein Vater hat gelacht.", fr: "Même mon père a ri." } },
    { id: "de.nicht-einmal", en: "nicht einmal", fr: "même pas", exemple: { en: "Er hat nicht einmal gegrüßt.", fr: "Il n'a même pas dit bonjour." } },
    { id: "de.ausgerechnet", en: "ausgerechnet", fr: "justement (il a fallu que)", exemple: { en: "Ausgerechnet heute regnet es.", fr: "Il fallait que ça tombe aujourd'hui, la pluie." } },
    { id: "de.nur", en: "nur", fr: "seulement, ne… que", exemple: { en: "Ich habe nur zwei Euro.", fr: "Je n'ai que deux euros." } },
    { id: "de.vor-allem", en: "vor allem", fr: "surtout", exemple: { en: "Ich esse vor allem Gemüse.", fr: "Je mange surtout des légumes." } },
  ],
  grammaire: `## Nur ou erst ? Deux « ne… que »
| Mot | Idée | Exemple |
|---|---|---|
| ***nur*** | quantité finale, limite | *Ich habe **nur** zwei.* |
| ***erst*** | on attend la suite, c'est plus tôt ou plus tard que prévu | *Es ist **erst** acht.* |

*Er ist **erst** zehn.* — Il n'a que dix ans (il grandira). *Er kommt **erst** morgen.* — pas avant demain.

## Le contraire d'erst : schon
*Es ist **schon** acht!* — Déjà huit heures !

## Même, même pas
***sogar** / **selbst** mein Vater* — même mon père ; ***nicht einmal** mein Vater* — même pas mon père

## Ausgerechnet : l'ironie du sort
***Ausgerechnet** du sagst das!* — Et c'est toi qui dis ça !

## Leur place
Juste **devant** le mot visé : *Nur **ich** habe zwei.* / *Ich habe nur **zwei**.*`,
  exercices: [
    { type: "trous", question: "Es ist ___ acht Uhr.", indice: "ne… que (heure)", reponses: ["erst"] },
    { type: "paires", paires: [["erst", "seulement / pas avant"], ["sogar", "même"], ["nicht einmal", "même pas"], ["ausgerechnet", "justement (il a fallu que)"], ["nur", "seulement, ne… que"]] },
    { type: "trous", question: "___ mein Vater hat gelacht.", indice: "même", reponses: ["Sogar / Selbst"] },
    { type: "ordre", question: "Il n'arrive que demain.", mots: ["Er", "kommt", "erst", "morgen."], reponses: ["Er kommt erst morgen."] },
    { type: "traduction", sens: "fr-en", question: "Il n'arrive que demain.", reponses: ["Er kommt erst morgen."] },
    { type: "dictee", audio: "Sogar mein Vater hat gelacht.", traduction: "Même mon père a ri.", reponses: ["Sogar mein Vater hat gelacht."] },
    { type: "trous", question: "Ich habe ___ zwei Euro.", indice: "ne… que (quantité)", reponses: ["nur"] },
    { type: "ecoute", audio: "Er hat nicht einmal gegrüßt.", traduction: "Il n'a même pas dit bonjour.", options: ["Er hat nicht einmal gegrüßt.", "Ausgerechnet heute regnet es.", "Ich habe nur zwei Euro."], reponse: "Er hat nicht einmal gegrüßt." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ausgerechnet du sagst das! »", options: ["Et c'est toi qui dis ça !", "Tu l'as calculé !", "Tu dis seulement ça !"], reponse: "Et c'est toi qui dis ça !" },
    { type: "ordre", question: "Je mange surtout des légumes.", mots: ["Ich", "esse", "vor", "allem", "Gemüse."], reponses: ["Ich esse vor allem Gemüse."] },
    { type: "dictee", audio: "Ich habe nur zwei Euro.", traduction: "Je n'ai que deux euros.", reponses: ["Ich habe nur zwei Euro."] },
  ],
});
