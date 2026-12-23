Cours.lecon("anglais", {
  id: "b1-u02-l02",
  titre: "Be used to, get used to : être habitué",
  objectifs: ["Dire qu'on est habitué", "Dire qu'on s'habitue", "Ne plus confondre avec used to"],
  vocabulaire: [
    { id: "en.be-used-to", en: "be used to", fr: "être habitué à", exemple: { en: "I'm used to the noise.", fr: "Je suis habitué au bruit." } },
    { id: "en.get-used-to", en: "get used to", fr: "s'habituer à", exemple: { en: "You'll get used to it.", fr: "Tu t'y habitueras." } },
    { id: "en.take-time", en: "take time", fr: "prendre du temps", exemple: { en: "It takes time to adapt.", fr: "Il faut du temps pour s'adapter." } },
    { id: "en.adapt", en: "adapt", fr: "s'adapter", exemple: { en: "She adapted quickly to her new job.", fr: "Elle s'est vite adaptée à son nouveau travail." } },
    { id: "en.strange", en: "strange", fr: "étrange", exemple: { en: "The food seemed strange at first.", fr: "La nourriture semblait étrange au début." } },
    { id: "en.at-first", en: "at first", fr: "au début", exemple: { en: "At first, everything was difficult.", fr: "Au début, tout était difficile." } },
  ],
  grammaire: `## Trois formes à ne pas mélanger
| Forme | Sens |
|---|---|
| *I **used to** drive.* | Avant, je conduisais. |
| *I**'m used to** driv**ing**.* | J'ai l'habitude de conduire. |
| *I**'m getting used to** driv**ing**.* | Je m'y habitue. |

## Pourquoi -ing ?
Dans *be / get used to*, **to** est une préposition. Elle est suivie d'un nom ou d'un verbe en **-ing** :
- *I'm used to **the cold**.*
- *I'm used to **getting up** early.*

## À tous les temps
| Temps | Exemple |
|---|---|
| présent | *I'm not used to it.* |
| passé | *I **wasn't used to** driving on the left.* |
| présent perfect | *I**'ve got used to** it.* |
| futur | *You**'ll get used to** it.* |

## D'autres « to » suivis de -ing
*look forward **to** seeing*, *object **to** paying* (s'opposer à), *be opposed **to** building*`,
  exercices: [
    { type: "trous", question: "She's used to ___ (get up) early.", indice: "se lever", reponses: ["getting up"] },
    { type: "paires", paires: [["be used to", "être habitué à"], ["get used to", "s'habituer à"], ["take time", "prendre du temps"], ["adapt", "s'adapter"], ["strange", "étrange"]] },
    { type: "traduction", sens: "fr-en", question: "Tu t'y habitueras.", reponses: ["You'll get used to it. / You will get used to it."] },
    { type: "ordre", question: "Je suis habitué au bruit.", mots: ["I'm", "used", "to", "the", "noise."], reponses: ["I'm used to the noise."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai l'habitude de travailler la nuit. »", options: ["I'm used to working at night.", "I used to work at night.", "I'm used to work at night."], reponse: "I'm used to working at night." },
    { type: "dictee", audio: "You'll get used to it.", traduction: "Tu t'y habitueras.", reponses: ["You'll get used to it. / You will get used to it."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I'm getting used to it. »", options: ["Je m'y habitue.", "Je l'utilisais.", "Je l'ai utilisé."], reponse: "Je m'y habitue." },
    { type: "ecoute", audio: "It takes time to adapt.", traduction: "Il faut du temps pour s'adapter.", options: ["It takes time to adapt.", "She adapted quickly to her new job.", "The food seemed strange at first."], reponse: "It takes time to adapt." },
    { type: "trous", question: "At ___, everything was strange.", indice: "au début", reponses: ["first"] },
    { type: "ordre", question: "Au début, tout était difficile.", mots: ["At", "first,", "everything", "was", "difficult."], reponses: ["At first, everything was difficult."] },
    { type: "dictee", audio: "The food seemed strange at first.", traduction: "La nourriture semblait étrange au début.", reponses: ["The food seemed strange at first."] },
  ],
});
