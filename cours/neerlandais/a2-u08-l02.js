Cours.lecon("neerlandais", {
  id: "a2-u08-l02",
  titre: "Bij de dokter",
  objectifs: ["Dire où on a mal", "Comprendre le médecin", "Souhaiter un bon rétablissement"],
  vocabulaire: [
    { id: "nl.pijn-hebben", en: "pijn hebben", fr: "avoir mal", exemple: { en: "Ik heb pijn in mijn rug.", fr: "J'ai mal au dos." } },
    { id: "nl.de-hoofdpijn", en: "de hoofdpijn", fr: "le mal de tête", exemple: { en: "Ik heb al dagen hoofdpijn.", fr: "J'ai mal à la tête depuis des jours." } },
    { id: "nl.de-koorts", en: "de koorts", fr: "la fièvre", exemple: { en: "Het kind heeft koorts.", fr: "L'enfant a de la fièvre." } },
    { id: "nl.verkouden", en: "verkouden", fr: "enrhumé", exemple: { en: "Ik ben erg verkouden.", fr: "Je suis très enrhumé." } },
    { id: "nl.het-medicijn", en: "het medicijn", fr: "le médicament", exemple: { en: "Neem dit medicijn na het eten.", fr: "Prenez ce médicament après le repas." } },
    { id: "nl.beterschap", en: "beterschap", fr: "bon rétablissement", exemple: { en: "Beterschap en tot snel!", fr: "Bon rétablissement et à bientôt !" } },
  ],
  grammaire: `## Avoir mal
- *Ik heb **pijn in** mijn been.* — J'ai mal à la jambe.
- mots en **-pijn** : *buikpijn* (ventre), *keelpijn* (gorge), *tandpijn / kiespijn* (dents)
- *Mijn voet **doet pijn**.*

## Le corps
*het hoofd, de keel, de arm, de hand, de rug, de buik, het been, de voet, het oog, het oor*

## Chez le médecin
| Néerlandais | Français |
|---|---|
| *de huisarts* | le médecin généraliste |
| *Wat zijn de klachten?* | Quels sont les symptômes ? |
| *Ik ben allergisch voor noten.* | Je suis allergique aux noix. |
| *driemaal per dag* | trois fois par jour |
| *het recept* | l'ordonnance, la recette |

Ne soyez pas surpris : le généraliste prescrit souvent… un *paracetamolletje* et du repos.`,
  exercices: [
    { type: "trous", question: "Ik heb ___ in mijn rug.", indice: "mal", reponses: ["pijn"] },
    { type: "paires", paires: [["pijn hebben", "avoir mal"], ["de hoofdpijn", "le mal de tête"], ["de koorts", "la fièvre"], ["verkouden", "enrhumé"], ["het medicijn", "le médicament"]] },
    { type: "trous", question: "Ik ben erg ___.", indice: "enrhumé", reponses: ["verkouden"] },
    { type: "ordre", question: "J'ai mal au dos.", mots: ["Ik", "heb", "pijn", "in", "mijn", "rug."], reponses: ["Ik heb pijn in mijn rug."] },
    { type: "traduction", sens: "fr-en", question: "J'ai mal à la tête.", reponses: ["Ik heb hoofdpijn. / Ik heb pijn in mijn hoofd."] },
    { type: "dictee", audio: "Ik heb al dagen hoofdpijn.", traduction: "J'ai mal à la tête depuis des jours.", reponses: ["Ik heb al dagen hoofdpijn."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Beterschap! »", options: ["Bon rétablissement !", "Meilleurs vœux !", "Bon travail !"], reponse: "Bon rétablissement !" },
    { type: "ecoute", audio: "Het kind heeft koorts.", traduction: "L'enfant a de la fièvre.", options: ["Het kind heeft koorts.", "Ik ben erg verkouden.", "Neem dit medicijn na het eten."], reponse: "Het kind heeft koorts." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« keelpijn »", options: ["mal de gorge", "mal de quille", "mal au genou"], reponse: "mal de gorge" },
    { type: "ordre", question: "Bon rétablissement et à bientôt !", mots: ["Beterschap", "en", "tot", "snel!"], reponses: ["Beterschap en tot snel!"] },
    { type: "dictee", audio: "Neem dit medicijn na het eten.", traduction: "Prenez ce médicament après le repas.", reponses: ["Neem dit medicijn na het eten."] },
  ],
});
