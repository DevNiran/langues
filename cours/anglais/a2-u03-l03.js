Cours.lecon("anglais", {
  id: "a2-u03-l03",
  titre: "As … as, not as … as",
  objectifs: ["Dire que deux choses se valent", "Nuancer une différence", "Dire « pareil » et « différent »"],
  vocabulaire: [
    { id: "en.as-tall-as", en: "as tall as", fr: "aussi grand que", exemple: { en: "He's as tall as his father.", fr: "Il est aussi grand que son père." } },
    { id: "en.not-as-good-as", en: "not as good as", fr: "pas aussi bon que", exemple: { en: "The film isn't as good as the book.", fr: "Le film n'est pas aussi bon que le livre." } },
    { id: "en.the-same-as", en: "the same as", fr: "le même que", exemple: { en: "My phone is the same as yours.", fr: "Mon téléphone est le même que le tien." } },
    { id: "en.different-from", en: "different from", fr: "différent de", exemple: { en: "This one is different from that one.", fr: "Celui-ci est différent de celui-là." } },
    { id: "en.twice-as-much", en: "twice as much", fr: "deux fois plus", exemple: { en: "It costs twice as much.", fr: "Ça coûte deux fois plus." } },
    { id: "en.as-soon-as-possible", en: "as soon as possible", fr: "dès que possible", exemple: { en: "Call me as soon as possible.", fr: "Appelle-moi dès que possible." } },
    { id: "en.like-a2-u03-l03", en: "like", fr: "comme", exemple: { en: "She sings like an angel.", fr: "Elle chante comme un ange." } },
    { id: "en.as-much-as", en: "as much as", fr: "autant que", exemple: { en: "I don't work as much as you.", fr: "Je ne travaille pas autant que toi." } },
  ],
  grammaire: `## As + adjectif + as
- *She's **as** tall **as** me.* — Elle est aussi grande que moi.
- *It's **not as** cold **as** yesterday.* — Il fait moins froid qu'hier.

*Not as… as* est plus naturel que *less… than* avec les adjectifs courts.

## Autant de
- *as **much** money as* (indénombrable)
- *as **many** friends as* (dénombrable)

## Pareil et différent
*the same **as*** mais *different **from***

## Like ou as ?
- *like* = comme, pareil à : *He eats like a child.*
- *as* = en tant que : *She works as a teacher.*`,
  exercices: [
    { type: "trous", question: "He's as tall ___ his father.", indice: "que", reponses: ["as"] },
    { type: "paires", paires: [["as tall as", "aussi grand que"], ["not as good as", "pas aussi bon que"], ["the same as", "le même que"], ["different from", "différent de"], ["twice as much", "deux fois plus"]] },
    { type: "trous", question: "My phone is the same ___ yours.", indice: "que", reponses: ["as"] },
    { type: "ordre", question: "Il est aussi grand que son père.", mots: ["He's", "as", "tall", "as", "his", "father."], reponses: ["He's as tall as his father."] },
    { type: "trous", question: "She works ___ a teacher.", indice: "en tant que", reponses: ["as"] },
    { type: "dictee", audio: "The film isn't as good as the book.", traduction: "Le film n'est pas aussi bon que le livre.", reponses: ["The film isn't as good as the book. / The film is not as good as the book."] },
    { type: "traduction", sens: "fr-en", question: "Il est aussi grand que moi.", reponses: ["He's as tall as me. / He's as tall as I am. / He is as tall as me. / He is as tall as I am."] },
    { type: "ecoute", audio: "My phone is the same as yours.", traduction: "Mon téléphone est le même que le tien.", options: ["My phone is the same as yours.", "This one is different from that one.", "It costs twice as much."], reponse: "My phone is the same as yours." },
    { type: "traduction", sens: "fr-en", question: "Appelle-moi dès que possible.", reponses: ["Call me as soon as possible."] },
    { type: "ordre", question: "Je ne travaille pas autant que toi.", mots: ["I", "don't", "work", "as", "much", "as", "you."], reponses: ["I don't work as much as you."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il fait moins froid qu'hier. »", options: ["It's not as cold as yesterday.", "It's not as cold than yesterday.", "It's as less cold as yesterday."], reponse: "It's not as cold as yesterday." },
    { type: "dictee", audio: "She sings like an angel.", traduction: "Elle chante comme un ange.", reponses: ["She sings like an angel."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« autant d'amis que »", options: ["as many friends as", "as much friends as", "so many friends than"], reponse: "as many friends as" },
  ],
});
