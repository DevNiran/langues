Cours.lecon("neerlandais", {
  id: "a1-u08-l01",
  titre: "Kunnen, moeten, willen",
  objectifs: ["Conjuguer les modaux", "Placer l'infinitif à la fin", "Demander la permission"],
  vocabulaire: [
    { id: "nl.kunnen", en: "kunnen", fr: "pouvoir / savoir faire", exemple: { en: "Ik kan goed zwemmen.", fr: "Je sais bien nager." } },
    { id: "nl.moeten", en: "moeten", fr: "devoir", exemple: { en: "Ik moet nu gaan.", fr: "Je dois partir maintenant." } },
    { id: "nl.willen", en: "willen", fr: "vouloir", exemple: { en: "Zij wil arts worden.", fr: "Elle veut devenir médecin." } },
    { id: "nl.mogen", en: "mogen", fr: "avoir le droit de", exemple: { en: "Mag ik hier zitten?", fr: "Puis-je m'asseoir ici ?" } },
    { id: "nl.hoeven", en: "hoeven", fr: "être obligé (avec négation)", exemple: { en: "Je hoeft niet te komen.", fr: "Tu n'es pas obligé de venir." } },
    { id: "nl.helpen", en: "helpen", fr: "aider", exemple: { en: "Kun je me helpen?", fr: "Peux-tu m'aider ?" } },
  ],
  grammaire: `## Les formes
| | kunnen | moeten | willen | mogen |
|---|---|---|---|---|
| ik | *kan* | *moet* | *wil* | *mag* |
| jij | *kunt / kan* | *moet* | *wilt / wil* | *mag* |
| hij, zij | *kan* | *moet* | *wil* | *mag* |
| wij, jullie, zij | *kunnen* | *moeten* | *willen* | *mogen* |

## L'infinitif à la fin
*Ik **moet** vandaag lang **werken**.*

## Deux « ne pas devoir »
| Néerlandais | Français |
|---|---|
| *Je **hoeft niet te** komen.* | Tu n'es pas obligé. |
| *Je **mag niet** komen.* | Tu n'as pas le droit. |

## Politesse
***Zou** ik een glas water mogen?* — Pourrais-je avoir un verre d'eau ?`,
  exercices: [
    { type: "trous", question: "Ik ___ (moeten) gaan.", indice: "dois", reponses: ["moet"] },
    { type: "paires", paires: [["kunnen", "pouvoir / savoir faire"], ["moeten", "devoir"], ["willen", "vouloir"], ["mogen", "avoir le droit de"], ["hoeven", "être obligé (avec négation)"]] },
    { type: "trous", question: "Hij ___ (kunnen) zwemmen.", indice: "sait", reponses: ["kan"] },
    { type: "ordre", question: "Je sais bien nager.", mots: ["Ik", "kan", "goed", "zwemmen."], reponses: ["Ik kan goed zwemmen."] },
    { type: "trous", question: "Wij ___ (willen) eten.", indice: "voulons", reponses: ["willen"] },
    { type: "dictee", audio: "Ik moet nu gaan.", traduction: "Je dois partir maintenant.", reponses: ["Ik moet nu gaan."] },
    { type: "traduction", sens: "fr-en", question: "Peux-tu m'aider ?", reponses: ["Kun je me helpen? / Kan je me helpen? / Kun je mij helpen?"] },
    { type: "ecoute", audio: "Zij wil arts worden.", traduction: "Elle veut devenir médecin.", options: ["Zij wil arts worden.", "Mag ik hier zitten?", "Je hoeft niet te komen."], reponse: "Zij wil arts worden." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'as pas le droit de fumer ici. »", options: ["Je mag hier niet roken.", "Je hoeft hier niet te roken.", "Je wilt hier niet roken."], reponse: "Je mag hier niet roken." },
    { type: "ordre", question: "Peux-tu m'aider ?", mots: ["Kun", "je", "me", "helpen?"], reponses: ["Kun je me helpen?"] },
    { type: "dictee", audio: "Je hoeft niet te komen.", traduction: "Tu n'es pas obligé de venir.", reponses: ["Je hoeft niet te komen."] },
  ],
});
