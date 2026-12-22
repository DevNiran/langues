Cours.lecon("russe", {
  id: "b1-u02-l01",
  titre: "Прийти, уйти, войти : les préfixes",
  objectifs: ["Comprendre les préfixes de mouvement", "Former des paires d'aspect", "Choisir la préposition"],
  vocabulaire: [
    { id: "ru.prikhodit", en: "приходить", fr: "arriver / venir (à pied)", exemple: { en: "Он всегда приходит рано.", fr: "Il arrive toujours tôt." } },
    { id: "ru.uyekhat", en: "уехать", fr: "partir (en véhicule)", exemple: { en: "Она уехала в Италию.", fr: "Elle est partie en Italie." } },
    { id: "ru.voyti", en: "войти", fr: "entrer", exemple: { en: "Можно войти?", fr: "On peut entrer ?" } },
    { id: "ru.vyyti", en: "выйти", fr: "sortir", exemple: { en: "Я выйду на минуту.", fr: "Je sors une minute." } },
    { id: "ru.pereyti", en: "перейти", fr: "traverser", exemple: { en: "Перейдите через улицу здесь.", fr: "Traversez la rue ici." } },
    { id: "ru.zayti", en: "зайти", fr: "passer (chez)", exemple: { en: "Зайди ко мне вечером.", fr: "Passe chez moi ce soir." } },
  ],
  grammaire: `## Un préfixe, une direction
| Préfixe | Idée | Exemple |
|---|---|---|
| **при-** | arriver | *прийти, приехать* |
| **у-** | partir | *уйти, уехать* |
| **в-** | entrer | *войти, въехать* |
| **вы-** | sortir | *выйти, выехать* |
| **пере-** | traverser | *перейти* |
| **под-** | s'approcher | *подойти к* |
| **от-** | s'écarter | *отойти от* |
| **до-** | atteindre | *дойти до* |
| **за-** | passer en route | *зайти к* |
| **про-** | passer devant, à travers | *пройти мимо* |

## L'aspect
| Imperfectif | Perfectif |
|---|---|
| préfixe + **ходить** : *приходить* | préfixe + **йти** : *прийти* |
| préfixe + **езжать** : *приезжать* | préfixe + **ехать** : *приехать* |

## Au passé, une nuance
- *Анна **приходила**.* — Anna est passée (et repartie).
- *Анна **пришла**.* — Anna est arrivée (elle est là).`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle est arrivée (elle est là). »", options: ["Она пришла.", "Она приходила.", "Она ушла."], reponse: "Она пришла." },
    { type: "paires", paires: [["приходить", "arriver / venir (à pied)"], ["уехать", "partir (en véhicule)"], ["войти", "entrer"], ["выйти", "sortir"], ["перейти", "traverser"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "préfixe pour « sortir »", options: ["вы-", "в-", "у-"], reponse: "вы-" },
    { type: "ordre", question: "Il arrive toujours tôt.", mots: ["Он", "всегда", "приходит", "рано."], reponses: ["Он всегда приходит рано."] },
    { type: "trous", question: "Можно ___?", indice: "entrer", reponses: ["войти"] },
    { type: "dictee", audio: "Она уехала в Италию.", traduction: "Elle est partie en Italie.", reponses: ["Она уехала в Италию."] },
    { type: "trous", question: "Она ___ в Италию. (уехать)", indice: "est partie", reponses: ["уехала"] },
    { type: "ecoute", audio: "Я выйду на минуту.", traduction: "Je sors une minute.", options: ["Я выйду на минуту.", "Перейдите через улицу здесь.", "Зайди ко мне вечером."], reponse: "Я выйду на минуту." },
    { type: "traduction", sens: "fr-en", question: "Il est parti. (à pied)", reponses: ["Он ушёл."] },
    { type: "ordre", question: "Passe chez moi ce soir.", mots: ["Зайди", "ко", "мне", "вечером."], reponses: ["Зайди ко мне вечером."] },
    { type: "dictee", audio: "Перейдите через улицу здесь.", traduction: "Traversez la rue ici.", reponses: ["Перейдите через улицу здесь."] },
  ],
});
