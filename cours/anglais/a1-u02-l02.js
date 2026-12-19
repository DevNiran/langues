Cours.lecon("anglais", {
  id: "a1-u02-l02",
  titre: "He, she, it, we, they",
  objectifs: ["Connaître tous les pronoms sujets", "Conjuguer « to be » à toutes les personnes", "Choisir entre he, she et it"],
  vocabulaire: [
    { id: "en.he-is", en: "he is", fr: "il est", note: "Pour un homme ou un garçon. Forme courte : « he's ».", exemple: { en: "He's a teacher.", fr: "Il est professeur." } },
    { id: "en.she-is", en: "she is", fr: "elle est", note: "Pour une femme ou une fille. Forme courte : « she's ».", exemple: { en: "She's my friend.", fr: "Elle est mon amie." } },
    { id: "en.it-is", en: "it is", fr: "il est / elle est / c'est (chose, animal)", note: "Pour une chose, une idée ou un animal. Forme courte : « it's ».", exemple: { en: "It's a good idea.", fr: "C'est une bonne idée." } },
    { id: "en.we-are", en: "we are", fr: "nous sommes / on est", note: "Forme courte : « we're ».", exemple: { en: "We're students.", fr: "Nous sommes étudiants." } },
    { id: "en.they-are", en: "they are", fr: "ils sont / elles sont", note: "Un seul mot pour « ils » et « elles ». Forme courte : « they're ».", exemple: { en: "They're from London.", fr: "Ils viennent de Londres." } },
    { id: "en.a-man", en: "a man", fr: "un homme", exemple: { en: "He's a nice man.", fr: "C'est un homme gentil." } },
    { id: "en.a-woman", en: "a woman", fr: "une femme", note: "Pluriel irrégulier : « women » (prononcé « wi-mine »).", exemple: { en: "She's a teacher.", fr: "Elle est professeure." } },
    { id: "en.a-cat", en: "a cat", fr: "un chat", exemple: { en: "It's a cat.", fr: "C'est un chat." } },
    { id: "en.a-dog", en: "a dog", fr: "un chien", exemple: { en: "It's a big dog.", fr: "C'est un gros chien." } },
    { id: "en.nice", en: "nice", fr: "gentil / sympa / agréable", exemple: { en: "They're very nice.", fr: "Ils sont très sympas." } },
    { id: "en.big", en: "big", fr: "grand / gros", exemple: { en: "It's big.", fr: "C'est grand." } },
    { id: "en.small", en: "small", fr: "petit", exemple: { en: "The cat is small.", fr: "Le chat est petit." } },
    { id: "en.students", en: "students", fr: "des étudiants / des étudiantes", note: "Au pluriel, pas d'article : « We're students » (et non « a students »).", exemple: { en: "They're students.", fr: "Ils sont étudiants." } },
  ],
  grammaire: `## To be à toutes les personnes
| Pronom | Forme complète | Contractée | Français |
|---|---|---|---|
| I | *I am* | *I'm* | je suis |
| you | *you are* | *you're* | tu es / vous êtes |
| he | *he is* | *he's* | il est |
| she | *she is* | *she's* | elle est |
| it | *it is* | *it's* | il/elle est, c'est |
| we | *we are* | *we're* | nous sommes |
| they | *they are* | *they're* | ils/elles sont |

À retenir : **am** seulement avec *I* ; **is** avec *he, she, it* ; **are** avec *you, we, they*.

## He, she ou it ?
- **he** : un homme, un garçon.
- **she** : une femme, une fille.
- **it** : une chose, une idée, un animal. *The cat is small. **It**'s small.*

En français, une table est « elle » ; en anglais, c'est toujours **it**.

## They : ils ET elles
Pas de différence entre masculin et féminin au pluriel : **they**.

## Article et pluriel
- Singulier : *He's **a** student.*
- Pluriel : *They're students.* (sans article)`,
  exercices: [
    { type: "paires", paires: [["he is", "il est"], ["she is", "elle est"], ["we are", "nous sommes"], ["they are", "ils sont"], ["it is", "c'est"]] },
    { type: "trous", question: "She ___ my friend.", indice: "est", reponses: ["is"] },
    { type: "trous", question: "We ___ students.", indice: "sommes", reponses: ["are"] },
    { type: "trous", question: "I ___ tired.", indice: "suis", reponses: ["am"] },
    { type: "qcm", consigne: "Quel pronom remplace « the dog » ?", question: "The dog is big. → ___ is big.", options: ["It", "He", "They"], reponse: "It", explication: "Pour un animal ou une chose, on utilise « it »." },
    { type: "qcm", consigne: "Quel pronom remplace « Anna and Tom » ?", question: "Anna and Tom are nice. → ___ are nice.", options: ["They", "We", "He"], reponse: "They" },
    { type: "traduction", sens: "fr-en", question: "Il est professeur.", reponses: ["He's a teacher. / He is a teacher."] },
    { type: "traduction", sens: "fr-en", question: "Elles viennent de Londres.", reponses: ["They're from London. / They are from London."], explication: "« ils » et « elles » se disent tous les deux « they »." },
    { type: "ecoute", audio: "She's a teacher.", traduction: "Elle est professeure.", options: ["She's a teacher.", "He's a teacher.", "They're teachers."], reponse: "She's a teacher." },
    { type: "ordre", question: "C'est un petit chat.", mots: ["It's", "a", "small", "cat."], reponses: ["It's a small cat."], explication: "En anglais, l'adjectif se place AVANT le nom : « a small cat »." },
    { type: "traduction", sens: "en-fr", question: "They're very nice.", reponses: ["Ils sont très gentils. / Elles sont très gentilles. / Ils sont très sympas. / Elles sont très sympas. / Ils sont très sympathiques."] },
    { type: "dictee", audio: "We're students.", traduction: "Nous sommes étudiants. / On est étudiants.", reponses: ["We're students. / We are students."] },
    { type: "traduction", sens: "fr-en", question: "C'est un gros chien.", reponses: ["It's a big dog. / It is a big dog."] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« Ils sont étudiants. »", options: ["They're students.", "They're a students.", "They is students."], reponse: "They're students." },
    { type: "dictee", audio: "He's a nice man.", traduction: "C'est un homme gentil. / C'est un homme sympa.", reponses: ["He's a nice man. / He is a nice man."] },
    { type: "traduction", sens: "fr-en", question: "Nous sommes fatigués.", reponses: ["We're tired. / We are tired."] },
  ],
});
