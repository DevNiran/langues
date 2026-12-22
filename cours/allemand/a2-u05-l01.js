Cours.lecon("allemand", {
  id: "a2-u05-l01",
  titre: "Les pronoms",
  objectifs: ["Employer les pronoms compléments", "Choisir accusatif ou datif", "Placer deux pronoms"],
  vocabulaire: [
    { id: "de.mich", en: "mich", fr: "me (accusatif)", exemple: { en: "Verstehst du mich?", fr: "Tu me comprends ?" } },
    { id: "de.mir", en: "mir", fr: "me / à moi (datif)", exemple: { en: "Gib mir bitte das Salz.", fr: "Donne-moi le sel, s'il te plaît." } },
    { id: "de.dich", en: "dich", fr: "te (accusatif)", exemple: { en: "Ich liebe dich.", fr: "Je t'aime." } },
    { id: "de.ihn", en: "ihn", fr: "le (masculin)", exemple: { en: "Ich kenne ihn nicht.", fr: "Je ne le connais pas." } },
    { id: "de.ihm", en: "ihm", fr: "lui (à lui)", note: "helfen + datif.", exemple: { en: "Ich helfe ihm gern.", fr: "Je l'aide volontiers." } },
    { id: "de.ihr-a2-u05-l01", en: "ihr", fr: "lui (à elle)", exemple: { en: "Er schenkt ihr Blumen.", fr: "Il lui offre des fleurs." } },
  ],
  grammaire: `## Le tableau
| Sujet | Accusatif | Datif |
|---|---|---|
| ich | *mich* | *mir* |
| du | *dich* | *dir* |
| er | *ihn* | *ihm* |
| sie | *sie* | *ihr* |
| es | *es* | *ihm* |
| wir | *uns* | *uns* |
| ihr | *euch* | *euch* |
| sie, Sie | *sie, Sie* | *ihnen, Ihnen* |

## Des verbes qui veulent le datif
*helfen, danken, gefallen, gehören, antworten, glauben* : *Das gefällt **mir**.* — *Ich danke **Ihnen**.*

## Deux compléments
- deux noms : **datif** puis accusatif — *Ich gebe **dem Kind** den Ball.*
- deux pronoms : **accusatif** puis datif — *Ich gebe **ihn ihm**.*`,
  exercices: [
    { type: "trous", question: "Ich liebe ___.", indice: "te", reponses: ["dich"] },
    { type: "paires", paires: [["mich", "me (accusatif)"], ["mir", "me / à moi (datif)"], ["dich", "te (accusatif)"], ["ihn", "le (masculin)"], ["ihm", "lui (à lui)"]] },
    { type: "trous", question: "Kannst du ___ helfen?", indice: "me", reponses: ["mir"] },
    { type: "ordre", question: "Tu me comprends ?", mots: ["Verstehst", "du", "mich?"], reponses: ["Verstehst du mich?"] },
    { type: "trous", question: "Ich kenne ___ nicht. (Paul)", indice: "le", reponses: ["ihn"] },
    { type: "dictee", audio: "Gib mir bitte das Salz.", traduction: "Donne-moi le sel, s'il te plaît.", reponses: ["Gib mir bitte das Salz."] },
    { type: "traduction", sens: "fr-en", question: "Donne-moi le livre.", reponses: ["Gib mir das Buch. / Gib mir bitte das Buch."] },
    { type: "ecoute", audio: "Ich liebe dich.", traduction: "Je t'aime.", options: ["Ich liebe dich.", "Ich kenne ihn nicht.", "Ich helfe ihm gern."], reponse: "Ich liebe dich." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ça me plaît. »", options: ["Das gefällt mir.", "Das gefällt mich.", "Ich gefalle das."], reponse: "Das gefällt mir." },
    { type: "ordre", question: "Il lui offre des fleurs.", mots: ["Er", "schenkt", "ihr", "Blumen."], reponses: ["Er schenkt ihr Blumen."] },
    { type: "dictee", audio: "Ich helfe ihm gern.", traduction: "Je l'aide volontiers.", reponses: ["Ich helfe ihm gern."] },
  ],
});
