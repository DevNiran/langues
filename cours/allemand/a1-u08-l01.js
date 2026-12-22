Cours.lecon("allemand", {
  id: "a1-u08-l01",
  titre: "Können, müssen, wollen",
  objectifs: ["Conjuguer les modaux", "Placer l'infinitif à la fin", "Distinguer pouvoir, devoir, vouloir"],
  vocabulaire: [
    { id: "de.konnen", en: "können", fr: "pouvoir / savoir faire", exemple: { en: "Ich kann gut schwimmen.", fr: "Je sais bien nager." } },
    { id: "de.mussen", en: "müssen", fr: "devoir (obligation)", exemple: { en: "Ich muss jetzt gehen.", fr: "Je dois partir maintenant." } },
    { id: "de.wollen", en: "wollen", fr: "vouloir", exemple: { en: "Sie will Ärztin werden.", fr: "Elle veut devenir médecin." } },
    { id: "de.durfen", en: "dürfen", fr: "avoir le droit de", exemple: { en: "Darf ich hier parken?", fr: "Puis-je me garer ici ?" } },
    { id: "de.sollen", en: "sollen", fr: "devoir (consigne)", exemple: { en: "Du sollst viel trinken.", fr: "Tu dois boire beaucoup." } },
    { id: "de.helfen", en: "helfen", fr: "aider", exemple: { en: "Kannst du mir helfen?", fr: "Peux-tu m'aider ?" } },
  ],
  grammaire: `## Les formes
| | können | müssen | wollen | dürfen | sollen |
|---|---|---|---|---|---|
| ich | *kann* | *muss* | *will* | *darf* | *soll* |
| du | *kannst* | *musst* | *willst* | *darfst* | *sollst* |
| er, sie | *kann* | *muss* | *will* | *darf* | *soll* |
| wir | *können* | *müssen* | *wollen* | *dürfen* | *sollen* |
| ihr | *könnt* | *müsst* | *wollt* | *dürft* | *sollt* |

*ich* et *er* sont **identiques**, sans terminaison.

## La pince
Modal en 2ᵉ position, infinitif **à la fin** : *Ich **muss** heute lange **arbeiten**.*

## Deux « ne pas devoir »
- *Du **musst nicht** kommen.* — Tu n'es pas obligé.
- *Du **darfst nicht** kommen.* — Tu n'as pas le droit.`,
  exercices: [
    { type: "trous", question: "Ich ___ (müssen) gehen.", indice: "dois", reponses: ["muss"] },
    { type: "paires", paires: [["können", "pouvoir / savoir faire"], ["müssen", "devoir (obligation)"], ["wollen", "vouloir"], ["dürfen", "avoir le droit de"], ["sollen", "devoir (consigne)"]] },
    { type: "trous", question: "Er ___ (können) schwimmen.", indice: "sait", reponses: ["kann"] },
    { type: "ordre", question: "Je sais bien nager.", mots: ["Ich", "kann", "gut", "schwimmen."], reponses: ["Ich kann gut schwimmen."] },
    { type: "trous", question: "Wir ___ (wollen) essen.", indice: "voulons", reponses: ["wollen"] },
    { type: "dictee", audio: "Ich muss jetzt gehen.", traduction: "Je dois partir maintenant.", reponses: ["Ich muss jetzt gehen."] },
    { type: "traduction", sens: "fr-en", question: "Peux-tu m'aider ?", reponses: ["Kannst du mir helfen?"] },
    { type: "ecoute", audio: "Sie will Ärztin werden.", traduction: "Elle veut devenir médecin.", options: ["Sie will Ärztin werden.", "Darf ich hier parken?", "Du sollst viel trinken."], reponse: "Sie will Ärztin werden." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'as pas le droit de fumer ici. »", options: ["Du darfst hier nicht rauchen.", "Du musst hier nicht rauchen.", "Du willst hier nicht rauchen."], reponse: "Du darfst hier nicht rauchen." },
    { type: "ordre", question: "Peux-tu m'aider ?", mots: ["Kannst", "du", "mir", "helfen?"], reponses: ["Kannst du mir helfen?"] },
    { type: "dictee", audio: "Du sollst viel trinken.", traduction: "Tu dois boire beaucoup.", reponses: ["Du sollst viel trinken."] },
  ],
});
