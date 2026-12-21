Cours.lecon("russe", {
  id: "a1-u01-l04",
  titre: "Merci, pardon : la politesse",
  objectifs: ["Remercier et répondre", "S'excuser et attirer l'attention", "Tutoyer ou vouvoyer : ты ou вы"],
  vocabulaire: [
    { id: "ru.spasibo", en: "Спасибо", fr: "merci", note: "« spa-si-ba » : le « о » final, sans accent, se dit « a ».", exemple: { en: "Спасибо большое!", fr: "Merci beaucoup !" } },
    { id: "ru.bolshoe-spasibo", en: "Большое спасибо", fr: "merci beaucoup" },
    { id: "ru.pozhaluysta", en: "Пожалуйста", fr: "s'il vous plaît / de rien", note: "Un seul mot pour les deux ! Se prononce « pa-jal-sta »." },
    { id: "ru.ne-za-chto", en: "Не за что", fr: "il n'y a pas de quoi", note: "« nié-za-chta »." },
    { id: "ru.izvinite", en: "Извините", fr: "excusez-moi / pardon", note: "Pour s'excuser ou pour aborder quelqu'un. Entre amis : « Извини »." },
    { id: "ru.prostite", en: "Простите", fr: "pardonnez-moi", note: "Un peu plus fort qu'« Извините »." },
    { id: "ru.nichego", en: "Ничего", fr: "ce n'est rien / pas grave", note: "Le « г » se prononce « v » : « ni-tchi-vo »." },
    { id: "ru.vy", en: "вы", fr: "vous", note: "Politesse, ou plusieurs personnes." },
    { id: "ru.ty", en: "ты", fr: "tu", note: "Amis, famille, enfants." },
    { id: "ru.ya-ne-ponimayu", en: "Я не понимаю", fr: "je ne comprends pas", note: "Не = ne… pas, toujours devant le verbe." },
    { id: "ru.vy-govorite-po-frantsuzski", en: "Вы говорите по-французски?", fr: "parlez-vous français ?" },
    { id: "ru.medlenno", en: "Медленно, пожалуйста", fr: "lentement, s'il vous plaît" },
    { id: "ru.mozhno", en: "Можно?", fr: "je peux ? / c'est permis ?", note: "Très pratique : en montrant une chaise, une photo, une porte…" },
  ],
  grammaire: `## Пожалуйста : deux sens
- Pour demander : *Чай, пожалуйста.* — Un thé, s'il vous plaît.
- Pour répondre à un merci : *Спасибо! — Пожалуйста!* — Merci ! — De rien !

## Ты ou вы ?
| | ты | вы |
|---|---|---|
| Qui ? | amis, famille, enfants, animaux | inconnus, aînés, collègues, plusieurs personnes |
| Pardon | *Извини* | *Извините* |
| Le nom | *Как тебя зовут?* | *Как вас зовут?* |

Le **-те** final est la marque du **вы** : *извини → извините*, *прости → простите*.

## La négation : не
*Не* se place juste **devant le mot nié** : *Я не понимаю* — je ne comprends pas.

## Le « о » qui devient « a »
Sans l'accent tonique, **о se prononce « a »** : *спасибо* « spa-si-ba », *хорошо* « kha-ra-cho ». C'est la règle de prononciation la plus importante du russe.`,
  exercices: [
    { type: "paires", paires: [["Спасибо", "merci"], ["Извините", "excusez-moi"], ["ты", "tu"], ["вы", "vous"]] },
    { type: "qcm", question: "Пожалуйста", audio: "Пожалуйста", options: ["s'il vous plaît / de rien", "merci", "pardon"], reponse: "s'il vous plaît / de rien" },
    { type: "qcm", consigne: "On vous dit « Спасибо ! ». Que répondez-vous ?", question: "Répondre à un merci", options: ["Пожалуйста!", "Извините!", "Здравствуйте!"], reponse: "Пожалуйста!" },
    { type: "qcm", consigne: "Vous parlez à votre professeur. Que dites-vous ?", question: "S'excuser", options: ["Извините!", "Извини!", "Пока!"], reponse: "Извините!", explication: "Avec un professeur, on vouvoie : la forme en -те, « Извините »." },
    { type: "traduction", sens: "fr-en", question: "Merci beaucoup !", reponses: ["Большое спасибо! / Спасибо большое!"] },
    { type: "ecoute", audio: "Я не понимаю", traduction: "Je ne comprends pas", options: ["Я не понимаю", "Не за что", "Ничего"], reponse: "Я не понимаю" },
    { type: "ordre", question: "Je ne comprends pas.", mots: ["Я", "не", "понимаю."], reponses: ["Я не понимаю."] },
    { type: "traduction", sens: "en-fr", question: "Вы говорите по-французски?", reponses: ["Parlez-vous français ? / Vous parlez français ? / Est-ce que vous parlez français ?"] },
    { type: "trous", question: "Медленно, ___ (s'il vous plaît)", indice: "s'il vous plaît", reponses: ["пожалуйста"] },
    { type: "dictee", audio: "Спасибо", traduction: "Merci", reponses: ["Спасибо"] },
    { type: "qcm", consigne: "Quelqu'un vous bouscule et s'excuse. Vous répondez :", question: "Ce n'est pas grave", options: ["Ничего!", "Можно?", "Привет!"], reponse: "Ничего!" },
    { type: "traduction", sens: "fr-en", question: "tu", reponses: ["ты"] },
    { type: "ecoute", audio: "Можно?", traduction: "Je peux ?", options: ["Можно?", "Ничего", "Нет"], reponse: "Можно?" },
    { type: "traduction", sens: "en-fr", question: "Не за что.", reponses: ["Il n'y a pas de quoi. / De rien."] },
    { type: "dictee", audio: "Извините", traduction: "Excusez-moi", reponses: ["Извините"] },
  ],
});
