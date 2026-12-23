Cours.lecon("russe", {
  id: "b1-u08-l01",
  titre: "Скажите, не забудьте : l'impératif",
  objectifs: ["Former l'impératif", "Choisir l'aspect à l'impératif", "Inviter à faire ensemble"],
  vocabulaire: [
    { id: "ru.skazhite-pozhaluysta", en: "скажите, пожалуйста", fr: "dites-moi, s'il vous plaît", exemple: { en: "Скажите, пожалуйста, где метро?", fr: "Dites-moi, s'il vous plaît, où est le métro ?" } },
    { id: "ru.podozhdite", en: "подождите", fr: "attendez", exemple: { en: "Подождите меня здесь.", fr: "Attendez-moi ici." } },
    { id: "ru.ne-zabud", en: "не забудь", fr: "n'oublie pas", exemple: { en: "Не забудь купить хлеб!", fr: "N'oublie pas d'acheter du pain !" } },
    { id: "ru.ne-volnuytes", en: "не волнуйтесь", fr: "ne vous inquiétez pas", exemple: { en: "Не волнуйтесь, всё будет хорошо.", fr: "Ne vous inquiétez pas, tout ira bien." } },
    { id: "ru.davay-poydyom", en: "давай пойдём", fr: "allons-y, si on allait", exemple: { en: "Давай пойдём в кино!", fr: "Si on allait au cinéma !" } },
    { id: "ru.pust", en: "пусть", fr: "que (il fasse)", exemple: { en: "Пусть он позвонит мне.", fr: "Qu'il m'appelle." } },
    { id: "ru.vam-luchshe", en: "вам лучше", fr: "vous feriez mieux de", exemple: { en: "Вам лучше взять такси.", fr: "Vous feriez mieux de prendre un taxi." } },
  ],
  grammaire: `## Former l'impératif
On part de *они* : *чита-ют → чита**й***, *говор-ят → говор**и***, *готов-ят → готов**ь***. On ajoute **-те** pour *вы*.

Irréguliers : *дай, ешь, пей, поезжай* (aller), *ляг*.

## L'aspect à l'impératif
| Situation | Aspect | Exemple |
|---|---|---|
| une demande précise | perfectif | ***Закройте** окно, пожалуйста.* |
| une invitation polie | imperfectif | ***Садитесь!** **Заходите!*** |
| une interdiction | imperfectif | *Не **открывайте** окно!* |
| une mise en garde | perfectif | *Не **упади**! Не **забудь**!* |

## Faisons-le ensemble
- *Давай**те** + perfectif futur* : *Давайте **посмотрим**.* — Regardons.
- *Давай**те** + infinitif imperfectif* : *Давайте **говорить** по-русски.*
- pour refuser : *Давайте **не будем** спорить.*

## Demander plus doucement
- *Не могли бы вы закрыть дверь?* — Pourriez-vous fermer la porte ?
- *Вы не скажете, который час?* — Vous n'auriez pas l'heure ?`,
  exercices: [
    { type: "trous", question: "Не ___ (забыть) паспорт! (ты)", indice: "oublie", reponses: ["забудь"] },
    { type: "paires", paires: [["скажите, пожалуйста", "dites-moi, s'il vous plaît"], ["подождите", "attendez"], ["не забудь", "n'oublie pas"], ["не волнуйтесь", "ne vous inquiétez pas"], ["давай пойдём", "allons-y, si on allait"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un ami arrive chez vous. Vous l'invitez à s'asseoir :", options: ["Садись!", "Сядь!", "Не садись!"], reponse: "Садись!" },
    { type: "ordre", question: "Dites-moi, s'il vous plaît, où est le métro ?", mots: ["Скажите,", "пожалуйста,", "где", "метро?"], reponses: ["Скажите, пожалуйста, где метро?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« N'ouvrez pas la fenêtre ! »", options: ["Не открывайте окно!", "Не откройте окно!", "Не открыть окно!"], reponse: "Не открывайте окно!" },
    { type: "dictee", audio: "Подождите меня здесь.", traduction: "Attendez-moi ici.", reponses: ["Подождите меня здесь."] },
    { type: "traduction", sens: "fr-en", question: "Dites-moi, s'il vous plaît, où est la gare ?", reponses: ["Скажите, пожалуйста, где вокзал? / Скажите, пожалуйста, где находится вокзал?"] },
    { type: "ecoute", audio: "Не забудь купить хлеб!", traduction: "N'oublie pas d'acheter du pain !", options: ["Не забудь купить хлеб!", "Не волнуйтесь, всё будет хорошо.", "Давай пойдём в кино!"], reponse: "Не забудь купить хлеб!" },
    { type: "trous", question: "___ он войдёт.", indice: "qu'il entre", reponses: ["Пусть / Пускай"] },
    { type: "ordre", question: "Vous feriez mieux de prendre un taxi.", mots: ["Вам", "лучше", "взять", "такси."], reponses: ["Вам лучше взять такси."] },
    { type: "dictee", audio: "Пусть он позвонит мне.", traduction: "Qu'il m'appelle.", reponses: ["Пусть он позвонит мне."] },
  ],
});
