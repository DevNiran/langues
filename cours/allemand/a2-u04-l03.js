Cours.lecon("allemand", {
  id: "a2-u04-l03",
  titre: "Ich glaube, dass… : rapporter une idée",
  objectifs: ["Relier avec dass", "Donner un avis", "Savoir se passer de dass"],
  vocabulaire: [
    { id: "de.dass", en: "dass", fr: "que", exemple: { en: "Ich glaube, dass er recht hat.", fr: "Je crois qu'il a raison." } },
    { id: "de.glauben", en: "glauben", fr: "croire", exemple: { en: "Ich glaube dir nicht.", fr: "Je ne te crois pas." } },
    { id: "de.wichtig", en: "wichtig", fr: "important", exemple: { en: "Es ist wichtig, dass du kommst.", fr: "C'est important que tu viennes." } },
    { id: "de.sicher", en: "sicher", fr: "sûr", exemple: { en: "Bist du sicher, dass es stimmt?", fr: "Es-tu sûr que c'est juste ?" } },
    { id: "de.hoffen", en: "hoffen", fr: "espérer", exemple: { en: "Ich hoffe, dass du gewinnst.", fr: "J'espère que tu gagnes." } },
    { id: "de.schade", en: "schade", fr: "dommage", exemple: { en: "Schade, dass du gehen musst.", fr: "Dommage que tu doives partir." } },
  ],
  grammaire: `## Dass : verbe à la fin
| Principale | , | dass | … | verbe |
|---|---|---|---|---|
| *Ich weiß* | , | ***dass*** | *du morgen* | ***kommst**.* |

## Après quoi ?
- penser, dire : *ich glaube, ich denke, ich finde, er sagt, ich weiß, ich hoffe*
- *es ist* + adjectif : *es ist schön / wichtig / möglich, dass…*

## Pas de subjonctif
« Il est important que tu **viennes** » → *Es ist wichtig, dass du **kommst**.* L'indicatif suffit.

## Sans dass, ordre normal
*Ich glaube, **er kommt** morgen.* = *Ich glaube, **dass** er morgen **kommt**.* Très courant à l'oral.

## Dass ou das ?
*dass* (deux s) relie deux phrases ; *das* est l'article ou « cela » : *Ich glaube **das** nicht.*`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je crois qu'il vient.", reponses: ["Ich glaube, dass er kommt. / Ich glaube, er kommt."] },
    { type: "paires", paires: [["dass", "que"], ["glauben", "croire"], ["wichtig", "important"], ["sicher", "sûr"], ["hoffen", "espérer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« …, dass er »", options: ["gegangen ist", "ist gegangen", "gegangen"], reponse: "gegangen ist" },
    { type: "ordre", question: "Je crois qu'il a raison.", mots: ["Ich", "glaube,", "dass", "er", "recht", "hat."], reponses: ["Ich glaube, dass er recht hat."] },
    { type: "trous", question: "Es ist wichtig, ___ du kommst.", indice: "que", reponses: ["dass"] },
    { type: "dictee", audio: "Ich glaube dir nicht.", traduction: "Je ne te crois pas.", reponses: ["Ich glaube dir nicht."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne crois pas ça. »", options: ["Ich glaube das nicht.", "Ich glaube dass nicht.", "Ich glaube nicht dass."], reponse: "Ich glaube das nicht." },
    { type: "ecoute", audio: "Es ist wichtig, dass du kommst.", traduction: "C'est important que tu viennes.", options: ["Es ist wichtig, dass du kommst.", "Bist du sicher, dass es stimmt?", "Ich hoffe, dass du gewinnst."], reponse: "Es ist wichtig, dass du kommst." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Schade, dass… »", options: ["du gehen musst", "du musst gehen", "musst du gehen"], reponse: "du gehen musst" },
    { type: "ordre", question: "Dommage que tu doives partir.", mots: ["Schade,", "dass", "du", "gehen", "musst."], reponses: ["Schade, dass du gehen musst."] },
    { type: "dictee", audio: "Ich hoffe, dass du gewinnst.", traduction: "J'espère que tu gagnes.", reponses: ["Ich hoffe, dass du gewinnst."] },
  ],
});
