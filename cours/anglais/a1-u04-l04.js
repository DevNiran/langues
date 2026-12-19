Cours.lecon("anglais", {
  id: "a1-u04-l04",
  titre: "Décrire sa famille (have got)",
  objectifs: ["Dire ce qu'on a avec have got / has got", "Former la négation et la question", "Décrire sa famille en quelques phrases"],
  vocabulaire: [
    { id: "en.have-got", en: "have got", fr: "avoir (posséder)", note: "Très utilisé en anglais britannique. Forme courte : « I've got ».", exemple: { en: "I've got a brother.", fr: "J'ai un frère." } },
    { id: "en.has-got", en: "has got", fr: "a (il/elle a)", note: "Avec he, she, it. Forme courte : « he's got », « she's got ».", exemple: { en: "She's got two children.", fr: "Elle a deux enfants." } },
    { id: "en.haven-t-got", en: "haven't got", fr: "n'ai pas / n'avons pas / n'ont pas", exemple: { en: "I haven't got a car.", fr: "Je n'ai pas de voiture." } },
    { id: "en.hasn-t-got", en: "hasn't got", fr: "n'a pas", exemple: { en: "He hasn't got a sister.", fr: "Il n'a pas de sœur." } },
    { id: "en.any", en: "any", fr: "de / aucun (négation, question)", note: "Avec un pluriel dans une négation ou une question : « I haven't got any brothers ».", exemple: { en: "Have you got any children?", fr: "As-tu des enfants ?" } },
    { id: "en.only", en: "only", fr: "seulement / seul", exemple: { en: "I've only got one sister.", fr: "Je n'ai qu'une sœur." } },
    { id: "en.an-only-child", en: "an only child", fr: "enfant unique", exemple: { en: "I'm an only child.", fr: "Je suis enfant unique." } },
    { id: "en.twins", en: "twins", fr: "jumeaux / jumelles", exemple: { en: "My sisters are twins.", fr: "Mes sœurs sont jumelles." } },
    { id: "en.big-family", en: "a big family", fr: "une grande famille", exemple: { en: "We're a big family.", fr: "Nous sommes une grande famille." } },
    { id: "en.and", en: "and", fr: "et", exemple: { en: "A brother and a sister.", fr: "Un frère et une sœur." } },
    { id: "en.or", en: "or", fr: "ou", exemple: { en: "Brothers or sisters?", fr: "Des frères ou des sœurs ?" } },
    { id: "en.but", en: "but", fr: "mais", exemple: { en: "I've got a brother, but I haven't got a sister.", fr: "J'ai un frère, mais je n'ai pas de sœur." } },
  ],
  grammaire: `## Have got : avoir (posséder, la famille)
| Affirmation | Contractée |
|---|---|
| *I have got* | *I've got* |
| *you have got* | *you've got* |
| *he / she / it has got* | *he's / she's / it's got* |
| *we / they have got* | *we've / they've got* |

Attention : *he's got* = *he has got* (et non *he is*). Le mot **got** indique qu'il s'agit de *has*.

## Négation : haven't got / hasn't got
- *I **haven't got** a car.* — Je n'ai pas de voiture.
- *She **hasn't got** any brothers.* — Elle n'a pas de frères.

Avec un nom au pluriel, on ajoute **any** dans la négation et la question.

## Question : on inverse have
- ***Have** you **got** any children?* — As-tu des enfants ?
- ***Has** he **got** a sister?* — A-t-il une sœur ?

Réponses courtes : *Yes, I **have**.* / *No, I **haven't**.* — *Yes, he **has**.* / *No, he **hasn't**.*

## Rappel : pas de have pour l'âge
- *I've got a brother.* — J'ai un frère. ✔
- *I'm twenty.* — J'ai vingt ans. (avec **to be**, voir l'unité 3)

## Relier ses phrases : and / but
- *I've got a brother **and** a sister.*
- *I've got a brother, **but** I haven't got a sister.*`,
  exercices: [
    { type: "trous", question: "I ___ got a brother.", indice: "ai", reponses: ["have / 've"] },
    { type: "trous", question: "She ___ got two children.", indice: "a", reponses: ["has"] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« Il a une sœur. »", options: ["He's got a sister.", "He have got a sister.", "He's a sister."], reponse: "He's got a sister.", explication: "Avec he/she/it : has got (forme courte : he's got)." },
    { type: "traduction", sens: "fr-en", question: "J'ai deux frères.", reponses: ["I've got two brothers. / I have got two brothers. / I have two brothers."] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas de voiture.", reponses: ["I haven't got a car. / I have not got a car. / I don't have a car."] },
    { type: "ordre", question: "As-tu des enfants ?", mots: ["Have", "you", "got", "any", "children?"], reponses: ["Have you got any children?"] },
    { type: "qcm", consigne: "Has she got a car? Répondez « non ».", question: "Has she got a car?", options: ["No, she hasn't.", "No, she isn't.", "No, she haven't."], reponse: "No, she hasn't." },
    { type: "ecoute", audio: "I'm an only child.", traduction: "Je suis enfant unique.", options: ["I'm an only child.", "I've got one child.", "I'm a child."], reponse: "I'm an only child." },
    { type: "traduction", sens: "fr-en", question: "Il n'a pas de sœur.", reponses: ["He hasn't got a sister. / He has not got a sister. / He doesn't have a sister."] },
    { type: "trous", question: "I've got a brother, ___ I haven't got a sister.", indice: "mais", reponses: ["but"] },
    { type: "traduction", sens: "en-fr", question: "My sisters are twins.", reponses: ["Mes sœurs sont jumelles."] },
    { type: "dictee", audio: "We're a big family.", traduction: "Nous sommes une grande famille. / On est une grande famille.", reponses: ["We're a big family. / We are a big family."] },
    { type: "qcm", consigne: "Quelle phrase est correcte ?", question: "« Elle a vingt ans. »", options: ["She's twenty.", "She's got twenty years.", "She has twenty years."], reponse: "She's twenty.", explication: "L'âge se dit toujours avec to be." },
    { type: "dictee", audio: "Have you got any brothers or sisters?", traduction: "As-tu des frères et sœurs ?", reponses: ["Have you got any brothers or sisters?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai un frère et une sœur. Mon frère a quinze ans.", reponses: ["I've got a brother and a sister. My brother is fifteen. / I have got a brother and a sister. My brother is fifteen. / I have a brother and a sister. My brother is fifteen. / I've got a brother and a sister. My brother's fifteen."] },
  ],
});
