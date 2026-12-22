Cours.lecon("anglais", {
  id: "a1-u06-l03",
  titre: "Always, usually, never : la fréquence",
  objectifs: ["Dire à quelle fréquence on fait quelque chose", "Bien placer l'adverbe", "Répondre à « how often »"],
  vocabulaire: [
    { id: "en.always", en: "always", fr: "toujours", exemple: { en: "I always drink coffee.", fr: "Je bois toujours du café." } },
    { id: "en.usually", en: "usually", fr: "d'habitude", exemple: { en: "We usually eat at home.", fr: "D'habitude, nous mangeons à la maison." } },
    { id: "en.often", en: "often", fr: "souvent", exemple: { en: "She often works late.", fr: "Elle travaille souvent tard." } },
    { id: "en.sometimes", en: "sometimes", fr: "parfois", exemple: { en: "They sometimes go to the cinema.", fr: "Ils vont parfois au cinéma." } },
    { id: "en.rarely", en: "rarely", fr: "rarement", exemple: { en: "He rarely eats meat.", fr: "Il mange rarement de la viande." } },
    { id: "en.never", en: "never", fr: "ne… jamais", note: "Déjà négatif : pas de don't.", exemple: { en: "I never watch television.", fr: "Je ne regarde jamais la télévision." } },
    { id: "en.how-often", en: "how often", fr: "à quelle fréquence", exemple: { en: "How often do you play tennis?", fr: "À quelle fréquence joues-tu au tennis ?" } },
    { id: "en.twice-a-week", en: "twice a week", fr: "deux fois par semaine", note: "Once = une fois, twice = deux fois.", exemple: { en: "I swim twice a week.", fr: "Je nage deux fois par semaine." } },
  ],
  grammaire: `## Avant le verbe
**Sujet + adverbe + verbe** : *I always drink coffee.*
Le français dit « je bois **toujours** » ; l'anglais dit « je **toujours** bois ».

## Après to be
*She is always late.* — Elle est toujours en retard.

## Du plus au moins fréquent
| Mot | Environ |
|---|---|
| *always* | 100 % |
| *usually* | 80 % |
| *often* | 60 % |
| *sometimes* | 40 % |
| *rarely* | 10 % |
| *never* | 0 % |

## How often?
On répond avec un adverbe ou avec *once a day*, *twice a week*, *three times a month*. Ces expressions vont à la **fin** de la phrase.`,
  exercices: [
    { type: "trous", question: "I ___ watch television. (0 %)", indice: "jamais", reponses: ["never"] },
    { type: "paires", paires: [["always", "toujours"], ["usually", "d'habitude"], ["often", "souvent"], ["sometimes", "parfois"], ["rarely", "rarement"]] },
    { type: "trous", question: "She is ___ late. (100 %)", indice: "toujours", reponses: ["always"] },
    { type: "ordre", question: "Je bois toujours du café.", mots: ["I", "always", "drink", "coffee."], reponses: ["I always drink coffee."] },
    { type: "traduction", sens: "fr-en", question: "Je bois toujours du café.", reponses: ["I always drink coffee."] },
    { type: "dictee", audio: "We usually eat at home.", traduction: "D'habitude, nous mangeons à la maison.", reponses: ["We usually eat at home."] },
    { type: "traduction", sens: "fr-en", question: "Il est souvent en retard.", reponses: ["He is often late. / He's often late."] },
    { type: "ecoute", audio: "She often works late.", traduction: "Elle travaille souvent tard.", options: ["She often works late.", "They sometimes go to the cinema.", "He rarely eats meat."], reponse: "She often works late." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je mange souvent ici. »", options: ["I often eat here.", "I eat often here.", "Often I am eat here."], reponse: "I often eat here." },
    { type: "ordre", question: "Je nage deux fois par semaine.", mots: ["I", "swim", "twice", "a", "week."], reponses: ["I swim twice a week."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne travaille jamais le dimanche. »", options: ["I never work on Sunday.", "I don't never work on Sunday.", "I work never on Sunday."], reponse: "I never work on Sunday.", explication: "Never est déjà négatif." },
    { type: "dictee", audio: "How often do you play tennis?", traduction: "À quelle fréquence joues-tu au tennis ?", reponses: ["How often do you play tennis?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "twice a week", options: ["deux fois par semaine", "une fois par semaine", "toutes les deux semaines"], reponse: "deux fois par semaine" },
  ],
});
