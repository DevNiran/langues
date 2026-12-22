Cours.lecon("anglais", {
  id: "c1-u01-l02",
  titre: "What I need is… : mettre en relief",
  objectifs: ["Insister sur un élément", "Construire les phrases clivées", "Renforcer avec do"],
  vocabulaire: [
    { id: "en.what-i-need-is", en: "what I need is", fr: "ce qu'il me faut, c'est", exemple: { en: "What I need is a holiday.", fr: "Ce qu'il me faut, c'est des vacances." } },
    { id: "en.it-was-who", en: "it was… who", fr: "c'est… qui", exemple: { en: "It was Tom who called me.", fr: "C'est Tom qui m'a appelé." } },
    { id: "en.all-i-want-is", en: "all I want is", fr: "tout ce que je veux, c'est", exemple: { en: "All I want is some peace.", fr: "Tout ce que je veux, c'est un peu de paix." } },
    { id: "en.the-reason-why", en: "the reason why", fr: "la raison pour laquelle", exemple: { en: "The reason why I left is simple.", fr: "La raison pour laquelle je suis parti est simple." } },
    { id: "en.i-do-like", en: "I do like", fr: "j'aime vraiment (insistance)", exemple: { en: "I do like your new haircut.", fr: "J'aime vraiment ta nouvelle coupe." } },
    { id: "en.the-thing-is", en: "the thing is", fr: "le truc, c'est que", exemple: { en: "The thing is, I have no money.", fr: "Le truc, c'est que je n'ai pas d'argent." } },
    { id: "en.the-very", en: "the very", fr: "précisément / même", exemple: { en: "This is the very book I wanted.", fr: "C'est précisément le livre que je voulais." } },
    { id: "en.matter", en: "matter", fr: "importer / compter", exemple: { en: "What matters is your health.", fr: "Ce qui compte, c'est ta santé." } },
  ],
  grammaire: `## Pourquoi « découper » la phrase ?
Le français dit facilement « c'est… que ». L'anglais aussi, mais il préfère souvent **accentuer à la voix** : *TOM called me.*

## Les structures
| Structure | Exemple |
|---|---|
| It is / was… who / that | *It was **in Rome** that we met.* |
| What… is / was | *What I love is **the silence**.* |
| All… is | *All I did was **ask**.* |
| The thing / reason / place… | *The reason I called is **this**.* |

Le verbe reste au **singulier** après *it* : *It **was** my parents who paid.*

## Do, does, did pour insister
- *I **do** understand!* — Mais si, je comprends !
- *She **did** call you.* — Elle t'a bel et bien appelé.

## Ce qui, ce que
*what* sans antécédent : ***What** you say is true.* — **Ce que** tu dis est vrai.`,
  exercices: [
    { type: "trous", question: "___ I need is a holiday.", indice: "ce qu'il me faut", reponses: ["What / All"] },
    { type: "paires", paires: [["what I need is", "ce qu'il me faut, c'est"], ["it was… who", "c'est… qui"], ["all I want is", "tout ce que je veux, c'est"], ["the reason why", "la raison pour laquelle"], ["I do like", "j'aime vraiment (insistance)"]] },
    { type: "trous", question: "It was Tom ___ called me.", indice: "qui", reponses: ["who / that"] },
    { type: "ordre", question: "Ce qu'il me faut, c'est des vacances.", mots: ["What", "I", "need", "is", "a", "holiday."], reponses: ["What I need is a holiday."] },
    { type: "trous", question: "I ___ understand, I promise! (insistance)", indice: "auxiliaire", reponses: ["do"] },
    { type: "dictee", audio: "It was Tom who called me.", traduction: "C'est Tom qui m'a appelé.", reponses: ["It was Tom who called me."] },
    { type: "traduction", sens: "fr-en", question: "Ce qui compte, c'est ta santé.", reponses: ["What matters is your health."] },
    { type: "ecoute", audio: "All I want is some peace.", traduction: "Tout ce que je veux, c'est un peu de paix.", options: ["All I want is some peace.", "The reason why I left is simple.", "I do like your new haircut."], reponse: "All I want is some peace." },
    { type: "traduction", sens: "fr-en", question: "C'est à Rome que nous nous sommes rencontrés.", reponses: ["It was in Rome that we met. / It was in Rome we met."] },
    { type: "ordre", question: "Ce qui compte, c'est ta santé.", mots: ["What", "matters", "is", "your", "health."], reponses: ["What matters is your health."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ce que tu dis est vrai. »", options: ["What you say is true.", "That you say is true.", "This what you say is true."], reponse: "What you say is true." },
    { type: "dictee", audio: "This is the very book I wanted.", traduction: "C'est précisément le livre que je voulais.", reponses: ["This is the very book I wanted."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mais si, elle t'a appelé ! »", options: ["She did call you!", "She does called you!", "She called do you!"], reponse: "She did call you!" },
  ],
});
