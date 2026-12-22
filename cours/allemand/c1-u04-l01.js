Cours.lecon("allemand", {
  id: "c1-u04-l01",
  titre: "La mise en relief",
  objectifs: ["Exploiter la première position", "Mettre en valeur la fin de phrase", "Construire une phrase clivée"],
  vocabulaire: [
    { id: "de.gerade", en: "gerade", fr: "justement / précisément", exemple: { en: "Gerade das gefällt mir.", fr: "C'est justement ça qui me plaît." } },
    { id: "de.ausgerechnet", en: "ausgerechnet", fr: "justement (il a fallu que)", exemple: { en: "Ausgerechnet heute regnet es.", fr: "Il fallait que ça tombe aujourd'hui, la pluie." } },
    { id: "de.sogar", en: "sogar", fr: "même", exemple: { en: "Sogar mein Vater hat gelacht.", fr: "Même mon père a ri." } },
    { id: "de.was-mich-betrifft", en: "was mich betrifft", fr: "en ce qui me concerne", exemple: { en: "Was mich betrifft, bin ich zufrieden.", fr: "En ce qui me concerne, je suis satisfait." } },
    { id: "de.erst", en: "erst", fr: "seulement / pas avant", exemple: { en: "Er kommt erst morgen.", fr: "Il n'arrive que demain." } },
    { id: "de.nicht-einmal", en: "nicht einmal", fr: "même pas", exemple: { en: "Er hat nicht einmal gegrüßt.", fr: "Il n'a même pas dit bonjour." } },
  ],
  grammaire: `## La position 1 est un projecteur
| Phrase neutre | Mise en relief |
|---|---|
| *Ich kenne diesen Mann nicht.* | ***Diesen Mann** kenne ich nicht.* |
| *Ich habe das nie gesagt.* | ***Nie** habe ich das gesagt!* |
| *Er kann schwimmen.* | ***Schwimmen** kann er.* |

Grâce aux cas, l'objet peut passer devant sans ambiguïté : *Den Hund beißt der Mann.* — C'est l'homme qui mord !

## C'est… qui
L'allemand préfère l'accent de voix ou l'ordre : ***Ich** habe das gemacht.* Possible aussi : *Es war Paul, **der** angerufen hat.*

## Nur ou erst ?
- ***nur*** : quantité finale — *Ich habe **nur** zwei.*
- ***erst*** : on attend la suite — *Es ist **erst** acht.* — Il n'est **que** huit heures.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Den Hund beißt der Mann. » Qui mord ?", options: ["l'homme", "le chien", "les deux"], reponse: "l'homme" },
    { type: "paires", paires: [["gerade", "justement / précisément"], ["ausgerechnet", "justement (il a fallu que)"], ["sogar", "même"], ["was mich betrifft", "en ce qui me concerne"], ["erst", "seulement / pas avant"]] },
    { type: "trous", question: "Es ist ___ acht Uhr.", indice: "ne… que (heure)", reponses: ["erst"] },
    { type: "ordre", question: "C'est justement ça qui me plaît.", mots: ["Gerade", "das", "gefällt", "mir."], reponses: ["Gerade das gefällt mir."] },
    { type: "trous", question: "___ mein Vater hat gelacht.", indice: "même", reponses: ["Sogar / Selbst"] },
    { type: "dictee", audio: "Ausgerechnet heute regnet es.", traduction: "Il fallait que ça tombe aujourd'hui, la pluie.", reponses: ["Ausgerechnet heute regnet es."] },
    { type: "traduction", sens: "fr-en", question: "Il n'arrive que demain.", reponses: ["Er kommt erst morgen."] },
    { type: "ecoute", audio: "Sogar mein Vater hat gelacht.", traduction: "Même mon père a ri.", options: ["Sogar mein Vater hat gelacht.", "Was mich betrifft, bin ich zufrieden.", "Er kommt erst morgen."], reponse: "Sogar mein Vater hat gelacht." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne le connais pas, cet homme. »", options: ["Diesen Mann kenne ich nicht.", "Dieser Mann kenne ich nicht.", "Diesen Mann ich kenne nicht."], reponse: "Diesen Mann kenne ich nicht." },
    { type: "ordre", question: "Il n'a même pas dit bonjour.", mots: ["Er", "hat", "nicht", "einmal", "gegrüßt."], reponses: ["Er hat nicht einmal gegrüßt."] },
    { type: "dictee", audio: "Er kommt erst morgen.", traduction: "Il n'arrive que demain.", reponses: ["Er kommt erst morgen."] },
  ],
});
