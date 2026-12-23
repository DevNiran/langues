Cours.lecon("italien", {
  id: "c2-u04-l01",
  titre: "Voyelles ouvertes et fermées",
  objectifs: ["Entendre é et è", "Entendre ó et ò", "Relativiser selon la région"],
  vocabulaire: [
    { id: "it.la-pesca", en: "la pesca", fr: "la pêche (fruit : è ouvert ; activité : é fermé)", exemple: { en: "Mangio una pesca matura.", fr: "Je mange une pêche mûre." } },
    { id: "it.la-botte", en: "la botte", fr: "le tonneau", note: "Botte, o ouvert = des coups.", exemple: { en: "Il vino sta nella botte.", fr: "Le vin est dans le tonneau." } },
    { id: "it.venti-c2-u04-l01", en: "venti", fr: "vingt (é) / vents (è)", exemple: { en: "Oggi soffiano venti forti.", fr: "Aujourd'hui, des vents forts soufflent." } },
    { id: "it.la-pronuncia", en: "la pronuncia", fr: "la prononciation", exemple: { en: "La tua pronuncia è ottima.", fr: "Ta prononciation est excellente." } },
    { id: "it.il-vocabolario", en: "il vocabolario", fr: "le dictionnaire / le vocabulaire", note: "Il indique toujours l'ouverture des voyelles.", exemple: { en: "Controlla sul vocabolario.", fr: "Vérifie dans le dictionnaire." } },
    { id: "it.la-vocale", en: "la vocale", fr: "la voyelle", note: "Cinq lettres, mais sept sons.", exemple: { en: "L'italiano ha sette vocali.", fr: "L'italien a sept voyelles." } },
  ],
  grammaire: `## Cinq lettres, sept sons
**e** et **o** ont chacun deux sons, mais seulement dans la syllabe **accentuée**.

| Mot | Fermé (é, ó) | Ouvert (è, ò) |
|---|---|---|
| *pesca* | la pêche (activité) | la pêche (fruit) |
| *venti* | vingt | les vents |
| *botte* | tonneau | coups |
| *legge* | la loi | il lit |

## Quelques repères
- toujours ouverts : *-ello* (*b**è**llo*), *-enza* (*pazi**è**nza*), *ie* et *uo* (*pi**è**de, u**ò**mo*)
- toujours fermés : *-mente* (*lentam**é**nte*), *-ezza* (*bell**é**zza*), *-ore* (*am**ó**re*)

## Pas d'angoisse
La moitié du pays ne fait pas la différence, ou l'inverse : le contexte suffit. Les acteurs et présentateurs, eux, l'apprennent.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Combien de voyelles entend-on en italien standard ?", options: ["sept", "cinq", "neuf"], reponse: "sept" },
    { type: "paires", paires: [["la pesca", "la pêche (fruit : è ouvert ; activité : é fermé)"], ["la botte", "le tonneau"], ["venti", "vingt (é) / vents (è)"], ["la pronuncia", "la prononciation"], ["il vocabolario", "le dictionnaire / le vocabulaire"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« legge » avec è ouvert", options: ["il lit", "la loi", "léger"], reponse: "il lit" },
    { type: "ordre", question: "Je mange une pêche mûre.", mots: ["Mangio", "una", "pesca", "matura."], reponses: ["Mangio una pesca matura."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La terminaison -mente a un e", options: ["fermé", "ouvert", "muet"], reponse: "fermé" },
    { type: "dictee", audio: "Il vino sta nella botte.", traduction: "Le vin est dans le tonneau.", reponses: ["Il vino sta nella botte."] },
    { type: "trous", question: "Il vino sta nella ___.", indice: "tonneau", reponses: ["botte"] },
    { type: "ecoute", audio: "Oggi soffiano venti forti.", traduction: "Aujourd'hui, des vents forts soufflent.", options: ["Oggi soffiano venti forti.", "La tua pronuncia è ottima.", "Controlla sul vocabolario."], reponse: "Oggi soffiano venti forti." },
    { type: "traduction", sens: "fr-en", question: "Ta prononciation est excellente.", reponses: ["La tua pronuncia è ottima. / La tua pronuncia è eccellente."] },
    { type: "ordre", question: "L'italien a sept voyelles.", mots: ["L'italiano", "ha", "sette", "vocali."], reponses: ["L'italiano ha sette vocali."] },
    { type: "dictee", audio: "Controlla sul vocabolario.", traduction: "Vérifie dans le dictionnaire.", reponses: ["Controlla sul vocabolario."] },
  ],
});
