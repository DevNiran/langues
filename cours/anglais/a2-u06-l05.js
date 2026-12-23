Cours.lecon("anglais", {
  id: "a2-u06-l05",
  titre: "A, the ou rien ? Les articles",
  objectifs: ["Choisir a, the ou aucun article", "Parler en général", "Mettre a ou an"],
  vocabulaire: [
    { id: "en.the-sun", en: "the sun", fr: "le soleil", exemple: { en: "The sun is very hot today.", fr: "Le soleil est très chaud aujourd'hui." } },
    { id: "en.nature", en: "nature", fr: "la nature", exemple: { en: "I love nature.", fr: "J'aime la nature." } },
    { id: "en.an-hour", en: "an hour", fr: "une heure", note: "Le h est muet : an hour.", exemple: { en: "We waited for an hour.", fr: "Nous avons attendu une heure." } },
    { id: "en.a-university", en: "a university", fr: "une université", note: "On entend « you » : a university.", exemple: { en: "She works at a university.", fr: "Elle travaille dans une université." } },
    { id: "en.life", en: "life", fr: "la vie", exemple: { en: "Life is beautiful.", fr: "La vie est belle." } },
    { id: "en.twice-a-day", en: "twice a day", fr: "deux fois par jour", exemple: { en: "I feed the cat twice a day.", fr: "Je nourris le chat deux fois par jour." } },
  ],
  grammaire: `## Trois choix
| Article | Quand ? | Exemple |
|---|---|---|
| **a / an** | une chose parmi d'autres, première mention | *I saw **a** dog.* |
| **the** | on sait **lequel** | ***The** dog was black.* |
| **rien** | en **général** | *I like dogs.* |

## Le piège français : parler en général
Le français met « le, la, les » ; l'anglais ne met **rien** :
- *I love **nature**.* — J'aime **la** nature.
- ***Children** like **chocolate**.* — **Les** enfants aiment **le** chocolat.
- *the chocolate **in the kitchen*** — celui de la cuisine : on sait lequel

## A ou an : c'est le son qui compte
- **an** devant un son de voyelle : *an apple, **an hour*** (h muet)
- **a** devant un son de consonne : *a book, **a university*** (« you »)

## Avec a, sans le
| Français | Anglais |
|---|---|
| Je suis professeur | *I'm **a** teacher* |
| deux fois **par** jour | *twice **a** day* |
| 5 livres **le** kilo | *£5 **a** kilo* |

## Avec the, sans the
- **the** : *the sun, the sea, the USA, the piano* (*play the piano*)
- **rien** : *France, Monday, breakfast, tennis* (*play tennis*)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'aime la musique. »", options: ["I like music.", "I like the music.", "I like a music."], reponse: "I like music." },
    { type: "paires", paires: [["the sun", "le soleil"], ["nature", "la nature"], ["an hour", "une heure"], ["a university", "une université"], ["life", "la vie"]] },
    { type: "trous", question: "We waited for ___ hour.", indice: "une", reponses: ["an"] },
    { type: "ordre", question: "Le soleil est très chaud aujourd'hui.", mots: ["The", "sun", "is", "very", "hot", "today."], reponses: ["The sun is very hot today."] },
    { type: "trous", question: "I saw a dog. ___ dog was black.", indice: "le", reponses: ["The"] },
    { type: "dictee", audio: "We waited for an hour.", traduction: "Nous avons attendu une heure.", reponses: ["We waited for an hour."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Les enfants aiment le chocolat. » (en général)", options: ["Children like chocolate.", "The children like the chocolate.", "Children like the chocolate."], reponse: "Children like chocolate." },
    { type: "ecoute", audio: "She works at a university.", traduction: "Elle travaille dans une université.", options: ["She works at a university.", "I feed the cat twice a day.", "I love nature."], reponse: "She works at a university." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« deux fois par jour »", options: ["twice a day", "twice by day", "twice the day"], reponse: "twice a day" },
    { type: "ordre", question: "J'aime la nature.", mots: ["I", "love", "nature."], reponses: ["I love nature."] },
    { type: "traduction", sens: "fr-en", question: "La vie est belle.", reponses: ["Life is beautiful."] },
    { type: "dictee", audio: "I feed the cat twice a day.", traduction: "Je nourris le chat deux fois par jour.", reponses: ["I feed the cat twice a day."] },
  ],
});
