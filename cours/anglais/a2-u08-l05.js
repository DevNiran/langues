Cours.lecon("anglais", {
  id: "a2-u08-l05",
  titre: "But, although, however : l'opposition",
  objectifs: ["Opposer deux idées", "Ajouter une information", "Varier ses connecteurs"],
  vocabulaire: [
    { id: "en.although", en: "although", fr: "bien que", note: "Se prononce « olzo », avec th.", exemple: { en: "Although it was late, we went out.", fr: "Bien qu'il soit tard, nous sommes sortis." } },
    { id: "en.however", en: "however", fr: "cependant", exemple: { en: "It's small. However, it's comfortable.", fr: "C'est petit. Cependant, c'est confortable." } },
    { id: "en.also", en: "also", fr: "aussi / également", exemple: { en: "She also speaks German.", fr: "Elle parle aussi allemand." } },
    { id: "en.instead-of", en: "instead of", fr: "au lieu de", note: "+ verbe en -ing.", exemple: { en: "Let's walk instead of driving.", fr: "Marchons au lieu de prendre la voiture." } },
    { id: "en.for-example", en: "for example", fr: "par exemple", exemple: { en: "For example, you could read more.", fr: "Par exemple, tu pourrais lire plus." } },
    { id: "en.except", en: "except", fr: "sauf", exemple: { en: "Everyone came except Tom.", fr: "Tout le monde est venu sauf Tom." } },
    { id: "en.anyway", en: "anyway", fr: "de toute façon / quand même", exemple: { en: "It's raining, but I'm going anyway.", fr: "Il pleut, mais j'y vais quand même." } },
  ],
  grammaire: `## Opposer
| Mot | Exemple |
|---|---|
| but | *It's old **but** it works.* |
| although | ***Although** it's old, it works.* |
| however | *It's old. **However**, it works.* |

- *although* et *but* ne vont **jamais ensemble**
- *however* ouvre une nouvelle phrase, avec une virgule
- à l'oral, *though* se met à la fin : *It's old. It works, **though**.*

## Au lieu de : instead
- ***instead of** driving* — au lieu de conduire (+ -ing)
- *I don't drive, I walk **instead**.* — à la place

## Ajouter : also, too, as well
*She **also** sings.* = *She sings **too**.* = *She sings **as well**.*

Pour une négation : *She doesn't sing **either**.* — Elle ne chante pas non plus.`,
  exercices: [
    { type: "trous", question: "___ it was late, we went out.", indice: "bien que", reponses: ["Although / Though / Even though"] },
    { type: "paires", paires: [["although", "bien que"], ["however", "cependant"], ["also", "aussi / également"], ["instead of", "au lieu de"], ["for example", "par exemple"]] },
    { type: "traduction", sens: "fr-en", question: "Elle parle aussi allemand.", reponses: ["She also speaks German. / She speaks German too. / She speaks German as well."] },
    { type: "ordre", question: "Bien qu'il soit tard, nous sommes sortis.", mots: ["Although", "it", "was", "late,", "we", "went", "out."], reponses: ["Although it was late, we went out."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Bien qu'il soit riche, il est triste. »", options: ["Although he's rich, he's sad.", "Although he's rich, but he's sad.", "Because he's rich, he's sad."], reponse: "Although he's rich, he's sad." },
    { type: "dictee", audio: "It's small. However, it's comfortable.", traduction: "C'est petit. Cependant, c'est confortable.", reponses: ["It's small. However, it's comfortable. / It is small. However, it is comfortable."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« au lieu de travailler »", options: ["instead of working", "instead of work", "instead to work"], reponse: "instead of working" },
    { type: "ecoute", audio: "She also speaks German.", traduction: "Elle parle aussi allemand.", options: ["She also speaks German.", "Let's walk instead of driving.", "For example, you could read more."], reponse: "She also speaks German." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle ne chante pas non plus. »", options: ["She doesn't sing either.", "She doesn't sing too.", "She doesn't also sing."], reponse: "She doesn't sing either." },
    { type: "ordre", question: "Il pleut, mais j'y vais quand même.", mots: ["It's", "raining,", "but", "I'm", "going", "anyway."], reponses: ["It's raining, but I'm going anyway."] },
    { type: "dictee", audio: "Everyone came except Tom.", traduction: "Tout le monde est venu sauf Tom.", reponses: ["Everyone came except Tom."] },
  ],
});
