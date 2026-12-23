Cours.lecon("allemand", {
  id: "a2-u05-l01",
  titre: "Mich, dich, ihn : l'accusatif",
  objectifs: ["Remplacer un nom par le, la, les", "Suivre le genre allemand", "Placer le pronom"],
  vocabulaire: [
    { id: "de.mich", en: "mich", fr: "me (accusatif)", exemple: { en: "Verstehst du mich?", fr: "Tu me comprends ?" } },
    { id: "de.dich", en: "dich", fr: "te (accusatif)", exemple: { en: "Ich liebe dich.", fr: "Je t'aime." } },
    { id: "de.ihn", en: "ihn", fr: "le (masculin)", exemple: { en: "Ich kenne ihn nicht.", fr: "Je ne le connais pas." } },
    { id: "de.sie-accusatif", en: "sie (accusatif)", fr: "la / les", exemple: { en: "Ich sehe sie jeden Tag.", fr: "Je la vois tous les jours." } },
    { id: "de.uns", en: "uns", fr: "nous", exemple: { en: "Er besucht uns am Samstag.", fr: "Il nous rend visite samedi." } },
    { id: "de.fur", en: "für", fr: "pour", note: "Toujours + accusatif.", exemple: { en: "Das Geschenk ist für dich.", fr: "Le cadeau est pour toi." } },
  ],
  grammaire: `## Le tableau
| Sujet | Accusatif |
|---|---|
| ich | ***mich*** |
| du | ***dich*** |
| er | ***ihn*** |
| sie | *sie* |
| es | *es* |
| wir | ***uns*** |
| ihr | ***euch*** |
| sie, Sie | *sie, Sie* |

## Les objets ont un genre
*Wo ist **der** Schlüssel? — Ich habe **ihn**.* (la clé est masculine en allemand : *ihn*)

*Wo ist **die** Tasche? — Ich habe **sie**.*

## Après le verbe
Le français dit « je **le** vois », l'allemand *ich sehe **ihn***.

## Prépositions + accusatif
***für, ohne, durch, gegen, um*** : *für mich, ohne dich, gegen ihn*`,
  exercices: [
    { type: "trous", question: "Ich liebe ___.", indice: "te", reponses: ["dich"] },
    { type: "paires", paires: [["mich", "me (accusatif)"], ["dich", "te (accusatif)"], ["ihn", "le (masculin)"], ["sie (accusatif)", "la / les"], ["uns", "nous"]] },
    { type: "trous", question: "Ich kenne ___ nicht. (Paul)", indice: "le", reponses: ["ihn"] },
    { type: "ordre", question: "Tu me comprends ?", mots: ["Verstehst", "du", "mich?"], reponses: ["Verstehst du mich?"] },
    { type: "trous", question: "Wo ist der Schlüssel? Ich habe ___.", indice: "la (masculin en allemand)", reponses: ["ihn"] },
    { type: "dictee", audio: "Ich liebe dich.", traduction: "Je t'aime.", reponses: ["Ich liebe dich."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« sans toi »", options: ["ohne dich", "ohne dir", "ohne du"], reponse: "ohne dich" },
    { type: "ecoute", audio: "Ich kenne ihn nicht.", traduction: "Je ne le connais pas.", options: ["Ich kenne ihn nicht.", "Ich sehe sie jeden Tag.", "Er besucht uns am Samstag."], reponse: "Ich kenne ihn nicht." },
    { type: "traduction", sens: "fr-en", question: "Tu me comprends ?", reponses: ["Verstehst du mich?"] },
    { type: "ordre", question: "Le cadeau est pour toi.", mots: ["Das", "Geschenk", "ist", "für", "dich."], reponses: ["Das Geschenk ist für dich."] },
    { type: "dictee", audio: "Er besucht uns am Samstag.", traduction: "Il nous rend visite samedi.", reponses: ["Er besucht uns am Samstag."] },
  ],
});
