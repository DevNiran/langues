Cours.lecon("anglais", {
  id: "c2-u01-l01",
  titre: "Le subjonctif et les tournures soutenues",
  objectifs: ["Reconnaître le subjonctif anglais", "L'employer après suggest, insist, essential", "Lire un texte littéraire"],
  vocabulaire: [
    { id: "en.insist-that", en: "insist that", fr: "insister pour que", exemple: { en: "They insist that he be present.", fr: "Ils insistent pour qu'il soit présent." } },
    { id: "en.it-is-essential-that", en: "it is essential that", fr: "il est essentiel que", exemple: { en: "It is essential that she know the truth.", fr: "Il est essentiel qu'elle connaisse la vérité." } },
    { id: "en.as-it-were", en: "as it were", fr: "pour ainsi dire", exemple: { en: "He is, as it were, a genius.", fr: "C'est, pour ainsi dire, un génie." } },
    { id: "en.be-that-as-it-may", en: "be that as it may", fr: "quoi qu'il en soit", exemple: { en: "Be that as it may, we must decide.", fr: "Quoi qu'il en soit, nous devons décider." } },
    { id: "en.lest", en: "lest", fr: "de peur que", exemple: { en: "He whispered lest she wake up.", fr: "Il chuchotait de peur qu'elle ne se réveille." } },
    { id: "en.come-what-may", en: "come what may", fr: "quoi qu'il arrive", exemple: { en: "I'll be there, come what may.", fr: "Je serai là, quoi qu'il arrive." } },
    { id: "en.should-you-need", en: "should you need", fr: "si vous avez besoin de", exemple: { en: "Should you need help, call me.", fr: "Si vous avez besoin d'aide, appelez-moi." } },
    { id: "en.so-be-it", en: "so be it", fr: "qu'il en soit ainsi / soit", exemple: { en: "If he refuses, so be it.", fr: "S'il refuse, soit." } },
  ],
  grammaire: `## Une forme toute simple
Le subjonctif présent est la **base verbale**, pour toutes les personnes : *he **go***, *she **be***. Pas de -s !

## Après quoi ?
| Déclencheur | Exemple |
|---|---|
| *suggest, insist, demand, recommend that* | *I suggest that he **see** a doctor.* |
| *it is essential / vital / important that* | *It is vital that she **be** there.* |

Négation : *I insist that he **not come**.*

Les Britanniques disent souvent *that he **should see** a doctor*.

## Les formules figées
*God save the King*, *long live…*, *if need be*, *far be it from me to…* (loin de moi l'idée de…)

## Des if sans if
| Soutenu | Courant |
|---|---|
| *Should you need help…* | *If you need help…* |
| *Were I to refuse…* | *If I refused…* |
| *Had she known…* | *If she had known…* |

## En littérature
L'adjectif peut suivre le nom, ou s'ouvrir en tête : *Silent and pale, she waited.*`,
  exercices: [
    { type: "trous", question: "I suggest that he ___ (see) a doctor.", indice: "voir, subjonctif", reponses: ["see"] },
    { type: "paires", paires: [["insist that", "insister pour que"], ["it is essential that", "il est essentiel que"], ["as it were", "pour ainsi dire"], ["be that as it may", "quoi qu'il en soit"], ["lest", "de peur que"]] },
    { type: "trous", question: "They insist that she ___ present.", indice: "être, subjonctif", reponses: ["be"] },
    { type: "ordre", question: "Ils insistent pour qu'il soit présent.", mots: ["They", "insist", "that", "he", "be", "present."], reponses: ["They insist that he be present."] },
    { type: "trous", question: "___ you need help, call me.", indice: "si, tournure soutenue", reponses: ["Should"] },
    { type: "dictee", audio: "It is essential that she know the truth.", traduction: "Il est essentiel qu'elle connaisse la vérité.", reponses: ["It is essential that she know the truth."] },
    { type: "traduction", sens: "fr-en", question: "Je serai là, quoi qu'il arrive.", reponses: ["I'll be there, come what may. / I'll be there no matter what. / I will be there, come what may. / I will be there no matter what."] },
    { type: "ecoute", audio: "He is, as it were, a genius.", traduction: "C'est, pour ainsi dire, un génie.", options: ["He is, as it were, a genius.", "Be that as it may, we must decide.", "He whispered lest she wake up."], reponse: "He is, as it were, a genius." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Were I to refuse… » =", options: ["If I refused…", "When I refused…", "Because I refuse…"], reponse: "If I refused…" },
    { type: "ordre", question: "S'il refuse, soit.", mots: ["If", "he", "refuses,", "so", "be", "it."], reponses: ["If he refuses, so be it."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Négation correcte :", options: ["I insist that he not come.", "I insist that he doesn't comes.", "I insist him not come that."], reponse: "I insist that he not come." },
    { type: "dictee", audio: "Should you need help, call me.", traduction: "Si vous avez besoin d'aide, appelez-moi.", reponses: ["Should you need help, call me."] },
  ],
});
