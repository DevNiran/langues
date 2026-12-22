Cours.lecon("allemand", {
  id: "a1-u03-l01",
  titre: "Les nombres de 0 à 20",
  objectifs: ["Compter de 0 à 20", "Donner son numéro", "Comprendre la fabrication des nombres"],
  vocabulaire: [
    { id: "de.eins", en: "eins", fr: "un", exemple: { en: "Eins, zwei, drei, los!", fr: "Un, deux, trois, partez !" } },
    { id: "de.funf", en: "fünf", fr: "cinq", exemple: { en: "Ich habe fünf Euro.", fr: "J'ai cinq euros." } },
    { id: "de.zehn", en: "zehn", fr: "dix", exemple: { en: "Der Bus kommt in zehn Minuten.", fr: "Le bus arrive dans dix minutes." } },
    { id: "de.zwolf", en: "zwölf", fr: "douze", exemple: { en: "Es ist zwölf Uhr.", fr: "Il est douze heures." } },
    { id: "de.zwanzig", en: "zwanzig", fr: "vingt", exemple: { en: "Wir sind zwanzig Personen.", fr: "Nous sommes vingt personnes." } },
    { id: "de.die-nummer", en: "die Nummer", fr: "le numéro", exemple: { en: "Wie ist deine Nummer?", fr: "Quel est ton numéro ?" } },
  ],
  grammaire: `## De 0 à 12
| | | | |
|---|---|---|---|
| 0 *null* | 1 *eins* | 2 *zwei* | 3 *drei* |
| 4 *vier* | 5 *fünf* | 6 *sechs* | 7 *sieben* |
| 8 *acht* | 9 *neun* | 10 *zehn* | 11 *elf* |
| 12 *zwölf* | | | |

## De 13 à 19 : unité + zehn
*dreizehn, vierzehn, fünfzehn, **sech**zehn, **sieb**zehn, achtzehn, neunzehn* — 16 et 17 raccourcissent.

## Eins ou ein ?
*eins* pour compter, *ein/eine* devant un nom : ***ein** Euro*.

Au téléphone, *zwei* devient souvent *zwo* pour ne pas confondre avec *drei*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "16", options: ["sechzehn", "sechszehn", "sechzig"], reponse: "sechzehn" },
    { type: "paires", paires: [["eins", "un"], ["fünf", "cinq"], ["zehn", "dix"], ["zwölf", "douze"], ["zwanzig", "vingt"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "17", options: ["siebzehn", "siebenzehn", "siebzig"], reponse: "siebzehn" },
    { type: "ordre", question: "Un, deux, trois, partez !", mots: ["Eins,", "zwei,", "drei,", "los!"], reponses: ["Eins, zwei, drei, los!"] },
    { type: "trous", question: "Zwei und drei ist ___.", indice: "5", reponses: ["fünf"] },
    { type: "dictee", audio: "Ich habe fünf Euro.", traduction: "J'ai cinq euros.", reponses: ["Ich habe fünf Euro."] },
    { type: "traduction", sens: "fr-en", question: "J'ai dix euros.", reponses: ["Ich habe zehn Euro."] },
    { type: "ecoute", audio: "Der Bus kommt in zehn Minuten.", traduction: "Le bus arrive dans dix minutes.", options: ["Der Bus kommt in zehn Minuten.", "Es ist zwölf Uhr.", "Wir sind zwanzig Personen."], reponse: "Der Bus kommt in zehn Minuten." },
    { type: "traduction", sens: "fr-en", question: "onze, douze, treize", reponses: ["elf, zwölf, dreizehn"] },
    { type: "ordre", question: "Quel est ton numéro ?", mots: ["Wie", "ist", "deine", "Nummer?"], reponses: ["Wie ist deine Nummer?"] },
    { type: "dictee", audio: "Wir sind zwanzig Personen.", traduction: "Nous sommes vingt personnes.", reponses: ["Wir sind zwanzig Personen."] },
  ],
});
