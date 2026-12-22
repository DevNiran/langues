Cours.lecon("anglais", {
  id: "a2-u08-l01",
  titre: "Because, so, but, although",
  objectifs: ["Expliquer une cause et une conséquence", "Opposer deux idées", "Varier ses connecteurs"],
  vocabulaire: [
    { id: "en.because-of", en: "because of", fr: "à cause de", note: "+ nom ; because + phrase.", exemple: { en: "We stayed home because of the rain.", fr: "Nous sommes restés à cause de la pluie." } },
    { id: "en.so", en: "so", fr: "donc / alors", exemple: { en: "I was tired, so I left.", fr: "J'étais fatigué, alors je suis parti." } },
    { id: "en.although", en: "although", fr: "bien que", note: "Se prononce « olzo », avec th.", exemple: { en: "Although it was late, we went out.", fr: "Bien qu'il soit tard, nous sommes sortis." } },
    { id: "en.however", en: "however", fr: "cependant", exemple: { en: "It's small. However, it's comfortable.", fr: "C'est petit. Cependant, c'est confortable." } },
    { id: "en.also", en: "also", fr: "aussi / également", exemple: { en: "She also speaks German.", fr: "Elle parle aussi allemand." } },
    { id: "en.so-that", en: "so that", fr: "pour que", exemple: { en: "Speak louder so that everyone can hear.", fr: "Parle plus fort pour que tout le monde entende." } },
    { id: "en.instead-of", en: "instead of", fr: "au lieu de", note: "+ verbe en -ing.", exemple: { en: "Let's walk instead of driving.", fr: "Marchons au lieu de prendre la voiture." } },
    { id: "en.for-example", en: "for example", fr: "par exemple", exemple: { en: "For example, you could read more.", fr: "Par exemple, tu pourrais lire plus." } },
  ],
  grammaire: `## Cause et conséquence
- **because** + phrase : *because it was raining*
- **because of** + nom : *because of the rain*
- **so** = donc : *It was raining, **so** we stayed.*

## Opposition
| Mot | Exemple |
|---|---|
| but | *It's old but it works.* |
| although | *Although it's old, it works.* |
| however | *It's old. However, it works.* |

*Although* et *but* ne vont **jamais ensemble**.

## But : to
*I called **to** ask you something.* — J'ai appelé **pour** te demander quelque chose. Jamais « for to ask ».

## Also, too, as well
*She **also** sings.* = *She sings **too**.* = *She sings **as well**.*`,
  exercices: [
    { type: "trous", question: "We stayed home because ___ the rain.", indice: "préposition", reponses: ["of"] },
    { type: "paires", paires: [["because of", "à cause de"], ["so", "donc / alors"], ["although", "bien que"], ["however", "cependant"], ["also", "aussi / également"]] },
    { type: "trous", question: "___ it was late, we went out.", indice: "bien que", reponses: ["Although / Though / Even though"] },
    { type: "ordre", question: "Nous sommes restés à cause de la pluie.", mots: ["We", "stayed", "home", "because", "of", "the", "rain."], reponses: ["We stayed home because of the rain."] },
    { type: "trous", question: "I was tired, ___ I left.", indice: "donc", reponses: ["so"] },
    { type: "dictee", audio: "I was tired, so I left.", traduction: "J'étais fatigué, alors je suis parti.", reponses: ["I was tired, so I left."] },
    { type: "traduction", sens: "fr-en", question: "J'ai appelé pour te demander quelque chose.", reponses: ["I called to ask you something. / I called you to ask you something. / I phoned to ask you something."] },
    { type: "ecoute", audio: "Although it was late, we went out.", traduction: "Bien qu'il soit tard, nous sommes sortis.", options: ["Although it was late, we went out.", "It's small. However, it's comfortable.", "She also speaks German."], reponse: "Although it was late, we went out." },
    { type: "traduction", sens: "fr-en", question: "Elle parle aussi allemand.", reponses: ["She also speaks German. / She speaks German too. / She speaks German as well."] },
    { type: "ordre", question: "Par exemple, tu pourrais lire plus.", mots: ["For", "example,", "you", "could", "read", "more."], reponses: ["For example, you could read more."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Bien qu'il soit riche, il est triste. »", options: ["Although he's rich, he's sad.", "Although he's rich, but he's sad.", "Because he's rich, he's sad."], reponse: "Although he's rich, he's sad." },
    { type: "dictee", audio: "Let's walk instead of driving.", traduction: "Marchons au lieu de prendre la voiture.", reponses: ["Let's walk instead of driving."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« au lieu de travailler »", options: ["instead of working", "instead of work", "instead to work"], reponse: "instead of working" },
  ],
});
