Cours.lecon("allemand", {
  id: "a1-u04-l01",
  titre: "Ich habe einen Bruder",
  objectifs: ["Conjuguer haben", "Découvrir l'accusatif", "Dire ce qu'on possède"],
  vocabulaire: [
    { id: "de.ich-habe", en: "ich habe", fr: "j'ai", exemple: { en: "Ich habe einen Bruder.", fr: "J'ai un frère." } },
    { id: "de.hast-du", en: "hast du", fr: "as-tu", exemple: { en: "Hast du Zeit?", fr: "As-tu le temps ?" } },
    { id: "de.den-schlussel", en: "den Schlüssel", fr: "la clé (accusatif)", note: "der Schlüssel au nominatif.", exemple: { en: "Ich suche den Schlüssel.", fr: "Je cherche la clé." } },
    { id: "de.einen-hund", en: "einen Hund", fr: "un chien (accusatif)", exemple: { en: "Wir haben einen Hund.", fr: "Nous avons un chien." } },
    { id: "de.hunger-haben", en: "Hunger haben", fr: "avoir faim", exemple: { en: "Ich habe großen Hunger.", fr: "J'ai très faim." } },
    { id: "de.brauchen", en: "brauchen", fr: "avoir besoin de", exemple: { en: "Sie braucht einen Arzt.", fr: "Elle a besoin d'un médecin." } },
  ],
  grammaire: `## Haben
| | |
|---|---|
| ich | *habe* |
| du | *hast* |
| er, sie, es | *hat* |
| wir | *haben* |
| ihr | *habt* |
| sie, Sie | *haben* |

## L'accusatif : le complément direct
Seul le **masculin** change :
| | Nominatif (sujet) | Accusatif (complément) |
|---|---|---|
| masculin | *der, ein* | ***den, einen*** |
| féminin | *die, eine* | *die, eine* |
| neutre | *das, ein* | *das, ein* |
| pluriel | *die* | *die* |

***Der** Hund ist hier.* / *Ich sehe **den** Hund.*`,
  exercices: [
    { type: "trous", question: "Ich habe ___ Bruder.", indice: "un", reponses: ["einen"] },
    { type: "paires", paires: [["ich habe", "j'ai"], ["hast du", "as-tu"], ["den Schlüssel", "la clé (accusatif)"], ["einen Hund", "un chien (accusatif)"], ["Hunger haben", "avoir faim"]] },
    { type: "trous", question: "Er ___ Zeit.", indice: "a", reponses: ["hat"] },
    { type: "ordre", question: "J'ai un frère.", mots: ["Ich", "habe", "einen", "Bruder."], reponses: ["Ich habe einen Bruder."] },
    { type: "trous", question: "Ich suche ___ Schlüssel. (der)", indice: "la", reponses: ["den"] },
    { type: "dictee", audio: "Hast du Zeit?", traduction: "As-tu le temps ?", reponses: ["Hast du Zeit?"] },
    { type: "traduction", sens: "fr-en", question: "Nous avons un chien.", reponses: ["Wir haben einen Hund."] },
    { type: "ecoute", audio: "Ich suche den Schlüssel.", traduction: "Je cherche la clé.", options: ["Ich suche den Schlüssel.", "Wir haben einen Hund.", "Ich habe großen Hunger."], reponse: "Ich suche den Schlüssel." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai une sœur. »", options: ["Ich habe eine Schwester.", "Ich habe einen Schwester.", "Ich bin eine Schwester."], reponse: "Ich habe eine Schwester." },
    { type: "ordre", question: "Elle a besoin d'un médecin.", mots: ["Sie", "braucht", "einen", "Arzt."], reponses: ["Sie braucht einen Arzt."] },
    { type: "dictee", audio: "Ich habe großen Hunger.", traduction: "J'ai très faim.", reponses: ["Ich habe großen Hunger."] },
  ],
});
