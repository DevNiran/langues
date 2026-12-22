Cours.lecon("italien", {
  id: "a1-u04-l02",
  titre: "Mio, tuo, suo : avec ou sans article",
  objectifs: ["Employer les possessifs", "Savoir quand retirer l'article", "Dire à qui c'est"],
  vocabulaire: [
    { id: "it.mio", en: "mio", fr: "mon", exemple: { en: "Mio fratello vive a Londra.", fr: "Mon frère vit à Londres." } },
    { id: "it.la-mia", en: "la mia", fr: "ma", exemple: { en: "La mia macchina è rossa.", fr: "Ma voiture est rouge." } },
    { id: "it.tuo", en: "tuo", fr: "ton", exemple: { en: "Dov'è il tuo telefono?", fr: "Où est ton téléphone ?" } },
    { id: "it.suo", en: "suo", fr: "son / sa / votre", exemple: { en: "Il suo cane è molto vecchio.", fr: "Son chien est très vieux." } },
    { id: "it.nostro", en: "nostro", fr: "notre", exemple: { en: "La nostra casa è in centro.", fr: "Notre maison est au centre." } },
    { id: "it.loro-a1-u04-l02", en: "loro", fr: "leur", note: "Toujours avec l'article.", exemple: { en: "Il loro figlio si chiama Pietro.", fr: "Leur fils s'appelle Pietro." } },
  ],
  grammaire: `## La règle : article + possessif
*il mio libro, la mia casa, i miei libri, le mie case*

| | m. sing. | f. sing. | m. plur. | f. plur. |
|---|---|---|---|---|
| mon | *mio* | *mia* | *miei* | *mie* |
| ton | *tuo* | *tua* | *tuoi* | *tue* |
| son | *suo* | *sua* | *suoi* | *sue* |
| notre | *nostro* | *nostra* | *nostri* | *nostre* |
| votre | *vostro* | *vostra* | *vostri* | *vostre* |
| leur | *loro* | *loro* | *loro* | *loro* |

## L'exception : la famille au singulier
***mia madre**, tuo fratello, suo zio* — **sans** article.

L'article revient :
- au pluriel : ***i** miei fratelli*
- avec *loro* : ***la** loro madre*
- avec un adjectif : ***la** mia cara zia*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ma mère »", options: ["mia madre", "la mia madre", "mio madre"], reponse: "mia madre" },
    { type: "paires", paires: [["mio", "mon"], ["la mia", "ma"], ["tuo", "ton"], ["suo", "son / sa / votre"], ["nostro", "notre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« mes frères »", options: ["i miei fratelli", "miei fratelli", "mie fratelli"], reponse: "i miei fratelli" },
    { type: "ordre", question: "Mon frère vit à Londres.", mots: ["Mio", "fratello", "vive", "a", "Londra."], reponses: ["Mio fratello vive a Londra."] },
    { type: "trous", question: "La ___ casa è grande. (noi)", indice: "notre", reponses: ["nostra"] },
    { type: "dictee", audio: "La mia macchina è rossa.", traduction: "Ma voiture est rouge.", reponses: ["La mia macchina è rossa."] },
    { type: "traduction", sens: "fr-en", question: "Où est ma voiture ?", reponses: ["Dov'è la mia macchina? / Dov'è la mia auto?"] },
    { type: "ecoute", audio: "Dov'è il tuo telefono?", traduction: "Où est ton téléphone ?", options: ["Dov'è il tuo telefono?", "Il suo cane è molto vecchio.", "La nostra casa è in centro."], reponse: "Dov'è il tuo telefono?" },
    { type: "traduction", sens: "fr-en", question: "Mon frère s'appelle Paolo.", reponses: ["Mio fratello si chiama Paolo."] },
    { type: "ordre", question: "Leur fils s'appelle Pietro.", mots: ["Il", "loro", "figlio", "si", "chiama", "Pietro."], reponses: ["Il loro figlio si chiama Pietro."] },
    { type: "dictee", audio: "La nostra casa è in centro.", traduction: "Notre maison est au centre.", reponses: ["La nostra casa è in centro."] },
  ],
});
