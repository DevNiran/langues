Cours.lecon("russe", {
  id: "b1-u09-l01",
  titre: "По-моему, я согласен",
  objectifs: ["Donner une opinion", "Dire qu'on est d'accord ou non", "Nuancer"],
  vocabulaire: [
    { id: "ru.po-moyemu", en: "по-моему", fr: "à mon avis", exemple: { en: "По-моему, это хорошая идея.", fr: "À mon avis, c'est une bonne idée." } },
    { id: "ru.ya-schitayu-chto", en: "я считаю, что", fr: "je considère que", exemple: { en: "Я считаю, что он прав.", fr: "Je considère qu'il a raison." } },
    { id: "ru.soglasen", en: "согласен", fr: "d'accord (homme)", exemple: { en: "Я с вами полностью согласен.", fr: "Je suis entièrement d'accord avec vous." } },
    { id: "ru.mne-kazhetsya", en: "мне кажется", fr: "il me semble", exemple: { en: "Мне кажется, ты ошибаешься.", fr: "Il me semble que tu te trompes." } },
    { id: "ru.s-odnoy-storony", en: "с одной стороны", fr: "d'un côté", exemple: { en: "С одной стороны, это дорого.", fr: "D'un côté, c'est cher." } },
    { id: "ru.s-drugoy-storony", en: "с другой стороны", fr: "de l'autre", exemple: { en: "С другой стороны, это очень удобно.", fr: "De l'autre, c'est très pratique." } },
    { id: "ru.zavisit-ot", en: "зависит от", fr: "dépend de", exemple: { en: "Всё зависит от погоды.", fr: "Tout dépend de la météo." } },
  ],
  grammaire: `## Donner son avis
| Du plus simple au plus soigné | |
|---|---|
| *по-моему* | à mon avis |
| *мне кажется, что* | il me semble que |
| *я думаю, что* | je pense que |
| *я считаю, что* | je considère que |
| *на мой взгляд* | selon moi (soigné) |

*По-моему* existe aussi avec *по-твоему, по-вашему*, mais **pas** avec *он* : *по его мнению*.

## D'accord, pas d'accord
*согласен* s'accorde : *согласна* (femme), *согласны* (vous).
- *согласен **с** + instrumental* : *с тобой, с этим*
- *Я не согласен.* / *Я против.* / *Я за.*
- *Ты прав. Ты права. Вы правы.* — avoir raison
- *Не совсем так.* — Ce n'est pas tout à fait ça.

## Nuancer
- *скорее… чем…* — plutôt… que
- *в общем* — en gros ; *честно говоря* — franchement
- *Дело в том, что…* — le fait est que…
- *Это зависит **от** + génitif*`,
  exercices: [
    { type: "trous", question: "Я с ___ согласен. (ты)", indice: "avec toi", reponses: ["тобой"] },
    { type: "paires", paires: [["по-моему", "à mon avis"], ["я считаю, что", "je considère que"], ["согласен", "d'accord (homme)"], ["мне кажется", "il me semble"], ["с одной стороны", "d'un côté"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une femme dit « je suis d'accord » :", options: ["Я согласна.", "Я согласен.", "Я согласны."], reponse: "Я согласна." },
    { type: "ordre", question: "À mon avis, c'est une bonne idée.", mots: ["По-моему,", "это", "хорошая", "идея."], reponses: ["По-моему, это хорошая идея."] },
    { type: "trous", question: "Всё зависит ___ тебя.", indice: "de", reponses: ["от"] },
    { type: "dictee", audio: "Я считаю, что он прав.", traduction: "Je considère qu'il a raison.", reponses: ["Я считаю, что он прав."] },
    { type: "traduction", sens: "fr-en", question: "À mon avis, tu as raison. (à un homme)", reponses: ["По-моему, ты прав."] },
    { type: "ecoute", audio: "Я с вами полностью согласен.", traduction: "Je suis entièrement d'accord avec vous.", options: ["Я с вами полностью согласен.", "Мне кажется, ты ошибаешься.", "С одной стороны, это дорого."], reponse: "Я с вами полностью согласен." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« selon lui »", options: ["по его мнению", "по-егому", "по-ему"], reponse: "по его мнению" },
    { type: "ordre", question: "Tout dépend de la météo.", mots: ["Всё", "зависит", "от", "погоды."], reponses: ["Всё зависит от погоды."] },
    { type: "dictee", audio: "С другой стороны, это очень удобно.", traduction: "De l'autre, c'est très pratique.", reponses: ["С другой стороны, это очень удобно."] },
  ],
});
