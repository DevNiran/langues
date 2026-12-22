Cours.lecon("allemand", {
  id: "a2-u04-l01",
  titre: "Weil et dass",
  objectifs: ["Donner une raison", "Rapporter une idée", "Mettre le verbe à la fin"],
  vocabulaire: [
    { id: "de.weil", en: "weil", fr: "parce que", exemple: { en: "Ich bleibe hier, weil es regnet.", fr: "Je reste ici parce qu'il pleut." } },
    { id: "de.dass", en: "dass", fr: "que", exemple: { en: "Ich glaube, dass er recht hat.", fr: "Je crois qu'il a raison." } },
    { id: "de.denn", en: "denn", fr: "car", exemple: { en: "Ich gehe, denn ich bin müde.", fr: "Je pars, car je suis fatigué." } },
    { id: "de.deshalb", en: "deshalb", fr: "c'est pourquoi", exemple: { en: "Es regnet, deshalb bleibe ich hier.", fr: "Il pleut, c'est pourquoi je reste ici." } },
    { id: "de.glauben", en: "glauben", fr: "croire", exemple: { en: "Ich glaube dir nicht.", fr: "Je ne te crois pas." } },
    { id: "de.wichtig", en: "wichtig", fr: "important", exemple: { en: "Es ist wichtig, dass du kommst.", fr: "C'est important que tu viennes." } },
  ],
  grammaire: `## Dans la subordonnée, le verbe va à la fin
*Er ist müde.* → *…, weil er müde **ist**.*

| Principale | , | mot | … | verbe |
|---|---|---|---|---|
| *Ich bleibe zu Hause* | , | ***weil*** | *ich krank* | ***bin**.* |
| *Ich weiß* | , | ***dass*** | *du morgen* | ***kommst**.* |

La **virgule** est obligatoire.

## Avec un modal ou un parfait
Le verbe **conjugué** ferme la marche : *…, weil ich arbeiten **muss**.* — *…, dass er gegangen **ist**.*

## Subordonnée en tête
Elle compte pour la position 1 : *Weil es regnet, **bleibe** ich hier.*

## Trois façons de dire la cause
*weil* (verbe à la fin), *denn* (ordre normal), *deshalb* (inversion)`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je reste ici parce que je suis malade.", reponses: ["Ich bleibe hier, weil ich krank bin."] },
    { type: "paires", paires: [["weil", "parce que"], ["dass", "que"], ["denn", "car"], ["deshalb", "c'est pourquoi"], ["glauben", "croire"]] },
    { type: "traduction", sens: "fr-en", question: "Je crois qu'il vient.", reponses: ["Ich glaube, dass er kommt."] },
    { type: "ordre", question: "Je reste ici parce qu'il pleut.", mots: ["Ich", "bleibe", "hier,", "weil", "es", "regnet."], reponses: ["Ich bleibe hier, weil es regnet."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« …, weil »", options: ["ich keine Zeit habe", "ich habe keine Zeit", "habe ich keine Zeit"], reponse: "ich keine Zeit habe" },
    { type: "dictee", audio: "Ich glaube, dass er recht hat.", traduction: "Je crois qu'il a raison.", reponses: ["Ich glaube, dass er recht hat."] },
    { type: "trous", question: "Es regnet, ___ bleibe ich hier.", indice: "c'est pourquoi", reponses: ["deshalb"] },
    { type: "ecoute", audio: "Ich gehe, denn ich bin müde.", traduction: "Je pars, car je suis fatigué.", options: ["Ich gehe, denn ich bin müde.", "Es regnet, deshalb bleibe ich hier.", "Ich glaube dir nicht."], reponse: "Ich gehe, denn ich bin müde." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« …, dass er »", options: ["gegangen ist", "ist gegangen", "gegangen"], reponse: "gegangen ist" },
    { type: "ordre", question: "C'est important que tu viennes.", mots: ["Es", "ist", "wichtig,", "dass", "du", "kommst."], reponses: ["Es ist wichtig, dass du kommst."] },
    { type: "dictee", audio: "Ich glaube dir nicht.", traduction: "Je ne te crois pas.", reponses: ["Ich glaube dir nicht."] },
  ],
});
