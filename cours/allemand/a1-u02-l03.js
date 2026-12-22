Cours.lecon("allemand", {
  id: "a1-u02-l03",
  titre: "Der, die, das",
  objectifs: ["Découvrir les trois genres", "Apprendre un nom avec son article", "Repérer quelques indices"],
  vocabulaire: [
    { id: "de.der-mann", en: "der Mann", fr: "l'homme / le mari", exemple: { en: "Der Mann liest die Zeitung.", fr: "L'homme lit le journal." } },
    { id: "de.die-frau", en: "die Frau", fr: "la femme", exemple: { en: "Die Frau ist Ärztin.", fr: "La femme est médecin." } },
    { id: "de.das-kind", en: "das Kind", fr: "l'enfant", exemple: { en: "Das Kind spielt im Garten.", fr: "L'enfant joue dans le jardin." } },
    { id: "de.das-haus", en: "das Haus", fr: "la maison", exemple: { en: "Das Haus ist sehr alt.", fr: "La maison est très vieille." } },
    { id: "de.die-sonne", en: "die Sonne", fr: "le soleil", note: "Féminin !", exemple: { en: "Die Sonne scheint heute.", fr: "Le soleil brille aujourd'hui." } },
    { id: "de.ein-buch", en: "ein Buch", fr: "un livre", exemple: { en: "Das ist ein gutes Buch.", fr: "C'est un bon livre." } },
  ],
  grammaire: `## Trois genres
| | le, la | un, une |
|---|---|---|
| masculin | *der Mann* | *ein Mann* |
| féminin | *die Frau* | *eine Frau* |
| neutre | *das Kind* | *ein Kind* |
| pluriel | *die Kinder* | *Kinder* |

Le genre ne correspond pas au français : *der Mond* (la lune), *die Sonne* (le soleil).

## Des indices fiables
| Terminaison | Genre |
|---|---|
| -ung, -heit, -keit, -schaft, -ion | *die* : *die Zeitung* |
| -chen, -lein | *das* : *das Mädchen* |
| -er (personne), jours, mois | *der* : *der Lehrer, der Montag* |

## Le conseil
Apprenez **toujours** le nom avec son article : pas « Haus » mais *das Haus*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "la maison", options: ["das Haus", "die Haus", "der Haus"], reponse: "das Haus" },
    { type: "paires", paires: [["der Mann", "l'homme / le mari"], ["die Frau", "la femme"], ["das Kind", "l'enfant"], ["das Haus", "la maison"], ["die Sonne", "le soleil"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "la fille (Mädchen)", options: ["das Mädchen", "die Mädchen", "der Mädchen"], reponse: "das Mädchen" },
    { type: "ordre", question: "L'homme lit le journal.", mots: ["Der", "Mann", "liest", "die", "Zeitung."], reponses: ["Der Mann liest die Zeitung."] },
    { type: "trous", question: "___ Zeitung ist hier.", indice: "la (mot en -ung)", reponses: ["Die"] },
    { type: "dictee", audio: "Die Frau ist Ärztin.", traduction: "La femme est médecin.", reponses: ["Die Frau ist Ärztin."] },
    { type: "trous", question: "Das ist ___ Frau.", indice: "une", reponses: ["eine"] },
    { type: "ecoute", audio: "Das Kind spielt im Garten.", traduction: "L'enfant joue dans le jardin.", options: ["Das Kind spielt im Garten.", "Das Haus ist sehr alt.", "Die Sonne scheint heute."], reponse: "Das Kind spielt im Garten." },
    { type: "traduction", sens: "fr-en", question: "L'enfant est fatigué.", reponses: ["Das Kind ist müde."] },
    { type: "ordre", question: "C'est un bon livre.", mots: ["Das", "ist", "ein", "gutes", "Buch."], reponses: ["Das ist ein gutes Buch."] },
    { type: "dictee", audio: "Die Sonne scheint heute.", traduction: "Le soleil brille aujourd'hui.", reponses: ["Die Sonne scheint heute."] },
  ],
});
