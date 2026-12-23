Cours.lecon("russe", {
  id: "c2-u01-l02",
  titre: "Les proverbes",
  objectifs: ["Retenir des proverbes", "Trouver l'équivalent français", "Les glisser au bon moment"],
  vocabulaire: [
    { id: "ru.tishe-yedesh-dalshe-budesh", en: "тише едешь, дальше будешь", fr: "qui va lentement va sûrement", exemple: { en: "Тише едешь, дальше будешь.", fr: "Qui va lentement va sûrement." } },
    { id: "ru.poslovitsa", en: "пословица", fr: "proverbe", exemple: { en: "Это старая русская пословица.", fr: "C'est un vieux proverbe russe." } },
    { id: "ru.doveryay-no-proveryay", en: "доверяй, но проверяй", fr: "la confiance n'exclut pas le contrôle", exemple: { en: "Доверяй, но проверяй.", fr: "Fais confiance, mais vérifie." } },
    { id: "ru.v-gostyakh-khorosho-a-doma-luchshe", en: "в гостях хорошо, а дома лучше", fr: "on n'est jamais si bien que chez soi", exemple: { en: "В гостях хорошо, а дома лучше.", fr: "On est bien ailleurs, mais mieux chez soi." } },
    { id: "ru.pervyy-blin-komom", en: "первый блин комом", fr: "la première fois est toujours ratée", note: "Mot à mot : la première crêpe est en boule.", exemple: { en: "Не грусти, первый блин комом.", fr: "Ne sois pas triste, la première fois est toujours ratée." } },
    { id: "ru.luchshe-pozdno-chem-nikogda", en: "лучше поздно, чем никогда", fr: "mieux vaut tard que jamais", exemple: { en: "Лучше поздно, чем никогда.", fr: "Mieux vaut tard que jamais." } },
  ],
  grammaire: `## Presque comme en français
| Russe | Français |
|---|---|
| *Лучше поздно, чем никогда.* | Mieux vaut tard que jamais. |
| *Нет дыма без огня.* | Il n'y a pas de fumée sans feu. |
| *Аппетит приходит во время еды.* | L'appétit vient en mangeant. |

## Une autre image
| Russe | Mot à mot | Sens |
|---|---|---|
| *Без труда не вытащишь и рыбку из пруда.* | sans effort, on ne sort même pas un petit poisson de l'étang | on n'a rien sans peine |
| *Повторение — мать учения.* | la répétition est la mère de l'étude | c'est en répétant qu'on apprend |
| *Волков бояться — в лес не ходить.* | craindre les loups, c'est ne pas aller en forêt | qui ne risque rien n'a rien |

## Dans la conversation
On cite souvent **la première moitié** seulement : *Ну, без труда…* et chacun complète. Pour l'annoncer : *Как говорится, …* — Comme on dit, …`,
  exercices: [
    { type: "trous", question: "Доверяй, но ___.", indice: "vérifie", reponses: ["проверяй"] },
    { type: "paires", paires: [["тише едешь, дальше будешь", "qui va lentement va sûrement"], ["пословица", "proverbe"], ["доверяй, но проверяй", "la confiance n'exclut pas le contrôle"], ["в гостях хорошо, а дома лучше", "on n'est jamais si bien que chez soi"], ["первый блин комом", "la première fois est toujours ratée"]] },
    { type: "trous", question: "В гостях хорошо, а дома ___.", indice: "mieux", reponses: ["лучше"] },
    { type: "ordre", question: "Qui va lentement va sûrement.", mots: ["Тише", "едешь,", "дальше", "будешь."], reponses: ["Тише едешь, дальше будешь."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un ami rate son premier essai :", options: ["Первый блин комом.", "Нет дыма без огня.", "В гостях хорошо, а дома лучше."], reponse: "Первый блин комом." },
    { type: "dictee", audio: "Это старая русская пословица.", traduction: "C'est un vieux proverbe russe.", reponses: ["Это старая русская пословица."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Без труда не вытащишь и рыбку из пруда. »", options: ["On n'a rien sans peine.", "Il ne faut pas pêcher ici.", "Qui va lentement va sûrement."], reponse: "On n'a rien sans peine." },
    { type: "ecoute", audio: "Доверяй, но проверяй.", traduction: "Fais confiance, mais vérifie.", options: ["Доверяй, но проверяй.", "В гостях хорошо, а дома лучше.", "Не грусти, первый блин комом."], reponse: "Доверяй, но проверяй." },
    { type: "traduction", sens: "fr-en", question: "Mieux vaut tard que jamais.", reponses: ["Лучше поздно, чем никогда."] },
    { type: "ordre", question: "Mieux vaut tard que jamais.", mots: ["Лучше", "поздно,", "чем", "никогда."], reponses: ["Лучше поздно, чем никогда."] },
    { type: "dictee", audio: "Не грусти, первый блин комом.", traduction: "Ne sois pas triste, la première fois est toujours ratée.", reponses: ["Не грусти, первый блин комом."] },
  ],
});
