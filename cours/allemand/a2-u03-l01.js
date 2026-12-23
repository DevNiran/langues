Cours.lecon("allemand", {
  id: "a2-u03-l01",
  titre: "In die Stadt, in der Stadt",
  objectifs: ["Distinguer lieu et direction", "Employer les neuf prépositions mixtes", "Choisir accusatif ou datif"],
  vocabulaire: [
    { id: "de.in-die-stadt", en: "in die Stadt", fr: "en ville (direction)", exemple: { en: "Wir gehen in die Stadt.", fr: "Nous allons en ville." } },
    { id: "de.in-der-stadt", en: "in der Stadt", fr: "en ville (lieu)", exemple: { en: "Wir sind in der Stadt.", fr: "Nous sommes en ville." } },
    { id: "de.wohin", en: "wohin", fr: "où (direction)", exemple: { en: "Wohin fahrt ihr im Sommer?", fr: "Où allez-vous cet été ?" } },
    { id: "de.unter", en: "unter", fr: "sous", exemple: { en: "Die Katze schläft unter dem Bett.", fr: "Le chat dort sous le lit." } },
    { id: "de.vor", en: "vor", fr: "devant / avant", exemple: { en: "Das Auto steht vor dem Haus.", fr: "La voiture est devant la maison." } },
    { id: "de.uber", en: "über", fr: "au-dessus de", exemple: { en: "Die Lampe hängt über dem Tisch.", fr: "La lampe est suspendue au-dessus de la table." } },
  ],
  grammaire: `## Une question, un cas
| Question | Cas | Exemple |
|---|---|---|
| ***Wohin?*** (je change de lieu) | accusatif | *Ich gehe **ins** Kino.* |
| ***Wo?*** (je suis à un endroit) | datif | *Ich bin **im** Kino.* |

## Les neuf
| | | |
|---|---|---|
| *in* dans | *an* au bord de, contre | *auf* sur |
| *über* au-dessus | *unter* sous | *vor* devant |
| *hinter* derrière | *neben* à côté | *zwischen* entre |

## Les contractions
*in das = **ins**, in dem = **im**, an das = **ans**, an dem = **am***

## Bouger sans changer de lieu : datif
*Ich laufe **im** Park.* — Je cours dans le parc (j'y suis déjà). / *Ich laufe **in den** Park.* — J'y entre.`,
  exercices: [
    { type: "trous", question: "Ich gehe ___ Kino. (das)", indice: "au (direction)", reponses: ["ins / in das"] },
    { type: "paires", paires: [["in die Stadt", "en ville (direction)"], ["in der Stadt", "en ville (lieu)"], ["wohin", "où (direction)"], ["unter", "sous"], ["vor", "devant / avant"]] },
    { type: "trous", question: "Ich bin ___ Kino. (das)", indice: "au (lieu)", reponses: ["im / in dem"] },
    { type: "ordre", question: "Nous allons en ville.", mots: ["Wir", "gehen", "in", "die", "Stadt."], reponses: ["Wir gehen in die Stadt."] },
    { type: "trous", question: "Die Katze schläft unter ___ Bett. (das)", indice: "le", reponses: ["dem"] },
    { type: "dictee", audio: "Wir sind in der Stadt.", traduction: "Nous sommes en ville.", reponses: ["Wir sind in der Stadt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Nous allons en ville. »", options: ["Wir gehen in die Stadt.", "Wir gehen in der Stadt.", "Wir gehen im Stadt."], reponse: "Wir gehen in die Stadt." },
    { type: "ecoute", audio: "Wohin fahrt ihr im Sommer?", traduction: "Où allez-vous cet été ?", options: ["Wohin fahrt ihr im Sommer?", "Die Katze schläft unter dem Bett.", "Das Auto steht vor dem Haus."], reponse: "Wohin fahrt ihr im Sommer?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Wohin? » demande", options: ["où l'on va", "où l'on est", "d'où l'on vient"], reponse: "où l'on va" },
    { type: "ordre", question: "La lampe est suspendue au-dessus de la table.", mots: ["Die", "Lampe", "hängt", "über", "dem", "Tisch."], reponses: ["Die Lampe hängt über dem Tisch."] },
    { type: "dictee", audio: "Das Auto steht vor dem Haus.", traduction: "La voiture est devant la maison.", reponses: ["Das Auto steht vor dem Haus."] },
  ],
});
