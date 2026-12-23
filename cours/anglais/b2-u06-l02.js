Cours.lecon("anglais", {
  id: "b2-u06-l02",
  titre: "-ment, -ful, -less : les suffixes",
  objectifs: ["Reconnaître un nom, un adjectif, un adverbe", "Former une famille de mots", "Distinguer -ful et -less"],
  vocabulaire: [
    { id: "en.useless", en: "useless", fr: "inutile", exemple: { en: "This map is completely useless.", fr: "Cette carte est complètement inutile." } },
    { id: "en.careful-b2-u06-l01", en: "careful", fr: "prudent", exemple: { en: "Be careful on the stairs.", fr: "Fais attention dans l'escalier." } },
    { id: "en.improvement", en: "improvement", fr: "amélioration", exemple: { en: "There has been a great improvement.", fr: "Il y a eu une grande amélioration." } },
    { id: "en.ability", en: "ability", fr: "capacité", exemple: { en: "He has the ability to listen.", fr: "Il a la capacité d'écouter." } },
    { id: "en.kindness", en: "kindness", fr: "gentillesse", exemple: { en: "Thank you for your kindness.", fr: "Merci pour votre gentillesse." } },
    { id: "en.successful", en: "successful", fr: "qui réussit / couronné de succès", exemple: { en: "She's a successful writer.", fr: "C'est une écrivaine à succès." } },
    { id: "en.reliable", en: "reliable", fr: "fiable", exemple: { en: "My old car is still reliable.", fr: "Ma vieille voiture est encore fiable." } },
  ],
  grammaire: `## Les suffixes changent la nature
| Suffixe | Donne | Exemples |
|---|---|---|
| -ment, -tion | un nom | *improvement*, *decision* |
| -ness, -ity | un nom d'adjectif | *kindness*, *ability* |
| -er, -or, -ist | la personne | *teacher*, *actor*, *artist* |
| -ship, -hood | un état | *friendship*, *childhood* |
| -ful / -less | avec / sans | *careful*, *careless* |
| -able, -ible | qu'on peut | *readable*, *visible* |
| -ly | un adverbe | *slowly* |
| -en, -ise | un verbe | *widen* (élargir), *modernise* |

## Une famille entière
*success* (nom), *succeed* (verbe), *successful* (adjectif), *successfully* (adverbe), *unsuccessful*

## -ful : un seul l
*care**ful***, mais *careful**ly*** avec deux.

## Pas toujours symétrique
*helpful / helpless* (serviable / démuni), *priceless* = inestimable`,
  exercices: [
    { type: "trous", question: "Be ___ (care)! The floor is wet.", indice: "prudent", reponses: ["careful"] },
    { type: "paires", paires: [["useless", "inutile"], ["careful", "prudent"], ["improvement", "amélioration"], ["ability", "capacité"], ["kindness", "gentillesse"]] },
    { type: "trous", question: "He failed. He wasn't ___ (success).", indice: "qui réussit", reponses: ["successful"] },
    { type: "ordre", question: "Cette carte est complètement inutile.", mots: ["This", "map", "is", "completely", "useless."], reponses: ["This map is completely useless."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« careless » veut dire", options: ["négligent", "prudent", "affectueux"], reponse: "négligent" },
    { type: "dictee", audio: "Be careful on the stairs.", traduction: "Fais attention dans l'escalier.", reponses: ["Be careful on the stairs."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "nom formé sur « kind »", options: ["kindness", "kindment", "kindity"], reponse: "kindness" },
    { type: "ecoute", audio: "There has been a great improvement.", traduction: "Il y a eu une grande amélioration.", options: ["There has been a great improvement.", "He has the ability to listen.", "Thank you for your kindness."], reponse: "There has been a great improvement." },
    { type: "traduction", sens: "fr-en", question: "Cette carte est inutile.", reponses: ["This map is useless."] },
    { type: "ordre", question: "Ma vieille voiture est encore fiable.", mots: ["My", "old", "car", "is", "still", "reliable."], reponses: ["My old car is still reliable."] },
    { type: "dictee", audio: "She's a successful writer.", traduction: "C'est une écrivaine à succès.", reponses: ["She's a successful writer. / She is a successful writer."] },
  ],
});
