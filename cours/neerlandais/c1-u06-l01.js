Cours.lecon("neerlandais", {
  id: "c1-u06-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer les tournures écrites", "Défendre une idée"],
  vocabulaire: [
    { id: "nl.tweetaligheid", en: "tweetaligheid", fr: "bilinguisme", exemple: { en: "Tweetaligheid is een groot voordeel.", fr: "Le bilinguisme est un grand avantage." } },
    { id: "nl.belemmeren", en: "belemmeren", fr: "entraver", exemple: { en: "Lawaai belemmert de concentratie.", fr: "Le bruit entrave la concentration." } },
    { id: "nl.de-onderzoeker", en: "de onderzoeker", fr: "le chercheur", exemple: { en: "Onderzoekers beweren het tegendeel.", fr: "Des chercheurs affirment le contraire." } },
    { id: "nl.overdrijven", en: "overdrijven", fr: "exagérer", exemple: { en: "Je moet niet zo overdrijven!", fr: "Il ne faut pas exagérer comme ça !" } },
    { id: "nl.het-misverstand", en: "het misverstand", fr: "le malentendu", exemple: { en: "Dat is een hardnekkig misverstand.", fr: "C'est un malentendu tenace." } },
    { id: "nl.afhangen-van", en: "afhangen van", fr: "dépendre de", exemple: { en: "Dat hangt van het weer af.", fr: "Ça dépend du temps." } },
  ],
  grammaire: `## Le texte
*Lange tijd dacht men dat tweetaligheid de ontwikkeling van het kind belemmerde.* *Tegenwoordig beweren onderzoekers eerder het tegendeel.*

*Wie twee talen spreekt, moet voortdurend tussen die talen kiezen, zonder het zelf te merken.* *Zo'n training zou goed zijn voor de concentratie.*

*Toch moeten we niet overdrijven.* *Tweetaligheid maakt niemand slimmer; ze opent slechts een extra deur.*

*Een hardnekkig misverstand is dat je alleen als kind een taal vloeiend kunt leren.* *In werkelijkheid hangt alles af van hoe vaak je de taal gebruikt.*

*Een andere taal spreken is niet alleen woorden vertalen, maar ook met andere ogen naar de wereld kijken.*

## La traduction
Longtemps, on a pensé que le bilinguisme entravait le développement de l'enfant. De nos jours, les chercheurs affirment plutôt le contraire. Celui qui parle deux langues doit constamment choisir entre elles, sans s'en apercevoir. Un tel entraînement serait bon pour la concentration. Pourtant, il ne faut pas exagérer : le bilinguisme ne rend personne plus intelligent, il ouvre seulement une porte de plus. Un malentendu tenace veut qu'on ne puisse apprendre une langue couramment que dans l'enfance. En réalité, tout dépend de la fréquence à laquelle on l'emploie. Parler une autre langue, ce n'est pas seulement traduire des mots, c'est aussi regarder le monde avec d'autres yeux.

## À repérer
- *men* — on (écrit) ; à l'oral *je* ou *ze*
- ***Wie** …, moet …* — celui qui…
- ***zou** goed zijn* — serait bon, dit-on
- *slechts* (écrit) = *maar, alleen maar* (oral) : seulement
- *niet alleen…, **maar ook**…*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Wat dacht men vroeger?", options: ["Tweetaligheid is slecht voor kinderen.", "Tweetaligheid maakt slim.", "Volwassenen leren sneller."], reponse: "Tweetaligheid is slecht voor kinderen." },
    { type: "paires", paires: [["tweetaligheid", "bilinguisme"], ["belemmeren", "entraver"], ["de onderzoeker", "le chercheur"], ["overdrijven", "exagérer"], ["het misverstand", "le malentendu"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Selon le texte, un adulte peut-il parler couramment ?", options: ["Oui, s'il emploie souvent la langue.", "Non, il faut commencer enfant.", "Oui, s'il est très intelligent."], reponse: "Oui, s'il emploie souvent la langue." },
    { type: "ordre", question: "Le bilinguisme est un grand avantage.", mots: ["Tweetaligheid", "is", "een", "groot", "voordeel."], reponses: ["Tweetaligheid is een groot voordeel."] },
    { type: "trous", question: "Alles hangt af ___ het weer.", indice: "de", reponses: ["van"] },
    { type: "dictee", audio: "Lawaai belemmert de concentratie.", traduction: "Le bruit entrave la concentration.", reponses: ["Lawaai belemmert de concentratie."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Version orale de « slechts » :", options: ["alleen maar", "niet alleen", "toch"], reponse: "alleen maar" },
    { type: "ecoute", audio: "Onderzoekers beweren het tegendeel.", traduction: "Des chercheurs affirment le contraire.", options: ["Onderzoekers beweren het tegendeel.", "Je moet niet zo overdrijven!", "Dat is een hardnekkig misverstand."], reponse: "Onderzoekers beweren het tegendeel." },
    { type: "traduction", sens: "fr-en", question: "Il ne faut pas exagérer.", reponses: ["Je moet niet overdrijven. / We moeten niet overdrijven. / Men moet niet overdrijven."] },
    { type: "ordre", question: "Ça dépend du temps.", mots: ["Dat", "hangt", "van", "het", "weer", "af."], reponses: ["Dat hangt van het weer af."] },
    { type: "dictee", audio: "Dat is een hardnekkig misverstand.", traduction: "C'est un malentendu tenace.", reponses: ["Dat is een hardnekkig misverstand."] },
  ],
});
