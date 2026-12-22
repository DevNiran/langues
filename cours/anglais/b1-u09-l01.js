Cours.lecon("anglais", {
  id: "b1-u09-l01",
  titre: "Accent, liaisons et intonation",
  objectifs: ["Accentuer la bonne syllabe", "Enchaîner les mots", "Faire monter ou descendre la voix"],
  vocabulaire: [
    { id: "en.stress", en: "stress", fr: "accent tonique", exemple: { en: "The stress is on the first syllable.", fr: "L'accent est sur la première syllabe." } },
    { id: "en.photograph", en: "photograph", fr: "photographie", note: "PHO-to-graph.", exemple: { en: "He took this photograph in 1980.", fr: "Il a pris cette photographie en 1980." } },
    { id: "en.photographer", en: "photographer", fr: "photographe", note: "pho-TO-gra-pher : l'accent se déplace.", exemple: { en: "She's a professional photographer.", fr: "Elle est photographe professionnelle." } },
    { id: "en.comfortable", en: "comfortable", fr: "confortable", note: "On entend « KUMF-te-bl ».", exemple: { en: "This sofa is very comfortable.", fr: "Ce canapé est très confortable." } },
    { id: "en.vegetable", en: "vegetable", fr: "légume", note: "Trois syllabes : « VEDJ-te-bl ».", exemple: { en: "Which vegetable do you prefer?", fr: "Quel légume préfères-tu ?" } },
    { id: "en.a-present", en: "a present", fr: "un cadeau", note: "Nom : PRE-sent.", exemple: { en: "I bought a present for him.", fr: "J'ai acheté un cadeau pour lui." } },
    { id: "en.to-present", en: "to present", fr: "présenter", note: "Verbe : pre-SENT.", exemple: { en: "She will present her project today.", fr: "Elle présentera son projet aujourd'hui." } },
    { id: "en.pick-it-up", en: "pick it up", fr: "ramasse-le", note: "On enchaîne : « pi-ki-tup ».", exemple: { en: "Pick it up and give it back.", fr: "Ramasse-le et rends-le." } },
  ],
  grammaire: `## Un accent par mot
Chaque mot long a **une** syllabe forte. Se tromper de syllabe gêne plus qu'un mauvais « th ».
- Nom ou adjectif de 2 syllabes : souvent la première — *TAble*, *HAPpy*
- Verbe de 2 syllabes : souvent la deuxième — *deCIDE*, *beGIN*
- Mots en -tion, -ic : juste avant — *informAtion*, *fanTAStic*

## Nom ou verbe : l'accent change tout
| Nom | Verbe |
|---|---|
| *a REcord* | *to reCORD* |
| *an INcrease* | *to inCREASE* |
| *a PREsent* | *to preSENT* |

## Enchaîner
La consonne finale glisse sur la voyelle suivante : *an apple* → « a-napple », *turn it off* → « tur-ni-toff ».

## L'intonation des questions
- question en *wh-* : la voix **descend** — *Where do you live?* ↘
- question oui / non : la voix **monte** — *Do you live here?* ↗`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Où est l'accent dans « photographer » ?", options: ["sur la 2e syllabe", "sur la 1re syllabe", "sur la dernière"], reponse: "sur la 2e syllabe" },
    { type: "paires", paires: [["stress", "accent tonique"], ["photograph", "photographie"], ["photographer", "photographe"], ["comfortable", "confortable"], ["vegetable", "légume"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« to record » (verbe) : l'accent est…", options: ["sur la 2e syllabe", "sur la 1re syllabe", "il n'y en a pas"], reponse: "sur la 2e syllabe" },
    { type: "ordre", question: "L'accent est sur la première syllabe.", mots: ["The", "stress", "is", "on", "the", "first", "syllable."], reponses: ["The stress is on the first syllable."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Where do you live? » : la voix…", options: ["descend", "monte", "reste plate"], reponse: "descend" },
    { type: "dictee", audio: "He took this photograph in 1980.", traduction: "Il a pris cette photographie en 1980.", reponses: ["He took this photograph in 1980."] },
    { type: "trous", question: "« a-napple » = an ___", indice: "une pomme", reponses: ["apple"] },
    { type: "ecoute", audio: "She's a professional photographer.", traduction: "Elle est photographe professionnelle.", options: ["She's a professional photographer.", "This sofa is very comfortable.", "Which vegetable do you prefer?"], reponse: "She's a professional photographer." },
    { type: "traduction", sens: "fr-en", question: "J'ai acheté un cadeau pour toi.", reponses: ["I bought a present for you. / I bought you a present. / I bought a gift for you. / I bought you a gift."] },
    { type: "ordre", question: "Ramasse-le et rends-le.", mots: ["Pick", "it", "up", "and", "give", "it", "back."], reponses: ["Pick it up and give it back."] },
    { type: "traduction", sens: "fr-en", question: "Ce canapé est très confortable.", reponses: ["This sofa is very comfortable. / This couch is very comfortable."] },
    { type: "dictee", audio: "She will present her project today.", traduction: "Elle présentera son projet aujourd'hui.", reponses: ["She will present her project today."] },
  ],
});
