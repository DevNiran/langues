Cours.lecon("anglais", {
  id: "c2-u01-l02",
  titre: "Should you need help : formules et « if » sans if",
  objectifs: ["Employer les formules figées", "Supprimer if", "Lire un texte littéraire"],
  vocabulaire: [
    { id: "en.as-it-were", en: "as it were", fr: "pour ainsi dire", exemple: { en: "He is, as it were, a genius.", fr: "C'est, pour ainsi dire, un génie." } },
    { id: "en.be-that-as-it-may", en: "be that as it may", fr: "quoi qu'il en soit", exemple: { en: "Be that as it may, we must decide.", fr: "Quoi qu'il en soit, nous devons décider." } },
    { id: "en.come-what-may", en: "come what may", fr: "quoi qu'il arrive", exemple: { en: "I'll be there, come what may.", fr: "Je serai là, quoi qu'il arrive." } },
    { id: "en.should-you-need", en: "should you need", fr: "si vous avez besoin de", exemple: { en: "Should you need help, call me.", fr: "Si vous avez besoin d'aide, appelez-moi." } },
    { id: "en.so-be-it", en: "so be it", fr: "qu'il en soit ainsi / soit", exemple: { en: "If he refuses, so be it.", fr: "S'il refuse, soit." } },
    { id: "en.were-it-not-for", en: "were it not for", fr: "sans / si ce n'était", exemple: { en: "Were it not for you, I'd quit.", fr: "Sans toi, je démissionnerais." } },
  ],
  grammaire: `## Des if sans if
| Soutenu | Courant |
|---|---|
| ***Should you need** help…* | *If you need help…* |
| ***Were I to** refuse…* | *If I refused…* |
| ***Had she known**…* | *If she had known…* |
| ***Were it not for** you…* | *If it weren't for you…* / *Without you…* |

Négation : ***Had** she **not** known…* (jamais « Hadn't she known » dans ce sens).

## Les formules figées
| Formule | Sens |
|---|---|
| *God save the King* | que Dieu protège le roi |
| *long live…* | vive… |
| *if need be* | au besoin |
| *far be it from me to…* | loin de moi l'idée de… |
| *suffice it to say* | qu'il suffise de dire |

## En littérature
- l'adjectif s'ouvre en tête : *Silent and pale, she waited.*
- l'adjectif suit le nom : *the only solution **possible***
- le lieu ouvre la phrase et inverse : *Down the hill **came the rider**.*`,
  exercices: [
    { type: "trous", question: "___ you need help, call me.", indice: "si, tournure soutenue", reponses: ["Should"] },
    { type: "paires", paires: [["as it were", "pour ainsi dire"], ["be that as it may", "quoi qu'il en soit"], ["come what may", "quoi qu'il arrive"], ["should you need", "si vous avez besoin de"], ["so be it", "qu'il en soit ainsi / soit"]] },
    { type: "traduction", sens: "fr-en", question: "Je serai là, quoi qu'il arrive.", reponses: ["I'll be there, come what may. / I'll be there no matter what. / I will be there, come what may. / I will be there no matter what."] },
    { type: "ordre", question: "C'est, pour ainsi dire, un génie.", mots: ["He", "is,", "as", "it", "were,", "a", "genius."], reponses: ["He is, as it were, a genius."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Were I to refuse… » =", options: ["If I refused…", "When I refused…", "Because I refuse…"], reponse: "If I refused…" },
    { type: "dictee", audio: "Be that as it may, we must decide.", traduction: "Quoi qu'il en soit, nous devons décider.", reponses: ["Be that as it may, we must decide."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« if need be »", options: ["au besoin", "si on doit être", "en cas d'envie"], reponse: "au besoin" },
    { type: "ecoute", audio: "I'll be there, come what may.", traduction: "Je serai là, quoi qu'il arrive.", options: ["I'll be there, come what may.", "Should you need help, call me.", "If he refuses, so be it."], reponse: "I'll be there, come what may." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Were it not for you »", options: ["sans toi", "pour toi", "ce n'était pas toi"], reponse: "sans toi" },
    { type: "ordre", question: "Sans toi, je démissionnerais.", mots: ["Were", "it", "not", "for", "you,", "I'd", "quit."], reponses: ["Were it not for you, I'd quit."] },
    { type: "dictee", audio: "If he refuses, so be it.", traduction: "S'il refuse, soit.", reponses: ["If he refuses, so be it."] },
  ],
});
