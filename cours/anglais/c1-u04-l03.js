Cours.lecon("anglais", {
  id: "c1-u04-l03",
  titre: "Le rapport : décrire des chiffres",
  objectifs: ["Décrire une évolution", "Commenter des chiffres", "Faire une recommandation"],
  vocabulaire: [
    { id: "en.significant", en: "significant", fr: "important / notable", exemple: { en: "There was a significant increase.", fr: "Il y a eu une augmentation notable." } },
    { id: "en.rise", en: "rise", fr: "augmenter / monter", note: "rise, rose, risen.", exemple: { en: "Prices rose by five per cent.", fr: "Les prix ont augmenté de cinq pour cent." } },
    { id: "en.fall-c1-u04-l03", en: "fall", fr: "baisser", exemple: { en: "The number of visitors fell sharply.", fr: "Le nombre de visiteurs a fortement baissé." } },
    { id: "en.remain-stable", en: "remain stable", fr: "rester stable", exemple: { en: "Sales remained stable last year.", fr: "Les ventes sont restées stables l'an dernier." } },
    { id: "en.compared-with", en: "compared with", fr: "par rapport à", exemple: { en: "It's low compared with last year.", fr: "C'est faible par rapport à l'an dernier." } },
    { id: "en.findings", en: "findings", fr: "les résultats (d'une étude)", exemple: { en: "The findings are clear.", fr: "Les résultats de l'étude sont clairs." } },
  ],
  grammaire: `## Monter, baisser
| Sens | Verbes | Noms |
|---|---|---|
| ↗ | *rise, increase, grow* | *a rise, an increase **in*** |
| ↘ | *fall, decrease, drop* | *a fall, a decrease **in*** |
| → | *remain stable, level off* | *stability* |

## By, to, from ?
- *rose **by** 5%* — a augmenté **de** 5 %
- *rose **to** 5%* — est monté **à** 5 %
- *rose **from** 3% **to** 5%* — est passé de 3 à 5 %

## Doser
| Fort | Léger |
|---|---|
| *sharply, significantly* | *slightly, gradually* |

## Rise ou raise ?
- *rise* : monter tout seul — *Prices **rose**.*
- *raise* : augmenter quelque chose — *They **raised** prices.*

## Le plan
*Introduction* (but), *Findings* (faits), *Conclusion*, *Recommendations* : *It is recommended that…*

## Piège
*an important increase* → *a **significant** increase*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« une forte augmentation »", options: ["a significant increase", "an important augmentation", "a fat increase"], reponse: "a significant increase" },
    { type: "paires", paires: [["significant", "important / notable"], ["rise", "augmenter / monter"], ["fall", "baisser"], ["remain stable", "rester stable"], ["compared with", "par rapport à"]] },
    { type: "trous", question: "Prices rose ___ five per cent. (de 100 à 105)", indice: "de", reponses: ["by"] },
    { type: "ordre", question: "Il y a eu une augmentation notable.", mots: ["There", "was", "a", "significant", "increase."], reponses: ["There was a significant increase."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ils ont augmenté les prix. »", options: ["They raised prices.", "They rose prices.", "They grew up prices."], reponse: "They raised prices." },
    { type: "dictee", audio: "Prices rose by five per cent.", traduction: "Les prix ont augmenté de cinq pour cent.", reponses: ["Prices rose by five per cent."] },
    { type: "trous", question: "It's low compared ___ last year.", indice: "par rapport à", reponses: ["with / to"] },
    { type: "ecoute", audio: "The number of visitors fell sharply.", traduction: "Le nombre de visiteurs a fortement baissé.", options: ["The number of visitors fell sharply.", "Sales remained stable last year.", "It's low compared with last year."], reponse: "The number of visitors fell sharply." },
    { type: "traduction", sens: "fr-en", question: "Le nombre de visiteurs a baissé.", reponses: ["The number of visitors fell. / The number of visitors has fallen. / The number of visitors decreased. / The number of visitors dropped."] },
    { type: "ordre", question: "Les résultats de l'étude sont clairs.", mots: ["The", "findings", "are", "clear."], reponses: ["The findings are clear."] },
    { type: "dictee", audio: "It's low compared with last year.", traduction: "C'est faible par rapport à l'an dernier.", reponses: ["It's low compared with last year. / It is low compared with last year."] },
  ],
});
