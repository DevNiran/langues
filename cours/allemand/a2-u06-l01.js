Cours.lecon("allemand", {
  id: "a2-u06-l01",
  titre: "Les verbes pronominaux",
  objectifs: ["Conjuguer les pronominaux", "Choisir mich ou mir", "Retenir les plus fréquents"],
  vocabulaire: [
    { id: "de.sich-freuen", en: "sich freuen", fr: "se réjouir", exemple: { en: "Ich freue mich auf den Urlaub.", fr: "Je me réjouis des vacances." } },
    { id: "de.sich-waschen", en: "sich waschen", fr: "se laver", exemple: { en: "Er wäscht sich jeden Morgen.", fr: "Il se lave chaque matin." } },
    { id: "de.sich-treffen", en: "sich treffen", fr: "se retrouver", exemple: { en: "Wir treffen uns um acht.", fr: "Nous nous retrouvons à huit heures." } },
    { id: "de.sich-setzen", en: "sich setzen", fr: "s'asseoir", exemple: { en: "Setzen Sie sich, bitte.", fr: "Asseyez-vous, s'il vous plaît." } },
    { id: "de.sich-fuhlen", en: "sich fühlen", fr: "se sentir", exemple: { en: "Wie fühlst du dich?", fr: "Comment te sens-tu ?" } },
    { id: "de.sich-beeilen", en: "sich beeilen", fr: "se dépêcher", exemple: { en: "Wir müssen uns beeilen.", fr: "Nous devons nous dépêcher." } },
  ],
  grammaire: `## Le pronom réfléchi
| | |
|---|---|
| ich | ***mich*** |
| du | ***dich*** |
| er, sie, es | ***sich*** |
| wir | ***uns*** |
| ihr | ***euch*** |
| sie, Sie | ***sich*** |

## Mir, dir avec un autre complément
- *Ich wasche **mich**.* — Je me lave.
- *Ich wasche **mir die Hände**.* — Je me lave les mains.

## Pas les mêmes qu'en français
| Français | Allemand |
|---|---|
| se lever | *aufstehen* |
| s'appeler | *heißen* |
| se reposer | *sich ausruhen* |
| avoir froid | *frieren* |
| tomber malade | *krank werden* |
| avoir hâte de | *sich freuen auf* |

## Au parfait : toujours haben
*Ich **habe** mich gefreut.*`,
  exercices: [
    { type: "trous", question: "Ich freue ___.", indice: "me", reponses: ["mich"] },
    { type: "paires", paires: [["sich freuen", "se réjouir"], ["sich waschen", "se laver"], ["sich treffen", "se retrouver"], ["sich setzen", "s'asseoir"], ["sich fühlen", "se sentir"]] },
    { type: "trous", question: "Wir treffen ___ um acht.", indice: "nous", reponses: ["uns"] },
    { type: "ordre", question: "Je me réjouis des vacances.", mots: ["Ich", "freue", "mich", "auf", "den", "Urlaub."], reponses: ["Ich freue mich auf den Urlaub."] },
    { type: "trous", question: "Ich wasche ___ die Hände.", indice: "me", reponses: ["mir"] },
    { type: "dictee", audio: "Er wäscht sich jeden Morgen.", traduction: "Il se lave chaque matin.", reponses: ["Er wäscht sich jeden Morgen."] },
    { type: "traduction", sens: "fr-en", question: "Asseyez-vous, s'il vous plaît.", reponses: ["Setzen Sie sich, bitte. / Bitte setzen Sie sich. / Setzen Sie sich bitte."] },
    { type: "ecoute", audio: "Wir treffen uns um acht.", traduction: "Nous nous retrouvons à huit heures.", options: ["Wir treffen uns um acht.", "Setzen Sie sich, bitte.", "Wie fühlst du dich?"], reponse: "Wir treffen uns um acht." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je me lève. »", options: ["Ich stehe auf.", "Ich stehe mich auf.", "Ich hebe mich."], reponse: "Ich stehe auf." },
    { type: "ordre", question: "Nous devons nous dépêcher.", mots: ["Wir", "müssen", "uns", "beeilen."], reponses: ["Wir müssen uns beeilen."] },
    { type: "dictee", audio: "Wie fühlst du dich?", traduction: "Comment te sens-tu ?", reponses: ["Wie fühlst du dich?"] },
  ],
});
