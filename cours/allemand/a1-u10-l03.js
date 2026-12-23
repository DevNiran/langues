Cours.lecon("allemand", {
  id: "a1-u10-l03",
  titre: "Nach, zu, bei : aller chez, aller à",
  objectifs: ["Choisir nach ou zu", "Dire chez quelqu'un", "Distinguer nach Hause et zu Hause"],
  vocabulaire: [
    { id: "de.zu", en: "zu", fr: "vers / chez", exemple: { en: "Ich gehe zum Arzt.", fr: "Je vais chez le médecin." } },
    { id: "de.bei", en: "bei", fr: "chez", exemple: { en: "Sie wohnt bei ihren Eltern.", fr: "Elle habite chez ses parents." } },
    { id: "de.nach", en: "nach", fr: "à (ville, pays) / après", exemple: { en: "Der Zug fährt nach München.", fr: "Le train va à Munich." } },
    { id: "de.zu-fu", en: "zu Fuß", fr: "à pied", exemple: { en: "Wir gehen zu Fuß.", fr: "Nous y allons à pied." } },
    { id: "de.nach-hause", en: "nach Hause", fr: "à la maison (j'y vais)", exemple: { en: "Ich gehe jetzt nach Hause.", fr: "Je rentre à la maison maintenant." } },
    { id: "de.zu-hause", en: "zu Hause", fr: "à la maison (j'y suis)", exemple: { en: "Bist du heute zu Hause?", fr: "Es-tu à la maison aujourd'hui ?" } },
  ],
  grammaire: `## Où allez-vous ?
| Destination | Mot | Exemple |
|---|---|---|
| ville, pays sans article | ***nach*** | *nach Berlin, nach Italien* |
| pays avec article | ***in*** | *in die Schweiz* |
| personne, commerce, lieu précis | ***zu*** | *zum Arzt, zur Post* |

## Chez
| J'y vais | J'y suis |
|---|---|
| ***zum** Arzt* | ***beim** Arzt* |
| ***zu** Anna* | ***bei** Anna* |

## La maison, à part
*Ich gehe **nach** Hause.* (j'y vais) / *Ich bin **zu** Hause.* (j'y suis)

## Les contractions
*zu dem = **zum**, zu der = **zur**, bei dem = **beim**, von dem = **vom***`,
  exercices: [
    { type: "trous", question: "Ich gehe ___ Arzt.", indice: "chez le", reponses: ["zum"] },
    { type: "paires", paires: [["zu", "vers / chez"], ["bei", "chez"], ["nach", "à (ville, pays) / après"], ["zu Fuß", "à pied"], ["nach Hause", "à la maison (j'y vais)"]] },
    { type: "trous", question: "Wir fahren ___ Italien.", indice: "en", reponses: ["nach"] },
    { type: "ordre", question: "Je vais chez le médecin.", mots: ["Ich", "gehe", "zum", "Arzt."], reponses: ["Ich gehe zum Arzt."] },
    { type: "trous", question: "Ich bin ___ Anna.", indice: "chez", reponses: ["bei"] },
    { type: "dictee", audio: "Sie wohnt bei ihren Eltern.", traduction: "Elle habite chez ses parents.", reponses: ["Sie wohnt bei ihren Eltern."] },
    { type: "traduction", sens: "fr-en", question: "Nous y allons à pied.", reponses: ["Wir gehen zu Fuß."] },
    { type: "ecoute", audio: "Der Zug fährt nach München.", traduction: "Le train va à Munich.", options: ["Der Zug fährt nach München.", "Wir gehen zu Fuß.", "Ich gehe jetzt nach Hause."], reponse: "Der Zug fährt nach München." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis à la maison. »", options: ["Ich bin zu Hause.", "Ich bin nach Hause.", "Ich bin in Hause."], reponse: "Ich bin zu Hause." },
    { type: "ordre", question: "Es-tu à la maison aujourd'hui ?", mots: ["Bist", "du", "heute", "zu", "Hause?"], reponses: ["Bist du heute zu Hause?"] },
    { type: "dictee", audio: "Ich gehe jetzt nach Hause.", traduction: "Je rentre à la maison maintenant.", reponses: ["Ich gehe jetzt nach Hause."] },
  ],
});
