Cours.lecon("allemand", {
  id: "c1-u04-l01",
  titre: "Diesen Mann kenne ich nicht : l'ordre des mots",
  objectifs: ["Exploiter la première position", "Mettre en valeur la fin", "Construire une phrase clivée"],
  vocabulaire: [
    { id: "de.was-mich-betrifft", en: "was mich betrifft", fr: "en ce qui me concerne", exemple: { en: "Was mich betrifft, bin ich zufrieden.", fr: "En ce qui me concerne, je suis satisfait." } },
    { id: "de.gerade", en: "gerade", fr: "justement / précisément", exemple: { en: "Gerade das gefällt mir.", fr: "C'est justement ça qui me plaît." } },
    { id: "de.betonen", en: "betonen", fr: "souligner, accentuer", exemple: { en: "Er betont jedes Wort.", fr: "Il accentue chaque mot." } },
    { id: "de.nie-im-leben", en: "nie im Leben", fr: "jamais de la vie", exemple: { en: "Nie im Leben mache ich das!", fr: "Jamais de la vie je ne ferai ça !" } },
    { id: "de.es-war-paul-der", en: "es war Paul, der", fr: "c'est Paul qui", exemple: { en: "Es war Paul, der angerufen hat.", fr: "C'est Paul qui a appelé." } },
    { id: "de.was-ist", en: "was … ist", fr: "ce qui est… (mise en relief)", exemple: { en: "Was mich stört, ist der Lärm.", fr: "Ce qui me dérange, c'est le bruit." } },
  ],
  grammaire: `## La position 1 est un projecteur
| Phrase neutre | Mise en relief |
|---|---|
| *Ich kenne diesen Mann nicht.* | ***Diesen Mann** kenne ich nicht.* |
| *Ich habe das nie gesagt.* | ***Nie** habe ich das gesagt!* |
| *Er kann schwimmen.* | ***Schwimmen** kann er.* |

Grâce aux cas, l'objet peut passer devant sans ambiguïté : *Den Hund beißt der Mann.* — C'est l'homme qui mord !

## La fin de phrase aussi
L'information **nouvelle** va vers la fin : *Ich habe gestern im Zug **meinen alten Lehrer** getroffen.*

## C'est… qui
L'allemand préfère l'accent de voix : ***Ich** habe das gemacht.* (C'est moi qui…) Possible aussi : *Es war Paul, **der** angerufen hat.*

## Ce qui… c'est…
***Was** mich stört, **ist** der Lärm.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Den Hund beißt der Mann. » Qui mord ?", options: ["l'homme", "le chien", "les deux"], reponse: "l'homme" },
    { type: "paires", paires: [["was mich betrifft", "en ce qui me concerne"], ["gerade", "justement / précisément"], ["betonen", "souligner, accentuer"], ["nie im Leben", "jamais de la vie"], ["es war Paul, der", "c'est Paul qui"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne le connais pas, cet homme. »", options: ["Diesen Mann kenne ich nicht.", "Dieser Mann kenne ich nicht.", "Diesen Mann ich kenne nicht."], reponse: "Diesen Mann kenne ich nicht." },
    { type: "ordre", question: "En ce qui me concerne, je suis satisfait.", mots: ["Was", "mich", "betrifft,", "bin", "ich", "zufrieden."], reponses: ["Was mich betrifft, bin ich zufrieden."] },
    { type: "trous", question: "Es war Paul, ___ angerufen hat.", indice: "qui", reponses: ["der"] },
    { type: "dictee", audio: "Gerade das gefällt mir.", traduction: "C'est justement ça qui me plaît.", reponses: ["Gerade das gefällt mir."] },
    { type: "trous", question: "Was mich stört, ___ der Lärm.", indice: "c'est", reponses: ["ist"] },
    { type: "ecoute", audio: "Er betont jedes Wort.", traduction: "Il accentue chaque mot.", options: ["Er betont jedes Wort.", "Nie im Leben mache ich das!", "Es war Paul, der angerufen hat."], reponse: "Er betont jedes Wort." },
    { type: "traduction", sens: "fr-en", question: "En ce qui me concerne, je suis satisfait.", reponses: ["Was mich betrifft, bin ich zufrieden."] },
    { type: "ordre", question: "Ce qui me dérange, c'est le bruit.", mots: ["Was", "mich", "stört,", "ist", "der", "Lärm."], reponses: ["Was mich stört, ist der Lärm."] },
    { type: "dictee", audio: "Es war Paul, der angerufen hat.", traduction: "C'est Paul qui a appelé.", reponses: ["Es war Paul, der angerufen hat."] },
  ],
});
