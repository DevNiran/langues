Cours.lecon("espagnol", {
  id: "b2-u03-l02",
  titre: "Haya venido : le subjonctif passé",
  objectifs: ["Former le subjonctif passé", "Réagir à un fait accompli", "Le distinguer du présent"],
  vocabulaire: [
    { id: "es.que-hayas-venido", en: "que hayas venido", fr: "que tu sois venu", exemple: { en: "Qué bien que hayas venido.", fr: "C'est bien que tu sois venu." } },
    { id: "es.es-una-pena-que", en: "es una pena que", fr: "c'est dommage que", exemple: { en: "Es una pena que se haya ido.", fr: "C'est dommage qu'il soit parti." } },
    { id: "es.no-creo-que-haya", en: "no creo que haya", fr: "je ne crois pas qu'il ait", exemple: { en: "No creo que haya mentido.", fr: "Je ne crois pas qu'il ait menti." } },
    { id: "es.puede-que", en: "puede que", fr: "il se peut que", exemple: { en: "Puede que hayan perdido el tren.", fr: "Il se peut qu'ils aient raté le train." } },
    { id: "es.sentir-que", en: "sentir que", fr: "regretter que", exemple: { en: "Siento que no hayas podido venir.", fr: "Je regrette que tu n'aies pas pu venir." } },
    { id: "es.lograr", en: "lograr", fr: "réussir à", exemple: { en: "Me alegra que lo hayas logrado.", fr: "Je suis content que tu aies réussi." } },
  ],
  grammaire: `## Haber au subjonctif + participe
| | |
|---|---|
| *haya* | *llegado* |
| *hayas* | *comido* |
| *haya* | *dicho* |
| *hayamos* | *hecho* |
| *hayáis* | *visto* |
| *hayan* | *vuelto* |

## Présent ou passé ?
| Phrase | Le fait est… |
|---|---|
| *No creo que **venga**.* | à venir ou en cours |
| *No creo que **haya venido**.* | **déjà** passé |

## Ce qui l'appelle
Les mêmes déclencheurs qu'au présent : émotion (*me alegra que, siento que*), doute (*no creo que, puede que*), jugement (*es una pena que*).

## Avec cuando : l'avenir accompli
*Cuando **hayas terminado**, llámame.* — Quand tu **auras fini**, appelle-moi.`,
  exercices: [
    { type: "trous", question: "Me alegro de que ___ venido. (tú)", indice: "sois", reponses: ["hayas"] },
    { type: "paires", paires: [["que hayas venido", "que tu sois venu"], ["es una pena que", "c'est dommage que"], ["no creo que haya", "je ne crois pas qu'il ait"], ["puede que", "il se peut que"], ["sentir que", "regretter que"]] },
    { type: "trous", question: "No creo que ellos ___ mentido.", indice: "aient", reponses: ["hayan"] },
    { type: "ordre", question: "C'est bien que tu sois venu.", mots: ["Qué", "bien", "que", "hayas", "venido."], reponses: ["Qué bien que hayas venido."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quand tu auras fini »", options: ["Cuando hayas terminado", "Cuando habrás terminado", "Cuando has terminado mañana"], reponse: "Cuando hayas terminado" },
    { type: "dictee", audio: "Es una pena que se haya ido.", traduction: "C'est dommage qu'il soit parti.", reponses: ["Es una pena que se haya ido."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Puede que hayan perdido el tren. »", options: ["Ils ont peut-être raté le train.", "Ils peuvent rater le train.", "Ils ont pu prendre le train."], reponse: "Ils ont peut-être raté le train." },
    { type: "ecoute", audio: "No creo que haya mentido.", traduction: "Je ne crois pas qu'il ait menti.", options: ["No creo que haya mentido.", "Puede que hayan perdido el tren.", "Siento que no hayas podido venir."], reponse: "No creo que haya mentido." },
    { type: "traduction", sens: "fr-en", question: "C'est dommage qu'il soit parti.", reponses: ["Es una pena que se haya ido. / Es una lástima que se haya ido. / Qué pena que se haya ido."] },
    { type: "ordre", question: "Je suis content que tu aies réussi.", mots: ["Me", "alegra", "que", "lo", "hayas", "logrado."], reponses: ["Me alegra que lo hayas logrado."] },
    { type: "dictee", audio: "Siento que no hayas podido venir.", traduction: "Je regrette que tu n'aies pas pu venir.", reponses: ["Siento que no hayas podido venir."] },
  ],
});
