Cours.lecon("italien", {
  id: "c2-u04-l03",
  titre: "L'accent : ancora ou ancora ?",
  objectifs: ["Placer l'accent tonique", "Distinguer des paires", "Écrire l'accent quand il le faut"],
  vocabulaire: [
    { id: "it.ancora", en: "ancora", fr: "encore / ancre", note: "Àncora, accent au début = ancre.", exemple: { en: "Ne voglio ancora.", fr: "J'en veux encore." } },
    { id: "it.il-principe", en: "il principe", fr: "le prince", note: "Princìpi = principes.", exemple: { en: "I principi vivono nel castello.", fr: "Les princes vivent dans le château." } },
    { id: "it.subito-c2-u04-l03", en: "subito", fr: "tout de suite / subi", note: "Sùbito = tout de suite ; subìto = subi.", exemple: { en: "Vengo subito.", fr: "J'arrive tout de suite." } },
    { id: "it.capitare", en: "capitare", fr: "arriver, se produire", exemple: { en: "Sono cose che capitano.", fr: "Ce sont des choses qui arrivent." } },
    { id: "it.la-virtu", en: "la virtù", fr: "la vertu", exemple: { en: "La pazienza è una virtù.", fr: "La patience est une vertu." } },
    { id: "it.l-accento", en: "l'accento", fr: "l'accent", exemple: { en: "Dove cade l'accento?", fr: "Où tombe l'accent ?" } },
  ],
  grammaire: `## Il déplace le sens
| Début | Milieu | Fin |
|---|---|---|
| *àncora* ancre | *ancòra* encore | |
| *prìncipi* princes | *princìpi* principes | |
| *sùbito* tout de suite | *subìto* subi | |
| *càpito* j'arrive (par hasard) | *capìto* compris | *capitò* il arriva |

## Où tombe-t-il ?
- le plus souvent, l'**avant-dernière** : *amìco*
- parfois l'antépénultième : *tàvolo, mùsica, àbitano, telèfono*
- encore plus tôt à la 3ᵉ personne du pluriel : *telèfonano, desìderano*

## À l'écrit
Obligatoire seulement sur la **dernière** syllabe : *città, perché, più, virtù*. Ailleurs, on ne l'écrit que pour lever un doute.

- **é** aigu : *perché, né, sé, ventitré*
- **è** grave : *è, cioè, caffè, tè*

## Les petits mots
*è / e, dà / da, sì / si, là / la, né / ne, sé / se* : l'accent les distingue. Mais *qui, qua, su, fa, sto* n'en prennent **pas**.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« perché » s'écrit avec", options: ["é", "è", "e"], reponse: "é" },
    { type: "paires", paires: [["ancora", "encore / ancre"], ["il principe", "le prince"], ["subito", "tout de suite / subi"], ["capitare", "arriver, se produire"], ["la virtù", "la vertu"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« princìpi »", options: ["principes", "princes", "débuts de mois"], reponse: "principes" },
    { type: "ordre", question: "J'en veux encore.", mots: ["Ne", "voglio", "ancora."], reponses: ["Ne voglio ancora."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« àbitano » : l'accent tombe sur", options: ["a", "bi", "ta"], reponse: "a" },
    { type: "dictee", audio: "I principi vivono nel castello.", traduction: "Les princes vivent dans le château.", reponses: ["I principi vivono nel castello."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Sans accent écrit :", options: ["qua", "là", "città"], reponse: "qua" },
    { type: "ecoute", audio: "Sono cose che capitano.", traduction: "Ce sont des choses qui arrivent.", options: ["Sono cose che capitano.", "La pazienza è una virtù.", "Dove cade l'accento?"], reponse: "Sono cose che capitano." },
    { type: "traduction", sens: "fr-en", question: "J'en veux encore.", reponses: ["Ne voglio ancora."] },
    { type: "ordre", question: "Où tombe l'accent ?", mots: ["Dove", "cade", "l'accento?"], reponses: ["Dove cade l'accento?"] },
    { type: "dictee", audio: "La pazienza è una virtù.", traduction: "La patience est une vertu.", reponses: ["La pazienza è una virtù."] },
  ],
});
