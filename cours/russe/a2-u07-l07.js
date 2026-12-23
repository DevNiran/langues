Cours.lecon("russe", {
  id: "a2-u07-l07",
  titre: "Он сказал, что… : rapporter des paroles",
  objectifs: ["Rapporter une phrase", "Rapporter une question", "Rapporter un ordre"],
  vocabulaire: [
    { id: "ru.skazat", en: "сказать", fr: "dire (une fois)", exemple: { en: "Он сказал, что он устал.", fr: "Il a dit qu'il était fatigué." } },
    { id: "ru.sprosit", en: "спросить", fr: "demander (une question)", exemple: { en: "Она спросила, где вокзал.", fr: "Elle a demandé où était la gare." } },
    { id: "ru.poprosit", en: "попросить", fr: "demander (un service)", exemple: { en: "Он попросил меня помочь.", fr: "Il m'a demandé d'aider." } },
    { id: "ru.otvetit", en: "ответить", fr: "répondre", exemple: { en: "Я ответил, что не знаю.", fr: "J'ai répondu que je ne savais pas." } },
    { id: "ru.dumat-chto", en: "думать, что", fr: "penser que", exemple: { en: "Я думаю, что ты прав.", fr: "Je pense que tu as raison." } },
    { id: "ru.chtoby-a2-u07-l07", en: "чтобы", fr: "pour que / que (ordre)", exemple: { en: "Мама сказала, чтобы я пришёл.", fr: "Maman a dit que je vienne." } },
  ],
  grammaire: `## Le temps ne change pas
Le russe garde le temps des paroles directes :
| Paroles | Rapportées |
|---|---|
| *« Я **устал**. »* | *Он сказал, что он **устал**.* |
| *« Я **работаю**. »* | *Он сказал, что он **работает**.* |
| *« Я **приду**. »* | *Он сказал, что **придёт**.* |

Il a dit qu'il **travaillait** → *что он **работает*** : au présent !

## Les questions : ли
- avec un mot interrogatif : *Она спросила, **где** он живёт.*
- oui ou non : verbe + ***ли*** : *Он спросил, знаю **ли** я её.* — Il a demandé si je la connaissais.

*Если* n'est jamais le « si » d'une question.

## Les ordres : чтобы + passé
*Он сказал, **чтобы** я **ждал**.* — Il m'a dit d'attendre.

## Demander : deux verbes
*спросить* (une question) ; *попросить* (un service, un objet)`,
  exercices: [
    { type: "trous", question: "Он сказал, ___ он устал.", indice: "que", reponses: ["что"] },
    { type: "paires", paires: [["сказать", "dire (une fois)"], ["спросить", "demander (une question)"], ["попросить", "demander (un service)"], ["ответить", "répondre"], ["думать, что", "penser que"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il a dit qu'il travaillait. »", options: ["Он сказал, что он работает.", "Он сказал, что он работал бы.", "Он сказал, если он работает."], reponse: "Он сказал, что он работает." },
    { type: "ordre", question: "Il a dit qu'il était fatigué.", mots: ["Он", "сказал,", "что", "он", "устал."], reponses: ["Он сказал, что он устал."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il a demandé si je la connaissais. »", options: ["Он спросил, знаю ли я её.", "Он спросил, если я её знаю.", "Он попросил, что я её знаю."], reponse: "Он спросил, знаю ли я её." },
    { type: "dictee", audio: "Она спросила, где вокзал.", traduction: "Elle a demandé où était la gare.", reponses: ["Она спросила, где вокзал."] },
    { type: "trous", question: "Мама сказала, ___ я пришёл.", indice: "que (ordre)", reponses: ["чтобы"] },
    { type: "ecoute", audio: "Он попросил меня помочь.", traduction: "Il m'a demandé d'aider.", options: ["Он попросил меня помочь.", "Я ответил, что не знаю.", "Я думаю, что ты прав."], reponse: "Он попросил меня помочь." },
    { type: "traduction", sens: "fr-en", question: "Je pense que tu as raison.", reponses: ["Я думаю, что ты прав. / Я думаю, что ты права."] },
    { type: "ordre", question: "Maman a dit que je vienne.", mots: ["Мама", "сказала,", "чтобы", "я", "пришёл."], reponses: ["Мама сказала, чтобы я пришёл."] },
    { type: "dictee", audio: "Я думаю, что ты прав.", traduction: "Je pense que tu as raison.", reponses: ["Я думаю, что ты прав."] },
  ],
});
