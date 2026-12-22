Cours.lecon("italien", {
  id: "a2-u04-l01",
  titre: "Più di, meno di, bellissimo",
  objectifs: ["Comparer deux choses", "Choisir di ou che", "Former le superlatif"],
  vocabulaire: [
    { id: "it.piu-di", en: "più … di", fr: "plus … que", exemple: { en: "Marta è più alta di me.", fr: "Marta est plus grande que moi." } },
    { id: "it.meno-di", en: "meno … di", fr: "moins … que", exemple: { en: "Il treno è meno caro dell'aereo.", fr: "Le train est moins cher que l'avion." } },
    { id: "it.come-a2-u04-l01", en: "come", fr: "comme / aussi … que", exemple: { en: "Sono stanco come te.", fr: "Je suis aussi fatigué que toi." } },
    { id: "it.migliore", en: "migliore", fr: "meilleur", exemple: { en: "Questa pizza è migliore dell'altra.", fr: "Cette pizza est meilleure que l'autre." } },
    { id: "it.bellissimo", en: "bellissimo", fr: "très beau", exemple: { en: "Che posto bellissimo!", fr: "Quel endroit magnifique !" } },
    { id: "it.il-piu", en: "il più", fr: "le plus", exemple: { en: "È il più giovane del gruppo.", fr: "C'est le plus jeune du groupe." } },
  ],
  grammaire: `## Di ou che ?
- ***di*** devant un nom, un pronom : *più alto **di** Paolo, **di** me*
- ***che*** entre deux adjectifs, verbes, quantités : *più bello **che** utile ; più latte **che** caffè*

## Le superlatif
- *la città **più bella del** mondo* — sans deuxième article
- **-issimo** = très : *bello → bellissimo, tardi → tardissimo*

## Irréguliers
| Adjectif | Comparatif |
|---|---|
| buono | *migliore* |
| cattivo | *peggiore* |
| grande | *maggiore* |
| piccolo | *minore* |

Adverbes : *bene → **meglio***, *male → **peggio***`,
  exercices: [
    { type: "trous", question: "Luca è più alto ___ me.", indice: "que", reponses: ["di"] },
    { type: "paires", paires: [["più … di", "plus … que"], ["meno … di", "moins … que"], ["come", "comme / aussi … que"], ["migliore", "meilleur"], ["bellissimo", "très beau"]] },
    { type: "trous", question: "È più bello ___ utile.", indice: "que", reponses: ["che"] },
    { type: "ordre", question: "Marta est plus grande que moi.", mots: ["Marta", "è", "più", "alta", "di", "me."], reponses: ["Marta è più alta di me."] },
    { type: "traduction", sens: "fr-en", question: "C'est la plus belle ville du monde.", reponses: ["È la città più bella del mondo. / È la più bella città del mondo."] },
    { type: "dictee", audio: "Il treno è meno caro dell'aereo.", traduction: "Le train est moins cher que l'avion.", reponses: ["Il treno è meno caro dell'aereo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« très gentil »", options: ["gentilissimo", "gentilmente", "più gentile"], reponse: "gentilissimo" },
    { type: "ecoute", audio: "Sono stanco come te.", traduction: "Je suis aussi fatigué que toi.", options: ["Sono stanco come te.", "Questa pizza è migliore dell'altra.", "Che posto bellissimo!"], reponse: "Sono stanco come te." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je vais mieux. »", options: ["Sto meglio.", "Sto migliore.", "Sono migliore."], reponse: "Sto meglio." },
    { type: "ordre", question: "C'est le plus jeune du groupe.", mots: ["È", "il", "più", "giovane", "del", "gruppo."], reponses: ["È il più giovane del gruppo."] },
    { type: "dictee", audio: "Che posto bellissimo!", traduction: "Quel endroit magnifique !", reponses: ["Che posto bellissimo!"] },
  ],
});
