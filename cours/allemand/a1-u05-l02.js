Cours.lecon("allemand", {
  id: "a1-u05-l02",
  titre: "Mein, dein, sein, ihr",
  objectifs: ["Dire à qui c'est", "Accorder le possessif", "Distinguer sein et ihr"],
  vocabulaire: [
    { id: "de.mein", en: "mein", fr: "mon", exemple: { en: "Das ist mein Zimmer.", fr: "C'est ma chambre." } },
    { id: "de.dein", en: "dein", fr: "ton", exemple: { en: "Ist das deine Jacke?", fr: "C'est ta veste ?" } },
    { id: "de.sein", en: "sein", fr: "son (à lui)", exemple: { en: "Sein Auto ist neu.", fr: "Sa voiture (à lui) est neuve." } },
    { id: "de.ihr", en: "ihr", fr: "son (à elle) / leur", exemple: { en: "Ihr Sohn heißt Paul.", fr: "Son fils (à elle) s'appelle Paul." } },
    { id: "de.unser", en: "unser", fr: "notre", exemple: { en: "Unser Haus ist klein.", fr: "Notre maison est petite." } },
    { id: "de.ihr-a1-u05-l02", en: "Ihr", fr: "votre (poli)", exemple: { en: "Wie ist Ihr Name?", fr: "Quel est votre nom ?" } },
  ],
  grammaire: `## Les possessifs
| | |
|---|---|
| ich | *mein* |
| du | *dein* |
| er, es | *sein* |
| sie (elle) | *ihr* |
| wir | *unser* |
| ihr | *euer* (*eure*) |
| sie (ils), Sie | *ihr*, *Ihr* |

## Mêmes terminaisons que ein
*mein Vater, mein**e** Mutter, mein Kind, mein**e** Kinder* ; accusatif masculin : *mein**en** Vater*

## Sein ou ihr ?
Le français accorde avec l'objet, l'allemand regarde aussi le **possesseur** :
- Paul → ***sein** Vater, **seine** Mutter*
- Anna → ***ihr** Vater, **ihre** Mutter*`,
  exercices: [
    { type: "trous", question: "Das ist ___ Mutter. (moi)", indice: "ma", reponses: ["meine"] },
    { type: "paires", paires: [["mein", "mon"], ["dein", "ton"], ["sein", "son (à lui)"], ["ihr", "son (à elle) / leur"], ["unser", "notre"]] },
    { type: "trous", question: "Anna und ___ Vater", indice: "son", reponses: ["ihr"] },
    { type: "ordre", question: "C'est ma chambre.", mots: ["Das", "ist", "mein", "Zimmer."], reponses: ["Das ist mein Zimmer."] },
    { type: "trous", question: "Paul und ___ Mutter", indice: "sa", reponses: ["seine"] },
    { type: "dictee", audio: "Ist das deine Jacke?", traduction: "C'est ta veste ?", reponses: ["Ist das deine Jacke?"] },
    { type: "traduction", sens: "fr-en", question: "Quel est votre nom ? (poli)", reponses: ["Wie ist Ihr Name?"] },
    { type: "ecoute", audio: "Sein Auto ist neu.", traduction: "Sa voiture (à lui) est neuve.", options: ["Sein Auto ist neu.", "Ihr Sohn heißt Paul.", "Unser Haus ist klein."], reponse: "Sein Auto ist neu." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je vois mon père. »", options: ["Ich sehe meinen Vater.", "Ich sehe mein Vater.", "Ich sehe meine Vater."], reponse: "Ich sehe meinen Vater." },
    { type: "ordre", question: "Quel est votre nom ?", mots: ["Wie", "ist", "Ihr", "Name?"], reponses: ["Wie ist Ihr Name?"] },
    { type: "dictee", audio: "Unser Haus ist klein.", traduction: "Notre maison est petite.", reponses: ["Unser Haus ist klein."] },
  ],
});
