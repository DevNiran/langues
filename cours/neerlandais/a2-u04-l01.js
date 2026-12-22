Cours.lecon("neerlandais", {
  id: "a2-u04-l01",
  titre: "Les pronoms compléments",
  objectifs: ["Employer les pronoms compléments", "Choisir la forme forte ou faible", "Remplacer une chose"],
  vocabulaire: [
    { id: "nl.mij", en: "mij", fr: "me / moi", exemple: { en: "Kun je mij helpen?", fr: "Peux-tu m'aider ?" } },
    { id: "nl.jou", en: "jou", fr: "te / toi", exemple: { en: "Dit cadeau is voor jou.", fr: "Ce cadeau est pour toi." } },
    { id: "nl.hem", en: "hem", fr: "le / lui", exemple: { en: "Ik ken hem niet.", fr: "Je ne le connais pas." } },
    { id: "nl.haar-a2-u04-l01", en: "haar", fr: "la / elle", exemple: { en: "Ik zie haar elke dag.", fr: "Je la vois tous les jours." } },
    { id: "nl.ons", en: "ons", fr: "nous", exemple: { en: "Hij belt ons morgen.", fr: "Il nous appelle demain." } },
    { id: "nl.hen", en: "hen", fr: "les / eux", note: "À l'oral : ze.", exemple: { en: "Ik ga met hen mee.", fr: "Je les accompagne." } },
  ],
  grammaire: `## Le tableau
| Sujet | Forte | Faible |
|---|---|---|
| ik | *mij* | *me* |
| jij | *jou* | *je* |
| u | *u* | |
| hij | *hem* | *'m* |
| zij | *haar* | *d'r* |
| wij | *ons* | |
| jullie | *jullie* | |
| zij (pl.) | *hen / hun* | *ze* |

Une seule série : pas de différence entre « le » et « lui ».

## Remplacer une chose
- nom en **de** : *De film? Ik ken **hem**.*
- nom en **het** : *Het boek? Ik ken **het**.*
- pluriel : *De boeken? Ik ken **ze**.*

## Hen ou hun ?
Règle scolaire : *hen* (direct, après préposition), *hun* (indirect sans préposition). Tout le monde hésite : ***ze*** vous sauve presque toujours. Mais « **hun** hebben » comme sujet est une faute célèbre.`,
  exercices: [
    { type: "trous", question: "Ik ken ___ niet. (Tim)", indice: "le", reponses: ["hem"] },
    { type: "paires", paires: [["mij", "me / moi"], ["jou", "te / toi"], ["hem", "le / lui"], ["haar", "la / elle"], ["ons", "nous"]] },
    { type: "trous", question: "Het boek? Ik ken ___.", indice: "le", reponses: ["het"] },
    { type: "ordre", question: "Peux-tu m'aider ?", mots: ["Kun", "je", "mij", "helpen?"], reponses: ["Kun je mij helpen?"] },
    { type: "trous", question: "De film? Ik ken ___.", indice: "le", reponses: ["hem"] },
    { type: "dictee", audio: "Dit cadeau is voor jou.", traduction: "Ce cadeau est pour toi.", reponses: ["Dit cadeau is voor jou."] },
    { type: "traduction", sens: "fr-en", question: "Ce cadeau est pour toi.", reponses: ["Dit cadeau is voor jou."] },
    { type: "ecoute", audio: "Ik ken hem niet.", traduction: "Je ne le connais pas.", options: ["Ik ken hem niet.", "Ik zie haar elke dag.", "Hij belt ons morgen."], reponse: "Ik ken hem niet." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La faute célèbre :", options: ["Hun hebben gelijk.", "Zij hebben gelijk.", "Ze hebben gelijk."], reponse: "Hun hebben gelijk." },
    { type: "ordre", question: "Je les accompagne.", mots: ["Ik", "ga", "met", "hen", "mee."], reponses: ["Ik ga met hen mee."] },
    { type: "dictee", audio: "Hij belt ons morgen.", traduction: "Il nous appelle demain.", reponses: ["Hij belt ons morgen."] },
  ],
});
