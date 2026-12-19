Cours.lecon("espagnol", {
  id: "a1-u01-l02",
  titre: "¿Qué tal? Tú et usted",
  objectifs: ["Demander comment ça va et répondre", "Choisir entre « tú » et « usted »", "Renvoyer la question : ¿y tú?"],
  vocabulaire: [
    { id: "es.que-tal", en: "¿qué tal?", fr: "ça va ? / comment ça va ?", note: "La façon la plus courante et la plus simple de demander.", exemple: { en: "Hola, Ana, ¿qué tal?", fr: "Salut, Ana, ça va ?" } },
    { id: "es.como-estas", en: "¿cómo estás?", fr: "comment vas-tu ?", note: "Avec « tú » : un ami, un collègue, une personne de votre âge.", exemple: { en: "Hola, Pablo, ¿cómo estás?", fr: "Salut, Pablo, comment vas-tu ?" } },
    { id: "es.como-esta", en: "¿cómo está?", fr: "comment allez-vous ?", note: "Avec « usted » : une personne âgée, un client, un cadre formel.", exemple: { en: "Buenos días, señora, ¿cómo está?", fr: "Bonjour, madame, comment allez-vous ?" } },
    { id: "es.bien", en: "bien", fr: "bien", exemple: { en: "Estoy bien, gracias.", fr: "Je vais bien, merci." } },
    { id: "es.muy-bien", en: "muy bien", fr: "très bien", exemple: { en: "Muy bien, ¿y tú?", fr: "Très bien, et toi ?" } },
    { id: "es.regular", en: "regular", fr: "comme ci, comme ça", note: "Faux ami : « regular » veut dire « bof », pas « régulier » dans ce contexte.", exemple: { en: "¿Qué tal? Regular.", fr: "Ça va ? Bof." } },
    { id: "es.mal", en: "mal", fr: "mal / pas bien", exemple: { en: "Estoy mal.", fr: "Je ne vais pas bien." } },
    { id: "es.gracias", en: "gracias", fr: "merci", note: "Le « c » devant i se prononce comme le « th » anglais en Espagne (« grathias »), comme un « s » en Amérique latine.", exemple: { en: "Bien, gracias.", fr: "Bien, merci." } },
    { id: "es.y-tu", en: "¿y tú?", fr: "et toi ?", note: "Avec un accent : « tú » (toi) n'est pas « tu » (ton).", exemple: { en: "Muy bien, ¿y tú?", fr: "Très bien, et toi ?" } },
    { id: "es.y-usted", en: "¿y usted?", fr: "et vous ?", exemple: { en: "Bien, gracias, ¿y usted?", fr: "Bien, merci, et vous ?" } },
    { id: "es.estoy", en: "estoy", fr: "je suis / je vais (état)", note: "Du verbe « estar » : pour dire comment on se sent.", exemple: { en: "Estoy muy bien.", fr: "Je vais très bien." } },
    { id: "es.tambien", en: "también", fr: "aussi", exemple: { en: "Yo también, gracias.", fr: "Moi aussi, merci." } },
  ],
  grammaire: `## Demander comment ça va
- *¿Qué tal?* — Ça va ? (le plus courant, avec tout le monde)
- *¿Cómo estás?* — Comment vas-tu ? (tú)
- *¿Cómo está?* — Comment allez-vous ? (usted)

Pour répondre : *bien*, *muy bien*, *regular*, *mal*… puis on renvoie la question : *¿y tú?* / *¿y usted?*

## « Tú » ou « usted » ?
**Tú** correspond au « tu » français, **usted** au « vous » de politesse. Mais les Espagnols tutoient **beaucoup plus** que les Français : entre collègues, avec un serveur jeune, entre personnes du même âge.

| | Tutoiement | Vouvoiement |
|---|---|---|
| Comment vas-tu / allez-vous ? | *¿Cómo estás?* | *¿Cómo está?* |
| Et toi / et vous ? | *¿y tú?* | *¿y usted?* |

Avec **usted**, le verbe se conjugue comme pour « il / elle » : *está* (et non *estás*).

## Estoy : le verbe des états
Pour dire comment on va, on utilise **estar** : *estoy bien* (je vais bien). On reverra en détail la différence avec l'autre verbe « être », **ser**.

## Un accent qui change tout
- **tú** (avec accent) = toi, tu
- **tu** (sans accent) = ton, ta

*¿Y tú?* — Et toi ?`,
  exercices: [
    { type: "paires", paires: [["también", "aussi"], ["muy bien", "très bien"], ["regular", "comme ci, comme ça"], ["gracias", "merci"]] },
    { type: "qcm", question: "¿qué tal?", audio: "¿qué tal?", options: ["ça va ?", "comment tu t'appelles ?", "à demain"], reponse: "ça va ?" },
    { type: "qcm", consigne: "Vous saluez une dame âgée que vous ne connaissez pas. Que dites-vous ?", question: "Demander comment elle va", options: ["¿Cómo está?", "¿Cómo estás?", "¿Y tú?"], reponse: "¿Cómo está?", explication: "Avec une personne âgée inconnue, on vouvoie : « usted » → « ¿cómo está? »." },
    { type: "traduction", sens: "fr-en", question: "Très bien, merci.", reponses: ["Muy bien, gracias."] },
    { type: "traduction", sens: "en-fr", question: "Regular, ¿y tú?", reponses: ["Comme ci, comme ça, et toi ? / Bof, et toi ?"] },
    { type: "ecoute", audio: "Muy bien, ¿y usted?", traduction: "Très bien, et vous ?", options: ["Muy bien, ¿y usted?", "Muy bien, ¿y tú?", "Muy mal, ¿y usted?"], reponse: "Muy bien, ¿y usted?" },
    { type: "trous", question: "Hola, Pablo, ¿cómo ___? (tutoiement)", indice: "vas-tu", reponses: ["estás"] },
    { type: "ordre", question: "Je vais bien, merci.", mots: ["Estoy", "bien,", "gracias."], reponses: ["Estoy bien, gracias."] },
    { type: "traduction", sens: "fr-en", question: "Salut, Ana, ça va ?", reponses: ["Hola, Ana, ¿qué tal?"] },
    { type: "dictee", audio: "Bien, gracias, ¿y tú?", traduction: "Bien, merci, et toi ?", reponses: ["Bien, gracias, ¿y tú?"] },
    { type: "qcm", consigne: "Quelle phrase veut dire « et toi ? »", question: "Choisissez", options: ["¿Y tú?", "¿Y tu?", "¿Y usted?"], reponse: "¿Y tú?", explication: "« tú » avec accent = toi. Sans accent, « tu » veut dire « ton »." },
    { type: "trous", question: "Buenos días, señor. ¿Cómo ___? (vouvoiement)", indice: "allez-vous", reponses: ["está"] },
    { type: "traduction", sens: "fr-en", question: "Moi aussi, merci.", reponses: ["Yo también, gracias."] },
    { type: "dictee", audio: "Estoy muy bien.", traduction: "Je vais très bien.", reponses: ["Estoy muy bien."] },
    { type: "traduction", sens: "en-fr", question: "Buenos días, señora, ¿cómo está?", reponses: ["Bonjour, madame, comment allez-vous ?"] },
  ],
});
