Cours.lecon("anglais", {
  id: "c1-u06-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer les tournures prudentes", "Défendre une idée"],
  vocabulaire: [
    { id: "en.bilingualism", en: "bilingualism", fr: "bilinguisme", exemple: { en: "Bilingualism is more common than you think.", fr: "Le bilinguisme est plus courant qu'on ne le pense." } },
    { id: "en.hinder", en: "hinder", fr: "entraver", exemple: { en: "Noise can hinder concentration.", fr: "Le bruit peut entraver la concentration." } },
    { id: "en.researcher", en: "researcher", fr: "chercheur", exemple: { en: "Most researchers now disagree.", fr: "La plupart des chercheurs ne sont plus d'accord." } },
    { id: "en.overstate", en: "overstate", fr: "exagérer (l'importance de)", exemple: { en: "We should not overstate its effects.", fr: "Il ne faut pas en exagérer les effets." } },
    { id: "en.misconception", en: "misconception", fr: "idée fausse", exemple: { en: "This is a common misconception.", fr: "C'est une idée fausse courante." } },
    { id: "en.fluent", en: "fluent", fr: "qui parle couramment", exemple: { en: "She became fluent in her thirties.", fr: "Elle s'est mise à parler couramment à la trentaine." } },
  ],
  grammaire: `## Le texte
*For a long time, bilingualism was thought to hinder a child's development.* *Today, researchers tend to claim the opposite.*

*Anyone who speaks two languages has to choose between them constantly, often without even noticing.* *Such training may well improve concentration.*

*That said, we should not overstate the case.* *Bilingualism does not make people cleverer; it merely opens one more door.*

*It is a common misconception that only children can become truly fluent.* *In fact, it all comes down to how often the language is used.*

*Speaking another language is not so much a matter of translating words as of seeing the world through different eyes.*

## La traduction
Pendant longtemps, on a pensé que le bilinguisme entravait le développement de l'enfant. Aujourd'hui, les chercheurs ont tendance à affirmer le contraire. Quiconque parle deux langues doit constamment choisir entre elles, souvent sans même s'en apercevoir. Un tel entraînement pourrait bien améliorer la concentration. Cela dit, il ne faut pas exagérer : le bilinguisme ne rend pas plus intelligent, il ouvre simplement une porte de plus. C'est une idée fausse courante que seuls les enfants peuvent parler vraiment couramment. En fait, tout tient à la fréquence à laquelle on emploie la langue. Parler une autre langue, c'est moins traduire des mots que voir le monde avec d'autres yeux.

## À repérer
- *was thought **to** hinder* — on pensait que… : passif impersonnel
- ***tend to** claim, **may well** improve* — la prudence des articles
- *that said* — cela dit
- *merely* (écrit) = *only, just*
- *it all **comes down to*** — tout se ramène à
- ***not so much** A **as** B* — moins A que B`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "What did people use to believe?", options: ["that bilingualism was bad for children", "that bilingualism made you clever", "that adults learned faster"], reponse: "that bilingualism was bad for children" },
    { type: "paires", paires: [["bilingualism", "bilinguisme"], ["hinder", "entraver"], ["researcher", "chercheur"], ["overstate", "exagérer (l'importance de)"], ["misconception", "idée fausse"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Selon le texte, un adulte peut-il parler couramment ?", options: ["Oui, s'il emploie souvent la langue.", "Non, il faut commencer enfant.", "Oui, s'il est très intelligent."], reponse: "Oui, s'il emploie souvent la langue." },
    { type: "ordre", question: "Le bilinguisme est plus courant qu'on ne le pense.", mots: ["Bilingualism", "is", "more", "common", "than", "you", "think."], reponses: ["Bilingualism is more common than you think."] },
    { type: "trous", question: "It all comes ___ to practice.", indice: "se ramène à", reponses: ["down"] },
    { type: "dictee", audio: "Noise can hinder concentration.", traduction: "Le bruit peut entraver la concentration.", reponses: ["Noise can hinder concentration."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« not so much A as B »", options: ["moins A que B", "ni A ni B", "autant A que B"], reponse: "moins A que B" },
    { type: "ecoute", audio: "Most researchers now disagree.", traduction: "La plupart des chercheurs ne sont plus d'accord.", options: ["Most researchers now disagree.", "We should not overstate its effects.", "This is a common misconception."], reponse: "Most researchers now disagree." },
    { type: "traduction", sens: "fr-en", question: "C'est une idée fausse courante.", reponses: ["This is a common misconception. / It's a common misconception. / That's a common misconception. / It is a common misconception. / That is a common misconception."] },
    { type: "ordre", question: "Elle s'est mise à parler couramment à la trentaine.", mots: ["She", "became", "fluent", "in", "her", "thirties."], reponses: ["She became fluent in her thirties."] },
    { type: "dictee", audio: "This is a common misconception.", traduction: "C'est une idée fausse courante.", reponses: ["This is a common misconception."] },
  ],
});
