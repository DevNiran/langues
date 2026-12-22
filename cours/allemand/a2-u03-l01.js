Cours.lecon("allemand", {
  id: "a2-u03-l01",
  titre: "In die Stadt, in der Stadt",
  objectifs: ["Distinguer lieu et direction", "Employer les neuf prépositions mixtes", "Choisir accusatif ou datif"],
  vocabulaire: [
    { id: "de.in-die-stadt", en: "in die Stadt", fr: "en ville (direction)", exemple: { en: "Wir gehen in die Stadt.", fr: "Nous allons en ville." } },
    { id: "de.in-der-stadt", en: "in der Stadt", fr: "en ville (lieu)", exemple: { en: "Wir sind in der Stadt.", fr: "Nous sommes en ville." } },
    { id: "de.auf-den-tisch", en: "auf den Tisch", fr: "sur la table (direction)", exemple: { en: "Leg das Buch auf den Tisch.", fr: "Pose le livre sur la table." } },
    { id: "de.auf-dem-tisch", en: "auf dem Tisch", fr: "sur la table (lieu)", exemple: { en: "Das Buch liegt auf dem Tisch.", fr: "Le livre est sur la table." } },
    { id: "de.hangen", en: "hängen", fr: "accrocher / être accroché", exemple: { en: "Das Bild hängt an der Wand.", fr: "Le tableau est accroché au mur." } },
    { id: "de.stellen", en: "stellen", fr: "poser (debout)", exemple: { en: "Er stellt die Flasche in den Kühlschrank.", fr: "Il met la bouteille dans le frigo." } },
  ],
  grammaire: `## Une question, un cas
| Question | Cas | Exemple |
|---|---|---|
| ***Wohin?*** (mouvement vers) | accusatif | *Ich gehe **ins** Kino.* |
| ***Wo?*** (position) | datif | *Ich bin **im** Kino.* |

## Les neuf
***an, auf, hinter, in, neben, über, unter, vor, zwischen***

Contractions : *in das = **ins**, in dem = **im**, an das = **ans**, an dem = **am***

## Les verbes vont par paires
| Mouvement (+ acc.) | Position (+ dat.) |
|---|---|
| *legen* poser à plat | *liegen* être à plat |
| *stellen* poser debout | *stehen* être debout |
| *setzen* asseoir | *sitzen* être assis |
| *hängen* accrocher | *hängen* pendre |`,
  exercices: [
    { type: "trous", question: "Ich gehe ___ Kino. (das)", indice: "au (direction)", reponses: ["ins / in das"] },
    { type: "paires", paires: [["in die Stadt", "en ville (direction)"], ["in der Stadt", "en ville (lieu)"], ["auf den Tisch", "sur la table (direction)"], ["auf dem Tisch", "sur la table (lieu)"], ["hängen", "accrocher / être accroché"]] },
    { type: "trous", question: "Ich bin ___ Kino. (das)", indice: "au (lieu)", reponses: ["im / in dem"] },
    { type: "ordre", question: "Nous allons en ville.", mots: ["Wir", "gehen", "in", "die", "Stadt."], reponses: ["Wir gehen in die Stadt."] },
    { type: "trous", question: "Das Bild hängt an ___ Wand. (die)", indice: "le (mur)", reponses: ["der"] },
    { type: "dictee", audio: "Wir sind in der Stadt.", traduction: "Nous sommes en ville.", reponses: ["Wir sind in der Stadt."] },
    { type: "traduction", sens: "fr-en", question: "Le livre est sur la table.", reponses: ["Das Buch liegt auf dem Tisch. / Das Buch ist auf dem Tisch."] },
    { type: "ecoute", audio: "Leg das Buch auf den Tisch.", traduction: "Pose le livre sur la table.", options: ["Leg das Buch auf den Tisch.", "Das Buch liegt auf dem Tisch.", "Das Bild hängt an der Wand."], reponse: "Leg das Buch auf den Tisch." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Pose le livre sur la table ! »", options: ["Leg das Buch auf den Tisch!", "Lieg das Buch auf dem Tisch!", "Leg das Buch auf dem Tisch!"], reponse: "Leg das Buch auf den Tisch!" },
    { type: "ordre", question: "Il met la bouteille dans le frigo.", mots: ["Er", "stellt", "die", "Flasche", "in", "den", "Kühlschrank."], reponses: ["Er stellt die Flasche in den Kühlschrank."] },
    { type: "dictee", audio: "Das Bild hängt an der Wand.", traduction: "Le tableau est accroché au mur.", reponses: ["Das Bild hängt an der Wand."] },
  ],
});
