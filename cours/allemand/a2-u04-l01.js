Cours.lecon("allemand", {
  id: "a2-u04-l01",
  titre: "Weil, denn, deshalb : la cause",
  objectifs: ["Donner une raison", "Mettre le verbe à la fin après weil", "Choisir entre trois mots"],
  vocabulaire: [
    { id: "de.weil", en: "weil", fr: "parce que", exemple: { en: "Ich bleibe hier, weil es regnet.", fr: "Je reste ici parce qu'il pleut." } },
    { id: "de.denn", en: "denn", fr: "car", exemple: { en: "Ich gehe, denn ich bin müde.", fr: "Je pars, car je suis fatigué." } },
    { id: "de.deshalb", en: "deshalb", fr: "c'est pourquoi", exemple: { en: "Es regnet, deshalb bleibe ich hier.", fr: "Il pleut, c'est pourquoi je reste ici." } },
    { id: "de.der-grund", en: "der Grund", fr: "la raison", exemple: { en: "Das ist ein guter Grund.", fr: "C'est une bonne raison." } },
    { id: "de.krank", en: "krank", fr: "malade", exemple: { en: "Er fehlt, weil er krank ist.", fr: "Il est absent parce qu'il est malade." } },
    { id: "de.also", en: "also", fr: "donc", exemple: { en: "Ich bin müde, also gehe ich.", fr: "Je suis fatigué, donc je m'en vais." } },
  ],
  grammaire: `## Weil : le verbe part à la fin
*Er ist müde.* → *…, weil er müde **ist**.*

| Principale | , | weil | … | verbe |
|---|---|---|---|---|
| *Ich bleibe zu Hause* | , | ***weil*** | *ich krank* | ***bin**.* |

La **virgule** est obligatoire.

## Avec un modal ou un parfait
Le verbe **conjugué** ferme la marche : *…, weil ich arbeiten **muss**.* — *…, weil er gegangen **ist**.*

## Weil en tête
Toute la subordonnée compte pour la place 1 : *Weil es regnet, **bleibe** ich hier.*

## Trois façons, trois ordres
| Mot | Place du verbe |
|---|---|
| *weil* | à la fin |
| *denn* | ordre normal |
| *deshalb, also* | juste après |

*Warum? — **Weil** ich keine Zeit habe.* : seul *weil* peut répondre à *warum*.`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je reste ici parce que je suis malade.", reponses: ["Ich bleibe hier, weil ich krank bin."] },
    { type: "paires", paires: [["weil", "parce que"], ["denn", "car"], ["deshalb", "c'est pourquoi"], ["der Grund", "la raison"], ["krank", "malade"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« …, weil »", options: ["ich keine Zeit habe", "ich habe keine Zeit", "habe ich keine Zeit"], reponse: "ich keine Zeit habe" },
    { type: "ordre", question: "Je reste ici parce qu'il pleut.", mots: ["Ich", "bleibe", "hier,", "weil", "es", "regnet."], reponses: ["Ich bleibe hier, weil es regnet."] },
    { type: "trous", question: "Es regnet, ___ bleibe ich hier.", indice: "c'est pourquoi", reponses: ["deshalb"] },
    { type: "dictee", audio: "Ich gehe, denn ich bin müde.", traduction: "Je pars, car je suis fatigué.", reponses: ["Ich gehe, denn ich bin müde."] },
    { type: "trous", question: "Ich gehe, ___ ich bin müde.", indice: "car", reponses: ["denn"] },
    { type: "ecoute", audio: "Es regnet, deshalb bleibe ich hier.", traduction: "Il pleut, c'est pourquoi je reste ici.", options: ["Es regnet, deshalb bleibe ich hier.", "Das ist ein guter Grund.", "Er fehlt, weil er krank ist."], reponse: "Es regnet, deshalb bleibe ich hier." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« …, weil ich »", options: ["arbeiten muss", "muss arbeiten", "muss zu arbeiten"], reponse: "arbeiten muss" },
    { type: "ordre", question: "Je suis fatigué, donc je m'en vais.", mots: ["Ich", "bin", "müde,", "also", "gehe", "ich."], reponses: ["Ich bin müde, also gehe ich."] },
    { type: "dictee", audio: "Er fehlt, weil er krank ist.", traduction: "Il est absent parce qu'il est malade.", reponses: ["Er fehlt, weil er krank ist."] },
  ],
});
