Cours.lecon("italien", {
  id: "c2-u03-l01",
  titre: "Les dialectes",
  objectifs: ["Distinguer langue et dialecte", "Reconnaître trois grands dialectes", "Comprendre quelques phrases"],
  vocabulaire: [
    { id: "it.il-dialetto", en: "il dialetto", fr: "le dialecte", exemple: { en: "Mia nonna parla solo dialetto.", fr: "Ma grand-mère ne parle que dialecte." } },
    { id: "it.jamme", en: "jamme", fr: "allons-y (napolitain)", exemple: { en: "Jamme ja, è tardi!", fr: "Allons-y, il est tard !" } },
    { id: "it.picciotto", en: "picciotto", fr: "jeune homme (sicilien)", exemple: { en: "È un bravo picciotto.", fr: "C'est un brave garçon." } },
    { id: "it.cio", en: "ciò", fr: "eh / dis donc (vénitien)", exemple: { en: "Ciò, come stai?", fr: "Eh, comment vas-tu ?" } },
    { id: "it.capire", en: "capire", fr: "comprendre", exemple: { en: "Non capisco il siciliano.", fr: "Je ne comprends pas le sicilien." } },
    { id: "it.la-canzone", en: "la canzone", fr: "la chanson", exemple: { en: "È una canzone napoletana.", fr: "C'est une chanson napolitaine." } },
  ],
  grammaire: `## Des langues sœurs
Napolitain, sicilien, vénitien viennent du **latin**, pas de l'italien : ce sont de vraies langues, souvent incomprises des autres Italiens.

## Trois portraits
| Italien | Napolitain | Sicilien | Vénitien |
|---|---|---|---|
| *andiamo* | *jamme* | *jamu* | *'ndemo* |
| *il ragazzo* | *'o guaglione* | *u picciottu* | *el toso* |
| *che cosa* | *che cosa, che* | *chi* | *cossa* |
| *bello* | *bello* | *beddu* | *beo* |

## Indices rapides
- **Naples** : articles *'o, 'a, 'e* — *'O sole mio* (Mon soleil)
- **Sicile** : *-u* final, *dd* pour *ll* — *beddu*
- **Venise** : le *l* s'efface — *ciao* vient du vénitien *s-ciavo* (« votre esclave ») !`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 'O sole mio » est", options: ["napolitain", "vénitien", "sicilien"], reponse: "napolitain" },
    { type: "paires", paires: [["il dialetto", "le dialecte"], ["jamme", "allons-y (napolitain)"], ["picciotto", "jeune homme (sicilien)"], ["ciò", "eh / dis donc (vénitien)"], ["capire", "comprendre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« beddu » vient de", options: ["la Sicile", "la Vénétie", "Milan"], reponse: "la Sicile" },
    { type: "ordre", question: "Ma grand-mère ne parle que dialecte.", mots: ["Mia", "nonna", "parla", "solo", "dialetto."], reponses: ["Mia nonna parla solo dialetto."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ciao » vient", options: ["du vénitien", "du napolitain", "du latin d'église seul"], reponse: "du vénitien" },
    { type: "dictee", audio: "Jamme ja, è tardi!", traduction: "Allons-y, il est tard !", reponses: ["Jamme ja, è tardi!"] },
    { type: "trous", question: "« jamme » en italien : ___", indice: "allons-y", reponses: ["andiamo"] },
    { type: "ecoute", audio: "È un bravo picciotto.", traduction: "C'est un brave garçon.", options: ["È un bravo picciotto.", "Ciò, come stai?", "Non capisco il siciliano."], reponse: "È un bravo picciotto." },
    { type: "traduction", sens: "fr-en", question: "Ma grand-mère parle dialecte.", reponses: ["Mia nonna parla dialetto. / Mia nonna parla in dialetto."] },
    { type: "ordre", question: "C'est une chanson napolitaine.", mots: ["È", "una", "canzone", "napoletana."], reponses: ["È una canzone napoletana."] },
    { type: "dictee", audio: "Non capisco il siciliano.", traduction: "Je ne comprends pas le sicilien.", reponses: ["Non capisco il siciliano."] },
  ],
});
