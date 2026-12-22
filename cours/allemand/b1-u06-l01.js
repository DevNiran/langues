Cours.lecon("allemand", {
  id: "b1-u06-l01",
  titre: "Warten auf",
  objectifs: ["Associer verbe et préposition", "Former darauf", "Poser la question avec worauf"],
  vocabulaire: [
    { id: "de.warten-auf", en: "warten auf", fr: "attendre", exemple: { en: "Ich warte auf den Bus.", fr: "J'attends le bus." } },
    { id: "de.denken-an", en: "denken an", fr: "penser à", exemple: { en: "Sie denkt oft an ihn.", fr: "Elle pense souvent à lui." } },
    { id: "de.sich-interessieren-fur", en: "sich interessieren für", fr: "s'intéresser à", exemple: { en: "Er interessiert sich für Kunst.", fr: "Il s'intéresse à l'art." } },
    { id: "de.darauf", en: "darauf", fr: "y / là-dessus", exemple: { en: "Ich freue mich darauf.", fr: "Je m'en réjouis d'avance." } },
    { id: "de.worauf", en: "worauf", fr: "sur quoi / qu'est-ce que", exemple: { en: "Worauf wartest du noch?", fr: "Qu'est-ce que tu attends encore ?" } },
    { id: "de.sprechen-uber", en: "sprechen über", fr: "parler de", exemple: { en: "Wir sprechen über Politik.", fr: "Nous parlons de politique." } },
  ],
  grammaire: `## À apprendre ensemble
| Verbe | Cas | Sens |
|---|---|---|
| *warten **auf*** | acc. | attendre |
| *denken **an*** | acc. | penser à |
| *sich freuen **auf / über*** | acc. | se réjouir (à venir / de) |
| *sich kümmern **um*** | acc. | s'occuper de |
| *sprechen **mit / über*** | dat. / acc. | parler avec / de |
| *träumen **von*** | dat. | rêver de |
| *teilnehmen **an*** | dat. | participer à |
| *Angst haben **vor*** | dat. | avoir peur de |

## Chose ou personne ?
| | Chose | Personne |
|---|---|---|
| reprise | ***darauf**, **daran**, **damit*** | *auf ihn, an sie, mit ihr* |
| question | ***worauf?**, **woran?*** | *auf wen? an wen?* |

*da(r)-* + préposition ; le **r** apparaît devant une voyelle.`,
  exercices: [
    { type: "trous", question: "Ich warte ___ den Bus.", indice: "préposition", reponses: ["auf"] },
    { type: "paires", paires: [["warten auf", "attendre"], ["denken an", "penser à"], ["sich interessieren für", "s'intéresser à"], ["darauf", "y / là-dessus"], ["worauf", "sur quoi / qu'est-ce que"]] },
    { type: "trous", question: "Sie denkt ___ ihn.", indice: "préposition", reponses: ["an"] },
    { type: "ordre", question: "J'attends le bus.", mots: ["Ich", "warte", "auf", "den", "Bus."], reponses: ["Ich warte auf den Bus."] },
    { type: "trous", question: "___ wartest du? Auf den Bus.", indice: "qu'est-ce que", reponses: ["Worauf"] },
    { type: "dictee", audio: "Sie denkt oft an ihn.", traduction: "Elle pense souvent à lui.", reponses: ["Sie denkt oft an ihn."] },
    { type: "traduction", sens: "fr-en", question: "Je m'intéresse à l'art.", reponses: ["Ich interessiere mich für Kunst."] },
    { type: "ecoute", audio: "Er interessiert sich für Kunst.", traduction: "Il s'intéresse à l'art.", options: ["Er interessiert sich für Kunst.", "Ich freue mich darauf.", "Worauf wartest du noch?"], reponse: "Er interessiert sich für Kunst." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'en rêve. » (chose)", options: ["Ich träume davon.", "Ich träume von ihm.", "Ich träume daran."], reponse: "Ich träume davon." },
    { type: "ordre", question: "Nous parlons de politique.", mots: ["Wir", "sprechen", "über", "Politik."], reponses: ["Wir sprechen über Politik."] },
    { type: "dictee", audio: "Worauf wartest du noch?", traduction: "Qu'est-ce que tu attends encore ?", reponses: ["Worauf wartest du noch?"] },
  ],
});
