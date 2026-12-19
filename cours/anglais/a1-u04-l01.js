Cours.lecon("anglais", {
  id: "a1-u04-l01",
  titre: "Les membres de la famille",
  objectifs: ["Nommer les membres de la famille", "Présenter quelqu'un avec « this is »", "Connaître des pluriels irréguliers : children, men, women"],
  vocabulaire: [
    { id: "en.family", en: "family", fr: "famille", exemple: { en: "This is my family.", fr: "Voici ma famille." } },
    { id: "en.mother", en: "mother", fr: "mère", note: "Familier : « mum » (Royaume-Uni), « mom » (États-Unis).", exemple: { en: "This is my mother.", fr: "Voici ma mère." } },
    { id: "en.father", en: "father", fr: "père", note: "Familier : « dad ».", exemple: { en: "My father is fifty.", fr: "Mon père a cinquante ans." } },
    { id: "en.parents", en: "parents", fr: "parents (père et mère)", note: "Faux ami : « parents » = seulement le père et la mère. Pour « la famille élargie », on dit « relatives ».", exemple: { en: "My parents are from Italy.", fr: "Mes parents viennent d'Italie." } },
    { id: "en.brother", en: "brother", fr: "frère", exemple: { en: "He's my brother.", fr: "C'est mon frère." } },
    { id: "en.sister", en: "sister", fr: "sœur", exemple: { en: "She's my sister.", fr: "C'est ma sœur." } },
    { id: "en.son", en: "son", fr: "fils", note: "Se prononce comme « sun » (soleil) : « sann ».", exemple: { en: "My son is ten.", fr: "Mon fils a dix ans." } },
    { id: "en.daughter", en: "daughter", fr: "fille (de quelqu'un)", note: "Le « gh » est muet : « do-teur ». Pour une fille en général, on dit « girl ».", exemple: { en: "My daughter is a student.", fr: "Ma fille est étudiante." } },
    { id: "en.child", en: "child", fr: "enfant", note: "Pluriel irrégulier : « children ».", exemple: { en: "He's a child.", fr: "C'est un enfant." } },
    { id: "en.children", en: "children", fr: "enfants", exemple: { en: "They're my children.", fr: "Ce sont mes enfants." } },
    { id: "en.husband", en: "husband", fr: "mari", exemple: { en: "This is my husband, Tom.", fr: "Voici mon mari, Tom." } },
    { id: "en.wife", en: "wife", fr: "femme (épouse)", note: "« woman » = une femme en général ; « wife » = l'épouse.", exemple: { en: "This is my wife, Anna.", fr: "Voici ma femme, Anna." } },
    { id: "en.grandmother", en: "grandmother", fr: "grand-mère", note: "Familier : « grandma ».", exemple: { en: "My grandmother is eighty.", fr: "Ma grand-mère a quatre-vingts ans." } },
    { id: "en.grandfather", en: "grandfather", fr: "grand-père", note: "Familier : « grandpa ».", exemple: { en: "My grandfather is from Spain.", fr: "Mon grand-père vient d'Espagne." } },
    { id: "en.this-is", en: "this is", fr: "voici / c'est", note: "Pour présenter quelqu'un : « This is my sister. »", exemple: { en: "This is my brother, Paul.", fr: "Voici mon frère, Paul." } },
  ],
  grammaire: `## Présenter quelqu'un : This is…
- ***This is** my mother.* — Voici ma mère. / C'est ma mère.
- Réponse polie : *Nice to meet you.*

## Masculin / féminin
| Homme | Femme |
|---|---|
| *father* (père) | *mother* (mère) |
| *brother* (frère) | *sister* (sœur) |
| *son* (fils) | *daughter* (fille) |
| *husband* (mari) | *wife* (femme) |
| *grandfather* | *grandmother* |

## Deux pièges de traduction
- **fille** : *daughter* (la fille de quelqu'un) ou *girl* (une fille en général).
- **femme** : *wife* (l'épouse) ou *woman* (une femme en général).
- **parents** : seulement « le père et la mère ».

## Pluriels irréguliers
La plupart des noms prennent **-s** au pluriel : *brother* → *brothers*. Quelques exceptions courantes :
| Singulier | Pluriel |
|---|---|
| *child* | *children* |
| *man* | *men* |
| *woman* | *women* |`,
  exercices: [
    { type: "paires", paires: [["mother", "mère"], ["father", "père"], ["brother", "frère"], ["sister", "sœur"], ["son", "fils"]] },
    { type: "qcm", question: "daughter", audio: "daughter", options: ["fille (de quelqu'un)", "sœur", "petite-fille"], reponse: "fille (de quelqu'un)" },
    { type: "qcm", consigne: "Comment dit-on « ma femme » (mon épouse) ?", question: "ma femme", options: ["my wife", "my woman", "my girl"], reponse: "my wife", explication: "« wife » = l'épouse ; « woman » = une femme en général." },
    { type: "traduction", sens: "fr-en", question: "Voici ma mère.", reponses: ["This is my mother. / This is my mum. / This is my mom."] },
    { type: "trous", question: "One child, two ___.", indice: "enfants", reponses: ["children"] },
    { type: "trous", question: "One woman, three ___.", indice: "femmes", reponses: ["women"] },
    { type: "ecoute", audio: "This is my husband.", traduction: "Voici mon mari.", options: ["This is my husband.", "This is my brother.", "This is my father."], reponse: "This is my husband." },
    { type: "traduction", sens: "fr-en", question: "C'est mon frère, Paul.", reponses: ["This is my brother, Paul. / He's my brother, Paul. / He is my brother, Paul."] },
    { type: "traduction", sens: "en-fr", question: "My parents are from Italy.", reponses: ["Mes parents viennent d'Italie. / Mes parents sont italiens. / Mes parents sont d'Italie."] },
    { type: "ordre", question: "Ma fille est étudiante.", mots: ["My", "daughter", "is", "a", "student."], reponses: ["My daughter is a student."] },
    { type: "dictee", audio: "They're my children.", traduction: "Ce sont mes enfants.", reponses: ["They're my children. / They are my children."] },
    { type: "traduction", sens: "fr-en", question: "Mon grand-père a quatre-vingt-dix ans.", reponses: ["My grandfather is ninety. / My grandfather is ninety years old. / My grandpa is ninety. / My grandpa is ninety years old."] },
    { type: "dictee", audio: "This is my family.", traduction: "Voici ma famille. / C'est ma famille.", reponses: ["This is my family."] },
    { type: "traduction", sens: "fr-en", question: "Mon fils a dix ans.", reponses: ["My son is ten. / My son is ten years old."] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« Ce sont deux hommes. »", options: ["They're two men.", "They're two mans.", "They're two man."], reponse: "They're two men." },
  ],
});
