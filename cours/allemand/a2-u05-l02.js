Cours.lecon("allemand", {
  id: "a2-u05-l02",
  titre: "Mir, dir, ihm : le datif",
  objectifs: ["Dire à moi, à toi, à lui", "Retenir les verbes à datif", "Placer deux compléments"],
  vocabulaire: [
    { id: "de.mir", en: "mir", fr: "me / à moi (datif)", exemple: { en: "Gib mir bitte das Salz.", fr: "Donne-moi le sel, s'il te plaît." } },
    { id: "de.ihm", en: "ihm", fr: "lui (à lui)", note: "helfen + datif.", exemple: { en: "Ich helfe ihm gern.", fr: "Je l'aide volontiers." } },
    { id: "de.ihr-a2-u05-l01", en: "ihr", fr: "lui (à elle)", exemple: { en: "Er schenkt ihr Blumen.", fr: "Il lui offre des fleurs." } },
    { id: "de.ihnen", en: "ihnen", fr: "leur", exemple: { en: "Ich schreibe ihnen morgen.", fr: "Je leur écris demain." } },
    { id: "de.gehoren", en: "gehören", fr: "appartenir à", exemple: { en: "Gehört dir dieser Schal?", fr: "Cette écharpe est à toi ?" } },
    { id: "de.schmecken", en: "schmecken", fr: "être bon (goût)", exemple: { en: "Schmeckt es dir?", fr: "C'est bon, tu aimes ?" } },
  ],
  grammaire: `## Le tableau
| Sujet | Datif |
|---|---|
| ich | ***mir*** |
| du | ***dir*** |
| er, es | ***ihm*** |
| sie | ***ihr*** |
| wir | ***uns*** |
| ihr | ***euch*** |
| sie, Sie | ***ihnen, Ihnen*** |

## Des verbes qui veulent le datif
*helfen* (aider), *danken* (remercier), *gefallen* (plaire), *gehören* (appartenir), *antworten* (répondre), *schmecken* : *Ich danke **Ihnen**.* — *Das gefällt **mir**.*

## Deux compléments
- deux noms : **datif** puis accusatif — *Ich gebe **dem Kind** den Ball.*
- un pronom : il passe devant — *Ich gebe **ihm** den Ball.*
- deux pronoms : **accusatif** puis datif — *Ich gebe **ihn ihm**.*

## Comment je me sens
***Mir** ist kalt.* (j'ai froid) — ***Mir** ist schlecht.* (j'ai la nausée)`,
  exercices: [
    { type: "trous", question: "Kannst du ___ helfen?", indice: "me", reponses: ["mir"] },
    { type: "paires", paires: [["mir", "me / à moi (datif)"], ["ihm", "lui (à lui)"], ["ihr", "lui (à elle)"], ["ihnen", "leur"], ["gehören", "appartenir à"]] },
    { type: "traduction", sens: "fr-en", question: "Donne-moi le livre.", reponses: ["Gib mir das Buch. / Gib mir bitte das Buch."] },
    { type: "ordre", question: "Donne-moi le sel, s'il te plaît.", mots: ["Gib", "mir", "bitte", "das", "Salz."], reponses: ["Gib mir bitte das Salz."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ça me plaît. »", options: ["Das gefällt mir.", "Das gefällt mich.", "Ich gefalle das."], reponse: "Das gefällt mir." },
    { type: "dictee", audio: "Ich helfe ihm gern.", traduction: "Je l'aide volontiers.", reponses: ["Ich helfe ihm gern."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je l'aide. » (Paul)", options: ["Ich helfe ihm.", "Ich helfe ihn.", "Ich helfe er."], reponse: "Ich helfe ihm." },
    { type: "ecoute", audio: "Er schenkt ihr Blumen.", traduction: "Il lui offre des fleurs.", options: ["Er schenkt ihr Blumen.", "Ich schreibe ihnen morgen.", "Gehört dir dieser Schal?"], reponse: "Er schenkt ihr Blumen." },
    { type: "trous", question: "Ich danke ___, Frau Klein.", indice: "vous", reponses: ["Ihnen"] },
    { type: "ordre", question: "C'est bon, tu aimes ?", mots: ["Schmeckt", "es", "dir?"], reponses: ["Schmeckt es dir?"] },
    { type: "dictee", audio: "Gehört dir dieser Schal?", traduction: "Cette écharpe est à toi ?", reponses: ["Gehört dir dieser Schal?"] },
  ],
});
