Cours.lecon("neerlandais", {
  id: "c1-u04-l02",
  titre: "Le rapport : chiffres et synthèse",
  objectifs: ["Présenter des chiffres", "Comparer", "Conclure"],
  vocabulaire: [
    { id: "nl.het-verslag", en: "het verslag", fr: "le compte rendu", exemple: { en: "Het verslag is bijna klaar.", fr: "Le compte rendu est presque prêt." } },
    { id: "nl.stijgen", en: "stijgen", fr: "augmenter, monter", exemple: { en: "De prijzen stijgen met vijf procent.", fr: "Les prix augmentent de cinq pour cent." } },
    { id: "nl.dalen", en: "dalen", fr: "baisser", exemple: { en: "Het aantal klanten daalt.", fr: "Le nombre de clients baisse." } },
    { id: "nl.ten-opzichte-van", en: "ten opzichte van", fr: "par rapport à", exemple: { en: "We groeien ten opzichte van vorig jaar.", fr: "Nous progressons par rapport à l'an dernier." } },
    { id: "nl.uit-blijkt", en: "uit … blijkt", fr: "il ressort de … que", exemple: { en: "Uit het onderzoek blijkt dat het werkt.", fr: "L'étude montre que ça marche." } },
    { id: "nl.het-onderzoek", en: "het onderzoek", fr: "l'étude, la recherche", exemple: { en: "Het onderzoek duurde twee jaar.", fr: "L'étude a duré deux ans." } },
  ],
  grammaire: `## Met ou tot ?
| | |
|---|---|
| *stijgt **met** 5 %* | augmente **de** 5 % |
| *stijgt **tot** 5 %* | monte **à** 5 % |
| *stijgt **van** 3 **naar** 5 %* | passe **de** 3 **à** 5 % |

## Le plan d'un rapport
| Étape | Formule |
|---|---|
| sujet | *Dit verslag gaat over…* |
| constat | *Uit het onderzoek blijkt dat…* |
| comparaison | *ten opzichte van…, in vergelijking met…* |
| cause | *Dit komt doordat…* |
| conseil | *Wij raden aan om… te* |
| conclusion | *Concluderend kunnen we stellen dat…* |

## Le ton
Passif et *er* : ***Er is vastgesteld** dat…* — On a constaté que…

## Les nombres
Virgule décimale, point des milliers : *€ 1.250,50*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« stijgen met 5 procent »", options: ["augmenter de 5 %", "augmenter à 5 %", "monter avec cinq personnes"], reponse: "augmenter de 5 %" },
    { type: "paires", paires: [["het verslag", "le compte rendu"], ["stijgen", "augmenter, monter"], ["dalen", "baisser"], ["ten opzichte van", "par rapport à"], ["uit … blijkt", "il ressort de … que"]] },
    { type: "trous", question: "Uit het onderzoek ___ dat het werkt.", indice: "il ressort", reponses: ["blijkt"] },
    { type: "ordre", question: "Le compte rendu est presque prêt.", mots: ["Het", "verslag", "is", "bijna", "klaar."], reponses: ["Het verslag is bijna klaar."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dit komt doordat… »", options: ["Cela vient du fait que…", "Cela arrive par la porte…", "Il vient quand…"], reponse: "Cela vient du fait que…" },
    { type: "dictee", audio: "De prijzen stijgen met vijf procent.", traduction: "Les prix augmentent de cinq pour cent.", reponses: ["De prijzen stijgen met vijf procent."] },
    { type: "traduction", sens: "fr-en", question: "Le nombre de clients baisse.", reponses: ["Het aantal klanten daalt."] },
    { type: "ecoute", audio: "Het aantal klanten daalt.", traduction: "Le nombre de clients baisse.", options: ["Het aantal klanten daalt.", "We groeien ten opzichte van vorig jaar.", "Uit het onderzoek blijkt dat het werkt."], reponse: "Het aantal klanten daalt." },
    { type: "trous", question: "ten ___ van vorig jaar", indice: "par rapport à", reponses: ["opzichte"] },
    { type: "ordre", question: "L'étude a duré deux ans.", mots: ["Het", "onderzoek", "duurde", "twee", "jaar."], reponses: ["Het onderzoek duurde twee jaar."] },
    { type: "dictee", audio: "Uit het onderzoek blijkt dat het werkt.", traduction: "L'étude montre que ça marche.", reponses: ["Uit het onderzoek blijkt dat het werkt."] },
  ],
});
