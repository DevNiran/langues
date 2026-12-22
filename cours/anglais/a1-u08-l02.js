Cours.lecon("anglais", {
  id: "a1-u08-l02",
  titre: "Like, love, hate + -ing",
  objectifs: ["Dire ce qu'on aime ou non", "Ajouter -ing après like", "Parler de ses loisirs"],
  vocabulaire: [
    { id: "en.like", en: "like", fr: "aimer (bien)", exemple: { en: "I like reading.", fr: "J'aime lire." } },
    { id: "en.love", en: "love", fr: "adorer", exemple: { en: "She loves cooking.", fr: "Elle adore cuisiner." } },
    { id: "en.hate", en: "hate", fr: "détester", exemple: { en: "I hate getting up early.", fr: "Je déteste me lever tôt." } },
    { id: "en.reading", en: "reading", fr: "la lecture / lire", exemple: { en: "Reading is my hobby.", fr: "La lecture est mon loisir." } },
    { id: "en.swimming", en: "swimming", fr: "la natation / nager", note: "Deux m : swim → swimming.", exemple: { en: "He likes swimming in the sea.", fr: "Il aime nager dans la mer." } },
    { id: "en.travelling", en: "travelling", fr: "voyager / les voyages", note: "Aux États-Unis : traveling.", exemple: { en: "We love travelling together.", fr: "Nous adorons voyager ensemble." } },
    { id: "en.a-lot", en: "a lot", fr: "beaucoup", exemple: { en: "I like this song a lot.", fr: "J'aime beaucoup cette chanson." } },
    { id: "en.not-at-all", en: "not at all", fr: "pas du tout", exemple: { en: "I don't like football at all.", fr: "Je n'aime pas du tout le football." } },
  ],
  grammaire: `## Like + verbe en -ing
*I like **reading**.* — J'aime lire. Même chose avec *love*, *hate*, *enjoy*.

On entend aussi *I like to read*, courant en anglais américain.

## Écrire le -ing
| Verbe | Règle | Résultat |
|---|---|---|
| cook | + ing | *cooking* |
| dance | le -e tombe | *dancing* |
| swim | consonne doublée | *swimming* |

## Pas d'article pour parler en général
*I like music.* — J'aime **la** musique.

## Doser
- *I love it.* — J'adore.
- *I like it a lot.* — J'aime beaucoup.
- *I don't mind.* — Ça ne me dérange pas.
- *I can't stand it.* — Je ne supporte pas ça.`,
  exercices: [
    { type: "trous", question: "I like ___ (read).", indice: "lire", reponses: ["reading / to read"] },
    { type: "paires", paires: [["like", "aimer (bien)"], ["love", "adorer"], ["hate", "détester"], ["reading", "la lecture / lire"], ["swimming", "la natation / nager"]] },
    { type: "trous", question: "She loves ___ (dance).", indice: "danser", reponses: ["dancing / to dance"] },
    { type: "ordre", question: "Je déteste me lever tôt.", mots: ["I", "hate", "getting", "up", "early."], reponses: ["I hate getting up early."] },
    { type: "traduction", sens: "fr-en", question: "J'aime la musique.", reponses: ["I like music. / I love music."] },
    { type: "dictee", audio: "Reading is my hobby.", traduction: "La lecture est mon loisir.", reponses: ["Reading is my hobby."] },
    { type: "traduction", sens: "fr-en", question: "Il adore cuisiner.", reponses: ["He loves cooking. / He loves to cook."] },
    { type: "ecoute", audio: "He likes swimming in the sea.", traduction: "Il aime nager dans la mer.", options: ["He likes swimming in the sea.", "We love travelling together.", "I like this song a lot."], reponse: "He likes swimming in the sea." },
    { type: "traduction", sens: "fr-en", question: "Je déteste me lever tôt.", reponses: ["I hate getting up early. / I hate to get up early. / I hate waking up early."] },
    { type: "ordre", question: "Je n'aime pas du tout le football.", mots: ["I", "don't", "like", "football", "at", "all."], reponses: ["I don't like football at all."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'aime beaucoup cette chanson. »", options: ["I like this song a lot.", "I like a lot this song.", "I like much this song."], reponse: "I like this song a lot.", explication: "A lot va à la fin." },
    { type: "dictee", audio: "I like this song a lot.", traduction: "J'aime beaucoup cette chanson.", reponses: ["I like this song a lot."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'aime le chocolat. »", options: ["I like chocolate.", "I like the chocolate.", "I like a chocolate."], reponse: "I like chocolate.", explication: "En général : pas d'article." },
  ],
});
