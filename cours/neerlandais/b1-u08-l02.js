Cours.lecon("neerlandais", {
  id: "b1-u08-l02",
  titre: "Beginnen te, blijven, hoeven : avec ou sans te",
  objectifs: ["Savoir quand mettre te", "Dire « commencer à », « continuer à »", "Dire « ne pas avoir besoin de »"],
  vocabulaire: [
    { id: "nl.beginnen-te", en: "beginnen te", fr: "commencer à", exemple: { en: "Het begint te regenen.", fr: "Il commence à pleuvoir." } },
    { id: "nl.blijven-slapen", en: "blijven slapen", fr: "rester dormir", exemple: { en: "Je mag vannacht blijven slapen.", fr: "Tu peux rester dormir cette nuit." } },
    { id: "nl.niet-hoeven-te", en: "niet hoeven te", fr: "ne pas avoir besoin de", exemple: { en: "Je hoeft niet te wachten.", fr: "Tu n'as pas besoin d'attendre." } },
    { id: "nl.durven", en: "durven", fr: "oser", exemple: { en: "Ik durf het niet te vragen.", fr: "Je n'ose pas le demander." } },
    { id: "nl.stoppen-met", en: "stoppen met", fr: "arrêter de", exemple: { en: "Hij is gestopt met roken.", fr: "Il a arrêté de fumer." } },
    { id: "nl.doorgaan-met", en: "doorgaan met", fr: "continuer à", exemple: { en: "Ga maar door met lezen.", fr: "Continue donc à lire." } },
  ],
  grammaire: `## Avec ou sans te
| Sans te | Avec te |
|---|---|
| *kunnen, moeten, willen, mogen, zullen* | *beginnen, proberen, hoeven* |
| *gaan, komen, blijven, laten* | *vergeten, durven, beloven* |
| *zien, horen* | *zitten, staan, liggen, lopen* |

*Ik **ga** slapen.* — *Ik **probeer te** slapen.*

## Commencer, continuer, arrêter
| Français | Néerlandais |
|---|---|
| commencer à | *beginnen **te** / beginnen **met*** |
| continuer à | *blijven* + infinitif, *doorgaan **met*** |
| arrêter de | *stoppen **met*** |

## Hoeven : seulement avec une négation
- *Je **hoeft** niet **te** wachten.* — Tu n'as pas besoin d'attendre.
- *Je **moet niet** wachten.* — Il ne faut pas attendre.
- *Je **moet** wachten.* — Tu dois attendre.`,
  exercices: [
    { type: "trous", question: "Je hoeft niet ___ wachten.", indice: "(petit mot)", reponses: ["te"] },
    { type: "paires", paires: [["beginnen te", "commencer à"], ["blijven slapen", "rester dormir"], ["niet hoeven te", "ne pas avoir besoin de"], ["durven", "oser"], ["stoppen met", "arrêter de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Ik ga slapen.", "Ik ga te slapen.", "Ik ga om slapen."], reponse: "Ik ga slapen." },
    { type: "ordre", question: "Il commence à pleuvoir.", mots: ["Het", "begint", "te", "regenen."], reponses: ["Het begint te regenen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'as pas besoin de venir. »", options: ["Je hoeft niet te komen.", "Je moet niet komen.", "Je mag niet komen."], reponse: "Je hoeft niet te komen." },
    { type: "dictee", audio: "Je mag vannacht blijven slapen.", traduction: "Tu peux rester dormir cette nuit.", reponses: ["Je mag vannacht blijven slapen."] },
    { type: "traduction", sens: "fr-en", question: "Il commence à pleuvoir.", reponses: ["Het begint te regenen."] },
    { type: "ecoute", audio: "Je hoeft niet te wachten.", traduction: "Tu n'as pas besoin d'attendre.", options: ["Je hoeft niet te wachten.", "Ik durf het niet te vragen.", "Hij is gestopt met roken."], reponse: "Je hoeft niet te wachten." },
    { type: "trous", question: "Hij is gestopt ___ roken.", indice: "de", reponses: ["met"] },
    { type: "ordre", question: "Continue donc à lire.", mots: ["Ga", "maar", "door", "met", "lezen."], reponses: ["Ga maar door met lezen."] },
    { type: "dictee", audio: "Hij is gestopt met roken.", traduction: "Il a arrêté de fumer.", reponses: ["Hij is gestopt met roken."] },
  ],
});
