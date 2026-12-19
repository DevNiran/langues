Cours.lecon("anglais", {
  id: "a1-u01-l01",
  titre: "Bonjour et au revoir",
  objectifs: ["Saluer quelqu'un à différents moments de la journée", "Prendre congé poliment", "Se présenter avec « I'm… »"],
  vocabulaire: [
    { id: "en.hello", en: "hello", fr: "bonjour", note: "Le « h » se prononce : on souffle légèrement, comme quand on fait de la buée sur une vitre.", exemple: { en: "Hello, Tom!", fr: "Bonjour, Tom !" } },
    { id: "en.hi", en: "hi", fr: "salut", note: "Plus familier que « hello ». Se prononce « haï ».", exemple: { en: "Hi, Anna!", fr: "Salut, Anna !" } },
    { id: "en.good-morning", en: "good morning", fr: "bonjour (le matin)", exemple: { en: "Good morning, Mr Smith.", fr: "Bonjour, monsieur Smith." } },
    { id: "en.good-afternoon", en: "good afternoon", fr: "bonjour (l'après-midi)", exemple: { en: "Good afternoon, Mrs Brown.", fr: "Bonjour, madame Brown." } },
    { id: "en.good-evening", en: "good evening", fr: "bonsoir", note: "Pour saluer en arrivant le soir. Ne pas confondre avec « good night ».", exemple: { en: "Good evening, everyone.", fr: "Bonsoir à tous." } },
    { id: "en.good-night", en: "good night", fr: "bonne nuit", note: "Uniquement pour dire au revoir le soir ou avant d'aller dormir, jamais pour saluer.", exemple: { en: "Good night, Mum!", fr: "Bonne nuit, maman !" } },
    { id: "en.goodbye", en: "goodbye", fr: "au revoir", exemple: { en: "Goodbye, Tom!", fr: "Au revoir, Tom !" } },
    { id: "en.bye", en: "bye", fr: "salut / au revoir", note: "Version courte et familière de « goodbye ».", exemple: { en: "Bye! See you later!", fr: "Salut ! À plus tard !" } },
    { id: "en.see-you-later", en: "see you later", fr: "à plus tard / à tout à l'heure", exemple: { en: "Bye, Anna! See you later!", fr: "Salut, Anna ! À plus tard !" } },
    { id: "en.see-you-tomorrow", en: "see you tomorrow", fr: "à demain", exemple: { en: "Good night! See you tomorrow!", fr: "Bonne nuit ! À demain !" } },
    { id: "en.i-m", en: "I'm", fr: "je suis", note: "Contraction de « I am ». Le pronom « I » (je) s'écrit TOUJOURS en majuscule.", exemple: { en: "Hello, I'm Anna.", fr: "Bonjour, je suis Anna." } },
    { id: "en.mr-mrs", en: "Mr / Mrs", fr: "monsieur / madame", note: "Toujours suivis du nom de famille : « Mr Smith », jamais « Mr » seul. « Mrs » se prononce « missiz ».", exemple: { en: "Good morning, Mrs Smith.", fr: "Bonjour, madame Smith." } },
  ],
  grammaire: `## Saluer selon le moment de la journée
En français, on dit « bonjour » toute la journée. En anglais, la formule change avec l'heure :

| Moment | Pour saluer | Pour partir |
|---|---|---|
| Le matin (jusqu'à midi) | *Good morning* | *Goodbye* |
| L'après-midi | *Good afternoon* | *Goodbye* |
| Le soir | *Good evening* | *Good night* |
| À tout moment | *Hello* / *Hi* | *Bye* / *See you later* |

## Le piège : good evening ≠ good night
- **Good evening** = bonsoir **en arrivant**.
- **Good night** = bonne nuit / bonsoir **en partant** ou avant de dormir.

On ne dit jamais « Good night! » en entrant dans un restaurant.

## Formel ou familier ?
- Formel (au travail, avec un inconnu) : *Good morning, Mrs Smith.* / *Goodbye.*
- Familier (amis, famille) : *Hi, Tom!* / *Bye! See you later!*

## Se présenter : I'm…
Pour dire son nom, on utilise **I'm** (= *I am*, « je suis ») :
- *Hello, I'm Anna.* — Bonjour, je suis Anna.

Le mot **I** (je) prend **toujours une majuscule**, même au milieu d'une phrase.`,
  exercices: [
    { type: "paires", paires: [["hello", "bonjour"], ["goodbye", "au revoir"], ["good night", "bonne nuit"], ["see you tomorrow", "à demain"]] },
    { type: "qcm", question: "good evening", audio: "good evening", options: ["bonsoir (en arrivant)", "bonne nuit", "bonjour (le matin)"], reponse: "bonsoir (en arrivant)" },
    { type: "qcm", consigne: "Il est 9 h du matin. Vous entrez au bureau. Que dites-vous ?", question: "Saluer votre collègue", options: ["Good morning!", "Good night!", "Good evening!"], reponse: "Good morning!", explication: "Le matin, on dit « Good morning ». « Good night » sert uniquement à prendre congé le soir." },
    { type: "traduction", sens: "fr-en", question: "Bonjour, Tom !", reponses: ["Hello, Tom! / Hi, Tom!"], explication: "« Hello » est neutre, « Hi » plus familier : les deux conviennent." },
    { type: "traduction", sens: "en-fr", question: "See you tomorrow!", reponses: ["À demain !"] },
    { type: "ecoute", audio: "Good afternoon!", traduction: "Bonjour ! (l'après-midi)", options: ["Good afternoon!", "Good evening!", "Good morning!"], reponse: "Good afternoon!" },
    { type: "trous", question: "Good ___, Mrs Smith! (le soir, en arrivant)", indice: "bonsoir", reponses: ["evening"] },
    { type: "ordre", question: "Bonjour, je suis Anna.", mots: ["Hello,", "I'm", "Anna."], reponses: ["Hello, I'm Anna."] },
    { type: "traduction", sens: "fr-en", question: "Au revoir, monsieur Smith.", reponses: ["Goodbye, Mr Smith."], explication: "« Mr » s'utilise avec le nom de famille, sans article." },
    { type: "dictee", audio: "See you later!", traduction: "À plus tard ! / À tout à l'heure !", reponses: ["See you later!"] },
    { type: "qcm", consigne: "Il est 23 h. Vous quittez vos amis. Que dites-vous ?", question: "Prendre congé", options: ["Good night!", "Good evening!", "Good afternoon!"], reponse: "Good night!", explication: "« Good night » sert à partir le soir. « Good evening » sert à saluer en arrivant." },
    { type: "trous", question: "Hello, ___ Tom.", indice: "je suis", reponses: ["I'm / I am"] },
    { type: "traduction", sens: "fr-en", question: "Salut ! À plus tard !", reponses: ["Bye! See you later!"], explication: "« Salut » pour partir se dit « Bye ». « Hi » ne sert qu'à saluer en arrivant." },
    { type: "dictee", audio: "Good morning, Mrs Brown.", traduction: "Bonjour, madame Brown.", reponses: ["Good morning, Mrs Brown."] },
    { type: "traduction", sens: "en-fr", question: "Good night, Mum!", reponses: ["Bonne nuit, maman !"] },
  ],
});
