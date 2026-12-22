Cours.lecon("neerlandais", {
  id: "a1-u04-l01",
  titre: "Ik heb een broer",
  objectifs: ["Conjuguer hebben", "Dire ce qu'on possède", "Dire qu'on a faim, soif, besoin"],
  vocabulaire: [
    { id: "nl.ik-heb", en: "ik heb", fr: "j'ai", exemple: { en: "Ik heb een broer.", fr: "J'ai un frère." } },
    { id: "nl.heb-je", en: "heb je", fr: "as-tu", exemple: { en: "Heb je even tijd?", fr: "Tu as un petit moment ?" } },
    { id: "nl.hij-heeft", en: "hij heeft", fr: "il a", exemple: { en: "Hij heeft een grote hond.", fr: "Il a un grand chien." } },
    { id: "nl.honger", en: "honger", fr: "faim", exemple: { en: "Ik heb honger en dorst.", fr: "J'ai faim et soif." } },
    { id: "nl.nodig-hebben", en: "nodig hebben", fr: "avoir besoin de", exemple: { en: "Ik heb een dokter nodig.", fr: "J'ai besoin d'un médecin." } },
    { id: "nl.de-sleutel", en: "de sleutel", fr: "la clé", exemple: { en: "Heb jij de sleutel?", fr: "Tu as la clé ?" } },
  ],
  grammaire: `## Hebben
| | |
|---|---|
| ik | *heb* |
| jij / je | *hebt* |
| u | *hebt / heeft* |
| hij, zij, het | *heeft* |
| wij, jullie, zij | *hebben* |

Question : ***Heb** je…?* (sans -t)

## Avoir faim, froid…
| Français | Néerlandais |
|---|---|
| j'ai faim | *ik **heb** honger* |
| j'ai froid | *ik **heb** het koud* |
| j'ai raison | *ik **heb** gelijk* |
| j'ai 20 ans | *ik **ben** 20* |

## Bonne nouvelle
Pas de cas ! *de hond* ne change jamais, sujet ou complément.`,
  exercices: [
    { type: "trous", question: "Ik ___ een broer.", indice: "ai", reponses: ["heb"] },
    { type: "paires", paires: [["ik heb", "j'ai"], ["heb je", "as-tu"], ["hij heeft", "il a"], ["honger", "faim"], ["nodig hebben", "avoir besoin de"]] },
    { type: "trous", question: "Zij (elle) ___ een kat.", indice: "a", reponses: ["heeft"] },
    { type: "ordre", question: "J'ai un frère.", mots: ["Ik", "heb", "een", "broer."], reponses: ["Ik heb een broer."] },
    { type: "trous", question: "Wij ___ tijd.", indice: "avons", reponses: ["hebben"] },
    { type: "dictee", audio: "Heb je even tijd?", traduction: "Tu as un petit moment ?", reponses: ["Heb je even tijd?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai faim.", reponses: ["Ik heb honger."] },
    { type: "ecoute", audio: "Hij heeft een grote hond.", traduction: "Il a un grand chien.", options: ["Hij heeft een grote hond.", "Ik heb honger en dorst.", "Ik heb een dokter nodig."], reponse: "Hij heeft een grote hond." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu as raison. »", options: ["Je hebt gelijk.", "Je bent gelijk.", "Je heeft gelijk."], reponse: "Je hebt gelijk." },
    { type: "ordre", question: "Tu as la clé ?", mots: ["Heb", "jij", "de", "sleutel?"], reponses: ["Heb jij de sleutel?"] },
    { type: "dictee", audio: "Ik heb een dokter nodig.", traduction: "J'ai besoin d'un médecin.", reponses: ["Ik heb een dokter nodig."] },
  ],
});
