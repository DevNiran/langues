Cours.lecon("neerlandais", {
  id: "a2-u02-l01",
  titre: "L'imparfait",
  objectifs: ["Former l'imparfait", "Décrire et raconter", "Choisir entre imparfait et parfait"],
  vocabulaire: [
    { id: "nl.ik-was", en: "ik was", fr: "j'étais", exemple: { en: "Ik was gisteren ziek.", fr: "J'étais malade hier." } },
    { id: "nl.ik-had", en: "ik had", fr: "j'avais", exemple: { en: "We hadden geen tijd.", fr: "Nous n'avions pas le temps." } },
    { id: "nl.hij-werkte", en: "hij werkte", fr: "il travaillait", exemple: { en: "Hij werkte in een fabriek.", fr: "Il travaillait dans une usine." } },
    { id: "nl.ik-kon", en: "ik kon", fr: "je pouvais", exemple: { en: "Ik kon niet slapen.", fr: "Je ne pouvais pas dormir." } },
    { id: "nl.vroeger", en: "vroeger", fr: "autrefois / avant", exemple: { en: "Vroeger woonden we in Gent.", fr: "Autrefois, nous habitions à Gand." } },
    { id: "nl.er-was-eens", en: "er was eens", fr: "il était une fois", exemple: { en: "Er was eens een prinses.", fr: "Il était une fois une princesse." } },
  ],
  grammaire: `## Réguliers : -te(n) ou -de(n)
Même règle **'t kofschip** :
| | werken | wonen |
|---|---|---|
| ik, jij, hij | *werk**te*** | *woon**de*** |
| wij, jullie, zij | *werk**ten*** | *woon**den*** |

## Irréguliers fréquents
| Verbe | Singulier | Pluriel |
|---|---|---|
| zijn | *was* | *waren* |
| hebben | *had* | *hadden* |
| gaan | *ging* | *gingen* |
| komen | *kwam* | *kwamen* |
| kunnen | *kon* | *konden* |
| moeten | *moest* | *moesten* |
| willen | *wilde / wou* | *wilden* |
| zien | *zag* | *zagen* |

## Quel passé ?
- fait isolé, vu d'aujourd'hui : **parfait** — *Ik heb Tim gezien.*
- description, habitude, suite du récit : **imparfait** — *Het regende en we **waren** moe.*`,
  exercices: [
    { type: "trous", question: "Ik ___ gisteren ziek.", indice: "étais", reponses: ["was"] },
    { type: "paires", paires: [["ik was", "j'étais"], ["ik had", "j'avais"], ["hij werkte", "il travaillait"], ["ik kon", "je pouvais"], ["vroeger", "autrefois / avant"]] },
    { type: "trous", question: "Hij ___ (werken) hier.", indice: "travaillait", reponses: ["werkte"] },
    { type: "ordre", question: "J'étais malade hier.", mots: ["Ik", "was", "gisteren", "ziek."], reponses: ["Ik was gisteren ziek."] },
    { type: "trous", question: "Wij ___ (wonen) in Gent.", indice: "habitions", reponses: ["woonden"] },
    { type: "dictee", audio: "We hadden geen tijd.", traduction: "Nous n'avions pas le temps.", reponses: ["We hadden geen tijd."] },
    { type: "traduction", sens: "fr-en", question: "Nous n'avions pas le temps.", reponses: ["We hadden geen tijd. / Wij hadden geen tijd."] },
    { type: "ecoute", audio: "Hij werkte in een fabriek.", traduction: "Il travaillait dans une usine.", options: ["Hij werkte in een fabriek.", "Ik kon niet slapen.", "Vroeger woonden we in Gent."], reponse: "Hij werkte in een fabriek." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ils vinrent »", options: ["zij kwamen", "zij komden", "zij kwammen"], reponse: "zij kwamen" },
    { type: "ordre", question: "Il était une fois une princesse.", mots: ["Er", "was", "eens", "een", "prinses."], reponses: ["Er was eens een prinses."] },
    { type: "dictee", audio: "Vroeger woonden we in Gent.", traduction: "Autrefois, nous habitions à Gand.", reponses: ["Vroeger woonden we in Gent."] },
  ],
});
