Cours.lecon("russe", {
  id: "a2-u06-l02",
  titre: "Транспорт, врач",
  objectifs: ["Demander son chemin", "Prendre les transports", "Dire où on a mal"],
  vocabulaire: [
    { id: "ru.kak-proyti", en: "как пройти", fr: "comment aller (à pied)", exemple: { en: "Как пройти к метро?", fr: "Comment aller au métro ?" } },
    { id: "ru.ostanovka", en: "остановка", fr: "arrêt", exemple: { en: "Скоро будет наша остановка.", fr: "Ce sera bientôt notre arrêt." } },
    { id: "ru.napravo", en: "направо", fr: "à droite", exemple: { en: "Идите прямо, потом направо.", fr: "Allez tout droit, puis à droite." } },
    { id: "ru.u-menya-bolit", en: "у меня болит", fr: "j'ai mal à", exemple: { en: "У меня болит голова.", fr: "J'ai mal à la tête." } },
    { id: "ru.apteka", en: "аптека", fr: "pharmacie", exemple: { en: "Где здесь аптека?", fr: "Où y a-t-il une pharmacie ici ?" } },
    { id: "ru.pomogite", en: "помогите", fr: "au secours / aidez-moi", exemple: { en: "Помогите мне, пожалуйста!", fr: "Aidez-moi, s'il vous plaît !" } },
  ],
  grammaire: `## Le chemin
| Russe | Français |
|---|---|
| *прямо* | tout droit |
| *направо / налево* | à droite / à gauche |
| *рядом* | à côté |
| *далеко / близко* | loin / près |

*Как **пройти**…?* (à pied), *Как **доехать до**…?* (en transport)

## Dans le métro
- *Осторожно, двери закрываются.* — Attention, les portes se ferment.
- *Вы выходите?* — Vous descendez ? (pour passer)

## Chez le médecin
- *У меня **болит** живот.* — J'ai mal au ventre.
- *У меня **болят** зубы.* — J'ai mal aux dents.
- *У меня температура.* — J'ai de la fièvre.
- *У меня аллергия на…* — Je suis allergique à…

*голова* (tête), *горло* (gorge), *спина* (dos), *нога* (jambe), *рука* (bras, main)

*Выздоравливайте!* — Bon rétablissement !`,
  exercices: [
    { type: "trous", question: "У меня ___ голова.", indice: "mal", reponses: ["болит"] },
    { type: "paires", paires: [["как пройти", "comment aller (à pied)"], ["остановка", "arrêt"], ["направо", "à droite"], ["у меня болит", "j'ai mal à"], ["аптека", "pharmacie"]] },
    { type: "trous", question: "У меня ___ зубы.", indice: "mal (pluriel)", reponses: ["болят"] },
    { type: "ordre", question: "Comment aller au métro ?", mots: ["Как", "пройти", "к", "метро?"], reponses: ["Как пройти к метро?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« налево »", options: ["à gauche", "à droite", "tout droit"], reponse: "à gauche" },
    { type: "dictee", audio: "Скоро будет наша остановка.", traduction: "Ce sera bientôt notre arrêt.", reponses: ["Скоро будет наша остановка."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Вы выходите? » dans le métro", options: ["Vous descendez ?", "Vous montez ?", "Vous sortez ce soir ?"], reponse: "Vous descendez ?" },
    { type: "ecoute", audio: "Идите прямо, потом направо.", traduction: "Allez tout droit, puis à droite.", options: ["Идите прямо, потом направо.", "У меня болит голова.", "Где здесь аптека?"], reponse: "Идите прямо, потом направо." },
    { type: "traduction", sens: "fr-en", question: "Où y a-t-il une pharmacie ici ?", reponses: ["Где здесь аптека?"] },
    { type: "ordre", question: "Aidez-moi, s'il vous plaît !", mots: ["Помогите", "мне,", "пожалуйста!"], reponses: ["Помогите мне, пожалуйста!"] },
    { type: "dictee", audio: "Где здесь аптека?", traduction: "Où y a-t-il une pharmacie ici ?", reponses: ["Где здесь аптека?"] },
  ],
});
