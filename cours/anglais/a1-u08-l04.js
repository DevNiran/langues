Cours.lecon("anglais", {
  id: "a1-u08-l04",
  titre: "How much is it? Les prix et les grands nombres",
  objectifs: ["Demander un prix", "Lire un prix en livres, dollars ou euros", "Dire cent, mille, un million"],
  vocabulaire: [
    { id: "en.how-much-is-it", en: "how much is it?", fr: "combien ça coûte ?", exemple: { en: "How much is it, please?", fr: "Combien ça coûte, s'il vous plaît ?" } },
    { id: "en.a-pound", en: "a pound", fr: "une livre (sterling)", note: "Le symbole se met avant : £5.", exemple: { en: "It's five pounds.", fr: "C'est cinq livres." } },
    { id: "en.a-dollar", en: "a dollar", fr: "un dollar", exemple: { en: "It's ten dollars for two tickets.", fr: "C'est dix dollars pour deux billets." } },
    { id: "en.cheap", en: "cheap", fr: "bon marché / pas cher", exemple: { en: "This restaurant is very cheap.", fr: "Ce restaurant n'est vraiment pas cher." } },
    { id: "en.expensive", en: "expensive", fr: "cher (prix)", exemple: { en: "These shoes are too expensive.", fr: "Ces chaussures sont trop chères." } },
    { id: "en.a-thousand", en: "a thousand", fr: "mille", exemple: { en: "A thousand people live here.", fr: "Mille personnes vivent ici." } },
    { id: "en.a-million", en: "a million", fr: "un million", exemple: { en: "A million people live in this city.", fr: "Un million de personnes vivent dans cette ville." } },
  ],
  grammaire: `## Demander un prix
| Un objet | Plusieurs objets |
|---|---|
| *How much **is** this bag?* | *How much **are** these shoes?* |
| ***It's** twenty pounds.* | ***They're** twenty pounds.* |

## Lire un prix
Le symbole s'écrit **avant**, mais se dit **après** :
- £5 → *five pounds*
- £3.50 → *three pounds fifty*, ou *three fifty*
- $20 → *twenty dollars*
- 99p → *ninety-nine p* (« pi »)

## Les grands nombres
| Nombre | En anglais |
|---|---|
| 100 | *a hundred* |
| 250 | *two hundred **and** fifty* |
| 1,000 | *a thousand* |
| 3,400 | *three thousand four hundred* |
| 1,000,000 | *a million* |

- *hundred, thousand, million* ne prennent **pas de -s** après un nombre : *two hundred, three million*.
- La **virgule** sépare les milliers : *1,000* = mille ! Le **point** sert pour les décimales : *3.50*.

## Cher : deux mots
- *expensive* — cher (prix)
- *dear* — cher (dans une lettre)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "£3.50", options: ["three pounds fifty", "three and fifty pounds", "thirty-five pounds"], reponse: "three pounds fifty" },
    { type: "paires", paires: [["how much is it?", "combien ça coûte ?"], ["a pound", "une livre (sterling)"], ["a dollar", "un dollar"], ["cheap", "bon marché / pas cher"], ["expensive", "cher (prix)"]] },
    { type: "trous", question: "How much ___ these shoes?", indice: "(être)", reponses: ["are"] },
    { type: "ordre", question: "Combien ça coûte, s'il vous plaît ?", mots: ["How", "much", "is", "it,", "please?"], reponses: ["How much is it, please?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "200", options: ["two hundred", "two hundreds", "twenty hundred"], reponse: "two hundred" },
    { type: "dictee", audio: "It's ten dollars for two tickets.", traduction: "C'est dix dollars pour deux billets.", reponses: ["It's ten dollars for two tickets. / It is ten dollars for two tickets."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 1,500 » en anglais", options: ["mille cinq cents", "un et demi", "quinze mille"], reponse: "mille cinq cents" },
    { type: "ecoute", audio: "This restaurant is very cheap.", traduction: "Ce restaurant n'est vraiment pas cher.", options: ["This restaurant is very cheap.", "These shoes are too expensive.", "A thousand people live here."], reponse: "This restaurant is very cheap." },
    { type: "traduction", sens: "fr-en", question: "Combien ça coûte ?", reponses: ["How much is it? / How much does it cost? / How much is this?"] },
    { type: "ordre", question: "Un million de personnes vivent dans cette ville.", mots: ["A", "million", "people", "live", "in", "this", "city."], reponses: ["A million people live in this city."] },
    { type: "trous", question: "This bag is too ___!", indice: "cher", reponses: ["expensive"] },
    { type: "dictee", audio: "A thousand people live here.", traduction: "Mille personnes vivent ici.", reponses: ["A thousand people live here."] },
  ],
});
