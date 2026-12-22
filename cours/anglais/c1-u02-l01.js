Cours.lecon("anglais", {
  id: "c1-u02-l01",
  titre: "Dire moins : ellipse et atténuation",
  objectifs: ["Éviter les répétitions", "Adoucir un propos", "Refuser sans blesser"],
  vocabulaire: [
    { id: "en.i-think-so", en: "I think so", fr: "je pense que oui", exemple: { en: "Is he coming? I think so.", fr: "Il vient ? Je pense que oui." } },
    { id: "en.i-hope-not", en: "I hope not", fr: "j'espère que non", exemple: { en: "Is it broken? I hope not.", fr: "C'est cassé ? J'espère que non." } },
    { id: "en.sort-of", en: "sort of", fr: "en quelque sorte / plus ou moins", exemple: { en: "I sort of understand it.", fr: "Je comprends plus ou moins." } },
    { id: "en.tend-to", en: "tend to", fr: "avoir tendance à", exemple: { en: "He tends to arrive late.", fr: "Il a tendance à arriver en retard." } },
    { id: "en.i-m-afraid", en: "I'm afraid", fr: "je crains que / malheureusement", exemple: { en: "I'm afraid we're fully booked.", fr: "Malheureusement, nous sommes complets." } },
    { id: "en.it-seems-that", en: "it seems that", fr: "il semble que", exemple: { en: "It seems that there's a mistake.", fr: "Il semble qu'il y ait une erreur." } },
    { id: "en.the-former-the-latter", en: "the former… the latter", fr: "le premier… le second", exemple: { en: "I prefer the latter to the former.", fr: "Je préfère le second au premier." } },
    { id: "en.slightly", en: "slightly", fr: "légèrement", exemple: { en: "The price is slightly higher.", fr: "Le prix est légèrement plus élevé." } },
  ],
  grammaire: `## Ne pas répéter
| Procédé | Exemple |
|---|---|
| auxiliaire seul | *She can swim but I **can't**.* |
| to seul | *You can come if you want **to**.* |
| so / not | *Is it true? — I'm afraid **so**.* |
| one / ones | *the red **one**, the big **ones*** |
| do so | *He asked me to sign and I **did so**.* |

## Adoucir : le « hedging »
- *It **might** be **a bit** difficult.*
- *I'm **not sure** that's the best idea.* — souvent un non poli
- *You **may want to** check this.* — Vérifie ça !
- *There **seems to be** a problem.*

## La politesse indirecte
- *I was hoping you could help.* — le passé crée une distance polie
- *Would you mind if I opened the window?*

## Ce qu'on dit, ce qu'on pense
*« That's an interesting idea »* signifie parfois : je n'y crois pas du tout.`,
  exercices: [
    { type: "trous", question: "« Is it going to rain? » « I hope ___. »", indice: "que non", reponses: ["not"] },
    { type: "paires", paires: [["I think so", "je pense que oui"], ["I hope not", "j'espère que non"], ["sort of", "en quelque sorte / plus ou moins"], ["tend to", "avoir tendance à"], ["I'm afraid", "je crains que / malheureusement"]] },
    { type: "trous", question: "You can come if you want ___.", indice: "petit mot seul", reponses: ["to"] },
    { type: "ordre", question: "Il vient ? Je pense que oui.", mots: ["Is", "he", "coming?", "I", "think", "so."], reponses: ["Is he coming? I think so."] },
    { type: "trous", question: "I don't like the blue car, I prefer the red ___.", indice: "celle", reponses: ["one"] },
    { type: "dictee", audio: "Is it broken? I hope not.", traduction: "C'est cassé ? J'espère que non.", reponses: ["Is it broken? I hope not."] },
    { type: "traduction", sens: "fr-en", question: "Il semble qu'il y ait une erreur.", reponses: ["It seems that there's a mistake. / It seems there's a mistake. / There seems to be a mistake. / There appears to be a mistake. / It seems that there is a mistake. / It seems there is a mistake."] },
    { type: "ecoute", audio: "I sort of understand it.", traduction: "Je comprends plus ou moins.", options: ["I sort of understand it.", "He tends to arrive late.", "I'm afraid we're fully booked."], reponse: "I sort of understand it." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je pense que oui. »", options: ["I think so.", "I think yes that.", "I think it so."], reponse: "I think so." },
    { type: "ordre", question: "Le prix est légèrement plus élevé.", mots: ["The", "price", "is", "slightly", "higher."], reponses: ["The price is slightly higher."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus diplomatique :", options: ["There may be a slight problem.", "This is wrong.", "You made a mess."], reponse: "There may be a slight problem." },
    { type: "dictee", audio: "I prefer the latter to the former.", traduction: "Je préfère le second au premier.", reponses: ["I prefer the latter to the former."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« the latter » désigne", options: ["le second des deux", "le premier des deux", "la lettre"], reponse: "le second des deux" },
  ],
});
