Cours.lecon("allemand", {
  id: "a2-u03-l02",
  titre: "Legen ou liegen ? : poser, être posé",
  objectifs: ["Distinguer les paires de verbes", "Choisir le cas", "Ranger une pièce"],
  vocabulaire: [
    { id: "de.auf-den-tisch", en: "auf den Tisch", fr: "sur la table (direction)", exemple: { en: "Leg das Buch auf den Tisch.", fr: "Pose le livre sur la table." } },
    { id: "de.auf-dem-tisch", en: "auf dem Tisch", fr: "sur la table (lieu)", exemple: { en: "Das Buch liegt auf dem Tisch.", fr: "Le livre est sur la table." } },
    { id: "de.hangen", en: "hängen", fr: "accrocher / être accroché", exemple: { en: "Das Bild hängt an der Wand.", fr: "Le tableau est accroché au mur." } },
    { id: "de.stellen", en: "stellen", fr: "poser (debout)", exemple: { en: "Er stellt die Flasche in den Kühlschrank.", fr: "Il met la bouteille dans le frigo." } },
    { id: "de.liegen", en: "liegen", fr: "être couché, se trouver", exemple: { en: "Ich liege noch im Bett.", fr: "Je suis encore au lit." } },
    { id: "de.stehen", en: "stehen", fr: "être debout", exemple: { en: "Die Gläser stehen im Schrank.", fr: "Les verres sont dans le placard." } },
  ],
  grammaire: `## Quatre paires
| Je pose (+ accusatif) | C'est posé (+ datif) |
|---|---|
| ***legen*** à plat | ***liegen*** |
| ***stellen*** debout | ***stehen*** |
| ***setzen*** asseoir | ***sitzen*** |
| ***hängen*** accrocher | ***hängen*** |

*Ich **stelle** die Vase auf **den** Tisch.* → *Die Vase **steht** auf **dem** Tisch.*

## Couché ou debout ?
L'allemand regarde la forme : une bouteille **steht**, un tapis **liegt**, une ville **liegt** (*Köln liegt am Rhein*), un texte **steht** (*Das steht in der Zeitung* — C'est écrit dans le journal).

## Au passé
| Régulier : je pose | Fort : c'est posé |
|---|---|
| *hat gelegt* | *hat gelegen* |
| *hat gestellt* | *hat gestanden* |
| *hat gesetzt* | *hat gesessen* |`,
  exercices: [
    { type: "trous", question: "Das Bild hängt an ___ Wand. (die)", indice: "le (mur)", reponses: ["der"] },
    { type: "paires", paires: [["auf den Tisch", "sur la table (direction)"], ["auf dem Tisch", "sur la table (lieu)"], ["hängen", "accrocher / être accroché"], ["stellen", "poser (debout)"], ["liegen", "être couché, se trouver"]] },
    { type: "traduction", sens: "fr-en", question: "Le livre est sur la table.", reponses: ["Das Buch liegt auf dem Tisch. / Das Buch ist auf dem Tisch."] },
    { type: "ordre", question: "Pose le livre sur la table.", mots: ["Leg", "das", "Buch", "auf", "den", "Tisch."], reponses: ["Leg das Buch auf den Tisch."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Pose le livre sur la table ! »", options: ["Leg das Buch auf den Tisch!", "Lieg das Buch auf dem Tisch!", "Leg das Buch auf dem Tisch!"], reponse: "Leg das Buch auf den Tisch!" },
    { type: "dictee", audio: "Das Buch liegt auf dem Tisch.", traduction: "Le livre est sur la table.", reponses: ["Das Buch liegt auf dem Tisch."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das steht in der Zeitung. »", options: ["C'est écrit dans le journal.", "C'est debout dans le journal.", "Le journal est debout."], reponse: "C'est écrit dans le journal." },
    { type: "ecoute", audio: "Das Bild hängt an der Wand.", traduction: "Le tableau est accroché au mur.", options: ["Das Bild hängt an der Wand.", "Er stellt die Flasche in den Kühlschrank.", "Ich liege noch im Bett."], reponse: "Das Bild hängt an der Wand." },
    { type: "trous", question: "Ich ___ noch im Bett. (être couché)", indice: "suis", reponses: ["liege"] },
    { type: "ordre", question: "Les verres sont dans le placard.", mots: ["Die", "Gläser", "stehen", "im", "Schrank."], reponses: ["Die Gläser stehen im Schrank."] },
    { type: "dictee", audio: "Ich liege noch im Bett.", traduction: "Je suis encore au lit.", reponses: ["Ich liege noch im Bett."] },
  ],
});
