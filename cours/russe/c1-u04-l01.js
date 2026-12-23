Cours.lecon("russe", {
  id: "c1-u04-l01",
  titre: "Котик, домище : les suffixes",
  objectifs: ["Comprendre les diminutifs", "Sentir l'affection ou le mépris", "Deviner un mot par sa racine"],
  vocabulaire: [
    { id: "ru.minutochka", en: "минуточка", fr: "petite minute", exemple: { en: "Подождите минуточку, пожалуйста.", fr: "Attendez une petite minute, s'il vous plaît." } },
    { id: "ru.kotik", en: "котик", fr: "chaton, mon chou", exemple: { en: "Какой милый котик у вас!", fr: "Quel mignon petit chat vous avez !" } },
    { id: "ru.solnyshko", en: "солнышко", fr: "petit soleil, mon ange", exemple: { en: "Доброе утро, моё солнышко!", fr: "Bonjour, mon petit soleil !" } },
    { id: "ru.vodichka", en: "водичка", fr: "un peu d'eau", exemple: { en: "Хочешь холодной водички?", fr: "Tu veux un peu d'eau fraîche ?" } },
    { id: "ru.domishche", en: "домище", fr: "énorme maison", exemple: { en: "У них не дом, а домище!", fr: "Ce n'est pas une maison qu'ils ont, c'est un palais !" } },
    { id: "ru.knizhka", en: "книжка", fr: "petit livre, bouquin", exemple: { en: "Дай почитать эту книжку.", fr: "Prête-moi ce bouquin." } },
  ],
  grammaire: `## Petit et tendre
| Suffixe | Exemple |
|---|---|
| *-ик, -чик* | *домик, стульчик* |
| *-ок, -ёк* | *сынок, огонёк* |
| *-ка, -очка* | *ручка, ночка, звёздочка* |
| *-ушка, -юшка* | *бабушка, хлебушек* |

À l'oral, ils rendent surtout la phrase **aimable** : *кофеёк, чаёк, минуточку, счётик* chez un serveur poli.

## Gros ou méprisant
- *-ище, -ина* : *домище, холодина* (un froid de canard)
- *-ишка* : *городишко* (un trou perdu)

## Les prénoms
*Мария → Маша → Машенька* (tendre) → *Машка* (familier, parfois rude). *Александр → Саша, Шура* ; *Дмитрий → Дима* ; *Евгений → Женя*.

## Des familles de mots
Une racine, des dizaines de mots. Avec **-уч-** (apprendre) :
*учить, учитель, ученик, учёба, учебник, учёный, научить, изучать, научный*

Avec **-ход-** : *вход* entrée, *выход* sortie, *переход* passage, *доход* revenu, *расход* dépense, *подход* approche, *исход* issue.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« У них не дом, а домище! »", options: ["C'est une maison immense.", "C'est une petite maison.", "Ils n'ont pas de maison."], reponse: "C'est une maison immense." },
    { type: "paires", paires: [["минуточка", "petite minute"], ["котик", "chaton, mon chou"], ["солнышко", "petit soleil, mon ange"], ["водичка", "un peu d'eau"], ["домище", "énorme maison"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus tendre :", options: ["Машенька", "Машка", "Мария"], reponse: "Машенька" },
    { type: "ordre", question: "Attendez une petite minute, s'il vous plaît.", mots: ["Подождите", "минуточку,", "пожалуйста."], reponses: ["Подождите минуточку, пожалуйста."] },
    { type: "trous", question: "Подождите ___, пожалуйста.", indice: "petite minute", reponses: ["минуточку / минутку"] },
    { type: "dictee", audio: "Какой милый котик у вас!", traduction: "Quel mignon petit chat vous avez !", reponses: ["Какой милый котик у вас!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "доход / расход", options: ["revenu / dépense", "entrée / sortie", "dépense / revenu"], reponse: "revenu / dépense" },
    { type: "ecoute", audio: "Доброе утро, моё солнышко!", traduction: "Bonjour, mon petit soleil !", options: ["Доброе утро, моё солнышко!", "Хочешь холодной водички?", "У них не дом, а домище!"], reponse: "Доброе утро, моё солнышко!" },
    { type: "traduction", sens: "fr-en", question: "Attendez une petite minute.", reponses: ["Подождите минуточку. / Подождите минутку. / Подожди минуточку. / Подожди минутку."] },
    { type: "ordre", question: "Prête-moi ce bouquin.", mots: ["Дай", "почитать", "эту", "книжку."], reponses: ["Дай почитать эту книжку."] },
    { type: "dictee", audio: "У них не дом, а домище!", traduction: "Ce n'est pas une maison qu'ils ont, c'est un palais !", reponses: ["У них не дом, а домище!"] },
  ],
});
