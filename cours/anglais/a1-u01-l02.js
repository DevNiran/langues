Cours.lecon("anglais", {
  id: "a1-u01-l02",
  titre: "Comment ça va ?",
  objectifs: ["Demander à quelqu'un comment il va", "Répondre et retourner la question", "Utiliser « and you? » et « nice to meet you »"],
  vocabulaire: [
    { id: "en.how-are-you", en: "how are you?", fr: "comment vas-tu ? / comment allez-vous ?", note: "« you » sert à la fois pour « tu » et « vous » : il n'y a pas de différence en anglais.", exemple: { en: "Hello, Tom! How are you?", fr: "Bonjour, Tom ! Comment vas-tu ?" } },
    { id: "en.i-m-fine", en: "I'm fine", fr: "je vais bien", exemple: { en: "I'm fine, thanks.", fr: "Je vais bien, merci." } },
    { id: "en.thanks", en: "thanks", fr: "merci", note: "Familier. Version plus soutenue : « thank you ». Le « th » se prononce la langue entre les dents.", exemple: { en: "I'm fine, thanks.", fr: "Je vais bien, merci." } },
    { id: "en.and-you", en: "and you?", fr: "et toi ? / et vous ?", exemple: { en: "I'm fine, thanks. And you?", fr: "Je vais bien, merci. Et toi ?" } },
    { id: "en.very-well", en: "very well", fr: "très bien", exemple: { en: "I'm very well, thank you.", fr: "Je vais très bien, merci." } },
    { id: "en.not-bad", en: "not bad", fr: "pas mal", exemple: { en: "Not bad, thanks.", fr: "Pas mal, merci." } },
    { id: "en.ok", en: "OK", fr: "ça va / d'accord", exemple: { en: "I'm OK.", fr: "Ça va." } },
    { id: "en.not-very-well", en: "not very well", fr: "pas très bien", exemple: { en: "I'm not very well today.", fr: "Je ne vais pas très bien aujourd'hui." } },
    { id: "en.today", en: "today", fr: "aujourd'hui", exemple: { en: "How are you today?", fr: "Comment vas-tu aujourd'hui ?" } },
    { id: "en.nice-to-meet-you", en: "nice to meet you", fr: "enchanté(e)", note: "Se dit seulement la première fois qu'on rencontre quelqu'un. Réponse : « Nice to meet you too. »", exemple: { en: "I'm Anna. Nice to meet you.", fr: "Je suis Anna. Enchantée." } },
    { id: "en.too", en: "too", fr: "aussi", note: "Se place à la fin de la phrase.", exemple: { en: "Nice to meet you too.", fr: "Enchanté aussi." } },
  ],
  grammaire: `## Demander des nouvelles
La question de base est **How are you?** (« Comment vas-tu ? » ou « Comment allez-vous ? »).

En anglais, **you** veut dire à la fois « tu » et « vous ». Le niveau de politesse passe par les mots choisis (*Hi* ou *Good morning*, *thanks* ou *thank you*), pas par le pronom.

## Répondre
| Réponse | Sens |
|---|---|
| *I'm very well, thank you.* | Je vais très bien, merci. |
| *I'm fine, thanks.* | Je vais bien, merci. |
| *I'm OK.* / *Not bad.* | Ça va. / Pas mal. |
| *I'm not very well.* | Je ne vais pas très bien. |

## Renvoyer la question : and you?
Par politesse, on renvoie presque toujours la question :
- *I'm fine, thanks. **And you?*** — Je vais bien, merci. Et toi ?

## Première rencontre
- A : *Hello, I'm Tom. **Nice to meet you.***
- B : *Nice to meet you **too**.*

**too** (aussi) se met **à la fin** de la phrase.`,
  exercices: [
    { type: "qcm", question: "How are you?", audio: "How are you?", options: ["Comment vas-tu ?", "Qui es-tu ?", "Où es-tu ?"], reponse: "Comment vas-tu ?" },
    { type: "paires", paires: [["very well", "très bien"], ["not bad", "pas mal"], ["thanks", "merci"], ["today", "aujourd'hui"], ["too", "aussi"]] },
    { type: "traduction", sens: "fr-en", question: "Je vais bien, merci.", reponses: ["I'm fine, thanks. / I am fine, thanks. / I'm fine, thank you. / I am fine, thank you."] },
    { type: "trous", question: "I'm fine, thanks. And ___?", indice: "toi", reponses: ["you"] },
    { type: "ecoute", audio: "Not bad, thanks.", traduction: "Pas mal, merci.", options: ["Not bad, thanks.", "Not very well.", "Nice to meet you."], reponse: "Not bad, thanks." },
    { type: "qcm", consigne: "Vous rencontrez quelqu'un pour la première fois. Il dit : « Nice to meet you. » Vous répondez :", question: "Nice to meet you.", options: ["Nice to meet you too.", "I'm fine, thanks.", "Good night."], reponse: "Nice to meet you too." },
    { type: "ordre", question: "Comment vas-tu aujourd'hui ?", mots: ["How", "are", "you", "today?"], reponses: ["How are you today?"] },
    { type: "traduction", sens: "en-fr", question: "I'm not very well.", reponses: ["Je ne vais pas très bien. / Je ne vais pas bien. / Ça ne va pas très bien."] },
    { type: "dictee", audio: "How are you?", traduction: "Comment vas-tu ? / Comment allez-vous ? / Comment ça va ?", reponses: ["How are you?"] },
    { type: "traduction", sens: "fr-en", question: "Je suis Tom. Enchanté.", reponses: ["I'm Tom. Nice to meet you. / I am Tom. Nice to meet you."] },
    { type: "trous", question: "Nice to meet you ___.", indice: "aussi", reponses: ["too"], explication: "« too » (aussi) se place à la fin de la phrase." },
    { type: "traduction", sens: "fr-en", question: "Salut, Anna ! Comment vas-tu ?", reponses: ["Hi, Anna! How are you? / Hello, Anna! How are you?"] },
    { type: "dictee", audio: "I'm very well, thank you.", traduction: "Je vais très bien, merci.", reponses: ["I'm very well, thank you. / I am very well, thank you."] },
    { type: "traduction", sens: "en-fr", question: "Good morning! How are you today?", reponses: ["Bonjour ! Comment vas-tu aujourd'hui ? / Bonjour ! Comment allez-vous aujourd'hui ? / Bonjour ! Comment ça va aujourd'hui ?"] },
  ],
});
