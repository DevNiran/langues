Cours.lecon("anglais", {
  id: "a2-u08-l01",
  titre: "Because, so, to : la cause et le but",
  objectifs: ["Expliquer une cause", "Donner une conséquence", "Exprimer un but"],
  vocabulaire: [
    { id: "en.because-of", en: "because of", fr: "à cause de", note: "+ nom ; because + phrase.", exemple: { en: "We stayed home because of the rain.", fr: "Nous sommes restés à cause de la pluie." } },
    { id: "en.so", en: "so", fr: "donc / alors", exemple: { en: "I was tired, so I left.", fr: "J'étais fatigué, alors je suis parti." } },
    { id: "en.so-that", en: "so that", fr: "pour que", exemple: { en: "Speak louder so that everyone can hear.", fr: "Parle plus fort pour que tout le monde entende." } },
    { id: "en.in-order-to", en: "in order to", fr: "afin de", note: "Plus soutenu que « to » seul.", exemple: { en: "He left early in order to rest.", fr: "Il est parti tôt afin de se reposer." } },
    { id: "en.the-reason", en: "the reason", fr: "la raison", exemple: { en: "What's the reason for this delay?", fr: "Quelle est la raison de ce retard ?" } },
    { id: "en.that-s-why", en: "that's why", fr: "c'est pourquoi / voilà pourquoi", exemple: { en: "That's why I called you.", fr: "Voilà pourquoi je t'ai appelé." } },
  ],
  grammaire: `## La cause
- **because** + phrase : *because it was raining*
- **because of** + nom : *because of the rain*
- **thanks to** + nom : *thanks to you* — grâce à toi

## La conséquence
- **so** = donc : *It was raining, **so** we stayed.*
- **that's why** : *It was raining. **That's why** we stayed.*

## Le but : to
| Français | Anglais |
|---|---|
| pour + verbe | ***to*** + verbe : *I called **to** ask you something.* |
| afin de (soutenu) | ***in order to*** + verbe |
| pour que | ***so that*** + phrase |

Jamais « for to ask ». *For* + nom seulement : *It's **for** you.*

## Pour ne pas
*in order **not to** be late* ; *so that you **don't** forget*

## So : deux métiers
*so* = donc (*so I left*) ; *so* = tellement (*so tired*)`,
  exercices: [
    { type: "trous", question: "We stayed home because ___ the rain.", indice: "(petit mot)", reponses: ["of"] },
    { type: "paires", paires: [["because of", "à cause de"], ["so", "donc / alors"], ["so that", "pour que"], ["in order to", "afin de"], ["the reason", "la raison"]] },
    { type: "trous", question: "I was tired, ___ I left.", indice: "donc", reponses: ["so"] },
    { type: "ordre", question: "Nous sommes restés à cause de la pluie.", mots: ["We", "stayed", "home", "because", "of", "the", "rain."], reponses: ["We stayed home because of the rain."] },
    { type: "traduction", sens: "fr-en", question: "J'ai appelé pour te demander quelque chose.", reponses: ["I called to ask you something. / I called you to ask you something. / I phoned to ask you something."] },
    { type: "dictee", audio: "I was tired, so I left.", traduction: "J'étais fatigué, alors je suis parti.", reponses: ["I was tired, so I left."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Parle plus fort pour que j'entende. »", options: ["Speak louder so that I can hear.", "Speak louder for I hear.", "Speak louder to I hear."], reponse: "Speak louder so that I can hear." },
    { type: "ecoute", audio: "Speak louder so that everyone can hear.", traduction: "Parle plus fort pour que tout le monde entende.", options: ["Speak louder so that everyone can hear.", "He left early in order to rest.", "What's the reason for this delay?"], reponse: "Speak louder so that everyone can hear." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« because » est suivi", options: ["d'une phrase", "d'un nom seul", "de of et d'une phrase"], reponse: "d'une phrase" },
    { type: "ordre", question: "Voilà pourquoi je t'ai appelé.", mots: ["That's", "why", "I", "called", "you."], reponses: ["That's why I called you."] },
    { type: "dictee", audio: "What's the reason for this delay?", traduction: "Quelle est la raison de ce retard ?", reponses: ["What's the reason for this delay? / What is the reason for this delay?"] },
  ],
});
