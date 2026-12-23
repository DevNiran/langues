Cours.lecon("anglais", {
  id: "c1-u02-l01",
  titre: "I think so, the red one : ne pas répéter",
  objectifs: ["Éviter les répétitions", "Répondre avec so et not", "Utiliser one, to, do so"],
  vocabulaire: [
    { id: "en.i-think-so", en: "I think so", fr: "je pense que oui", exemple: { en: "Is he coming? I think so.", fr: "Il vient ? Je pense que oui." } },
    { id: "en.i-hope-not", en: "I hope not", fr: "j'espère que non", exemple: { en: "Is it broken? I hope not.", fr: "C'est cassé ? J'espère que non." } },
    { id: "en.the-former-the-latter", en: "the former… the latter", fr: "le premier… le second", exemple: { en: "I prefer the latter to the former.", fr: "Je préfère le second au premier." } },
    { id: "en.one-c1-u02-l01", en: "one", fr: "celui / un (pour remplacer)", exemple: { en: "I'll take the red one, please.", fr: "Je prends le rouge, s'il vous plaît." } },
    { id: "en.if-so", en: "if so", fr: "si oui", exemple: { en: "Are you free? If so, call me.", fr: "Es-tu libre ? Si oui, appelle-moi." } },
    { id: "en.do-so", en: "do so", fr: "le faire", note: "Soutenu.", exemple: { en: "He asked me to sign and I did so.", fr: "Il m'a demandé de signer et je l'ai fait." } },
  ],
  grammaire: `## Cinq façons de ne pas répéter
| Procédé | Exemple |
|---|---|
| auxiliaire seul | *She can swim but I **can't**.* |
| to seul | *You can come if you want **to**.* |
| so / not | *Is it true? — I'm afraid **so**.* |
| one / ones | *the red **one**, the big **ones*** |
| do so | *He asked me to sign and I **did so**.* |

## So et not après un verbe d'opinion
| Oui | Non |
|---|---|
| *I think **so**.* | *I **don't** think **so**.* |
| *I hope **so**.* | *I hope **not**.* |
| *I'm afraid **so**.* | *I'm afraid **not**.* |

## Tomber le verbe
- *Tom ordered fish and Anna **chicken**.* — « ordered » n'est pas répété
- *Ready? Seen my keys?* — à l'oral, sujet et auxiliaire disparaissent

## Le premier, le second
*the former* et *the latter* : seulement pour **deux** éléments, à l'écrit.`,
  exercices: [
    { type: "trous", question: "« Is it going to rain? » « I hope ___. »", indice: "que non", reponses: ["not"] },
    { type: "paires", paires: [["I think so", "je pense que oui"], ["I hope not", "j'espère que non"], ["the former… the latter", "le premier… le second"], ["one", "celui / un (pour remplacer)"], ["if so", "si oui"]] },
    { type: "trous", question: "You can come if you want ___.", indice: "(petit mot seul)", reponses: ["to"] },
    { type: "ordre", question: "Il vient ? Je pense que oui.", mots: ["Is", "he", "coming?", "I", "think", "so."], reponses: ["Is he coming? I think so."] },
    { type: "trous", question: "I don't like the blue car, I prefer the red ___.", indice: "celle", reponses: ["one"] },
    { type: "dictee", audio: "Is it broken? I hope not.", traduction: "C'est cassé ? J'espère que non.", reponses: ["Is it broken? I hope not."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je pense que oui. »", options: ["I think so.", "I think yes that.", "I think it so."], reponse: "I think so." },
    { type: "ecoute", audio: "I prefer the latter to the former.", traduction: "Je préfère le second au premier.", options: ["I prefer the latter to the former.", "I'll take the red one, please.", "Are you free? If so, call me."], reponse: "I prefer the latter to the former." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« the latter » désigne", options: ["le second des deux", "le premier des deux", "la lettre"], reponse: "le second des deux" },
    { type: "ordre", question: "Il m'a demandé de signer et je l'ai fait.", mots: ["He", "asked", "me", "to", "sign", "and", "I", "did", "so."], reponses: ["He asked me to sign and I did so."] },
    { type: "dictee", audio: "Are you free? If so, call me.", traduction: "Es-tu libre ? Si oui, appelle-moi.", reponses: ["Are you free? If so, call me."] },
  ],
});
