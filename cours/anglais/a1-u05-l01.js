Cours.lecon("anglais", {
  id: "a1-u05-l01",
  titre: "I work, you work : le présent simple",
  objectifs: ["Parler de ce qu'on fait d'habitude", "Conjuguer avec I, you, we, they", "Utiliser 8 verbes du quotidien"],
  vocabulaire: [
    { id: "en.work", en: "work", fr: "travailler", exemple: { en: "I work in Paris.", fr: "Je travaille à Paris." } },
    { id: "en.live-a1-u05-l01", en: "live", fr: "habiter / vivre", exemple: { en: "We live in a small town.", fr: "Nous habitons dans une petite ville." } },
    { id: "en.speak", en: "speak", fr: "parler (une langue)", exemple: { en: "They speak English at home.", fr: "Ils parlent anglais à la maison." } },
    { id: "en.study", en: "study", fr: "étudier", exemple: { en: "I study English every day.", fr: "J'étudie l'anglais tous les jours." } },
    { id: "en.play", en: "play", fr: "jouer", exemple: { en: "You play very well.", fr: "Tu joues très bien." } },
    { id: "en.eat", en: "eat", fr: "manger", exemple: { en: "We eat at seven o'clock.", fr: "Nous mangeons à sept heures." } },
    { id: "en.drink", en: "drink", fr: "boire", exemple: { en: "I drink tea in the morning.", fr: "Je bois du thé le matin." } },
    { id: "en.every-day", en: "every day", fr: "tous les jours", note: "En deux mots : « every day ».", exemple: { en: "They work every day.", fr: "Ils travaillent tous les jours." } },
  ],
  grammaire: `## Le présent simple
On l'utilise pour les **habitudes** et les **vérités générales**. Avec I, you, we, they, le verbe ne change pas :
| Pronom | Verbe |
|---|---|
| I / you | *work* |
| we / they | *work* |

## Pas de « to be » devant le verbe
- *I work.* — Je travaille. ✔
- « I am work » est **faux** : *am* ne s'ajoute pas.

## Où placer « tous les jours » ?
À la **fin** : *I study English every day.* On ne sépare pas le verbe et son complément.`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Je travaille tous les jours.", reponses: ["I work every day."] },
    { type: "paires", paires: [["work", "travailler"], ["live", "habiter / vivre"], ["speak", "parler (une langue)"], ["study", "étudier"], ["play", "jouer"]] },
    { type: "traduction", sens: "fr-en", question: "Ils habitent à Londres.", reponses: ["They live in London."] },
    { type: "ordre", question: "Je travaille à Paris.", mots: ["I", "work", "in", "Paris."], reponses: ["I work in Paris."] },
    { type: "traduction", sens: "fr-en", question: "Nous parlons anglais.", reponses: ["We speak English."] },
    { type: "dictee", audio: "We live in a small town.", traduction: "Nous habitons dans une petite ville.", reponses: ["We live in a small town."] },
    { type: "trous", question: "I ___ tea in the morning.", indice: "bois", reponses: ["drink"] },
    { type: "ecoute", audio: "They speak English at home.", traduction: "Ils parlent anglais à la maison.", options: ["They speak English at home.", "I study English every day.", "You play very well."], reponse: "They speak English at home." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je travaille à Paris. »", options: ["I work in Paris.", "I am work in Paris.", "I works in Paris."], reponse: "I work in Paris.", explication: "Pas de « am » devant un verbe au présent simple." },
    { type: "ordre", question: "Ils travaillent tous les jours.", mots: ["They", "work", "every", "day."], reponses: ["They work every day."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'étudie l'anglais tous les jours. »", options: ["I study English every day.", "I study every day English.", "I every day study English."], reponse: "I study English every day.", explication: "Le complément suit directement le verbe." },
    { type: "dictee", audio: "I drink tea in the morning.", traduction: "Je bois du thé le matin.", reponses: ["I drink tea in the morning."] },
    { type: "traduction", sens: "en-fr", question: "We eat at seven o'clock.", reponses: ["Nous mangeons à sept heures. / On mange à sept heures."] },
  ],
});
