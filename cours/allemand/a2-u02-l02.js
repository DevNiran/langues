Cours.lecon("allemand", {
  id: "a2-u02-l02",
  titre: "Konnte, musste : les modaux au passé",
  objectifs: ["Conjuguer les modaux au passé", "Raconter une obligation", "Oublier le tréma"],
  vocabulaire: [
    { id: "de.ich-konnte", en: "ich konnte", fr: "je pouvais", exemple: { en: "Ich konnte nicht schlafen.", fr: "Je ne pouvais pas dormir." } },
    { id: "de.ich-musste", en: "ich musste", fr: "je devais / j'ai dû", exemple: { en: "Er musste lange warten.", fr: "Il a dû attendre longtemps." } },
    { id: "de.ich-wollte", en: "ich wollte", fr: "je voulais", exemple: { en: "Ich wollte dich anrufen.", fr: "Je voulais t'appeler." } },
    { id: "de.ich-durfte", en: "ich durfte", fr: "j'avais le droit de", exemple: { en: "Wir durften nicht fernsehen.", fr: "Nous n'avions pas le droit de regarder la télé." } },
    { id: "de.ich-sollte", en: "ich sollte", fr: "je devais (consigne)", exemple: { en: "Du solltest doch einkaufen!", fr: "Tu devais pourtant faire les courses !" } },
    { id: "de.als-kind", en: "als Kind", fr: "enfant, quand j'étais petit", exemple: { en: "Als Kind wollte ich fliegen.", fr: "Enfant, je voulais voler." } },
  ],
  grammaire: `## Sans tréma, + -te
| Infinitif | ich, er | wir, sie |
|---|---|---|
| *k**ö**nnen* | *k**o**nnte* | *konnten* |
| *m**ü**ssen* | *m**u**sste* | *mussten* |
| *d**ü**rfen* | *d**u**rfte* | *durften* |
| *wollen* | *wollte* | *wollten* |
| *sollen* | *sollte* | *sollten* |
| *m**ö**gen* | *mochte* | *mochten* |

*du konn**test**, ihr konn**tet***

## Le tréma change tout
*ich k**o**nnte* — je pouvais (passé) ; *ich k**ö**nnte* — je pourrais (politesse, hypothèse)

## Toujours la pince
*Ich **musste** gestern lange **arbeiten**.* — On préfère cette forme au parfait, même à l'oral.

## Möchte au passé = wollte
*Ich möchte gehen.* → *Ich **wollte** gehen.*`,
  exercices: [
    { type: "trous", question: "Er ___ (müssen) warten.", indice: "a dû", reponses: ["musste"] },
    { type: "paires", paires: [["ich konnte", "je pouvais"], ["ich musste", "je devais / j'ai dû"], ["ich wollte", "je voulais"], ["ich durfte", "j'avais le droit de"], ["ich sollte", "je devais (consigne)"]] },
    { type: "trous", question: "Wir ___ (können) nicht kommen.", indice: "pouvions", reponses: ["konnten"] },
    { type: "ordre", question: "Je ne pouvais pas dormir.", mots: ["Ich", "konnte", "nicht", "schlafen."], reponses: ["Ich konnte nicht schlafen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je voulais t'appeler. »", options: ["Ich wollte dich anrufen.", "Ich möchtete dich anrufen.", "Ich will dich anrufen."], reponse: "Ich wollte dich anrufen." },
    { type: "dictee", audio: "Er musste lange warten.", traduction: "Il a dû attendre longtemps.", reponses: ["Er musste lange warten."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ich konnte »", options: ["je pouvais", "je pourrais", "je peux"], reponse: "je pouvais" },
    { type: "ecoute", audio: "Ich wollte dich anrufen.", traduction: "Je voulais t'appeler.", options: ["Ich wollte dich anrufen.", "Wir durften nicht fernsehen.", "Du solltest doch einkaufen!"], reponse: "Ich wollte dich anrufen." },
    { type: "traduction", sens: "fr-en", question: "Je ne pouvais pas dormir.", reponses: ["Ich konnte nicht schlafen."] },
    { type: "ordre", question: "Enfant, je voulais voler.", mots: ["Als", "Kind", "wollte", "ich", "fliegen."], reponses: ["Als Kind wollte ich fliegen."] },
    { type: "dictee", audio: "Du solltest doch einkaufen!", traduction: "Tu devais pourtant faire les courses !", reponses: ["Du solltest doch einkaufen!"] },
  ],
});
