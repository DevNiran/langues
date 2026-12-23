Cours.lecon("russe", {
  id: "a2-u06-l02",
  titre: "Транспорт : se déplacer",
  objectifs: ["Demander son chemin", "Comprendre les directions", "Prendre les transports"],
  vocabulaire: [
    { id: "ru.kak-proyti", en: "как пройти", fr: "comment aller (à pied)", exemple: { en: "Как пройти к метро?", fr: "Comment aller au métro ?" } },
    { id: "ru.ostanovka", en: "остановка", fr: "arrêt", exemple: { en: "Скоро будет наша остановка.", fr: "Ce sera bientôt notre arrêt." } },
    { id: "ru.napravo", en: "направо", fr: "à droite", exemple: { en: "Идите прямо, потом направо.", fr: "Allez tout droit, puis à droite." } },
    { id: "ru.nalevo", en: "налево", fr: "à gauche", exemple: { en: "На углу поверните налево.", fr: "Au coin, tournez à gauche." } },
    { id: "ru.peresadka", en: "пересадка", fr: "correspondance", exemple: { en: "Вам нужно сделать пересадку.", fr: "Vous devez faire une correspondance." } },
    { id: "ru.bilet", en: "билет", fr: "billet", exemple: { en: "Один билет до Казани, пожалуйста.", fr: "Un billet pour Kazan, s'il vous plaît." } },
    { id: "ru.opozdat-a2-u06-l02", en: "опоздать", fr: "être en retard, rater", exemple: { en: "Я боюсь опоздать на поезд.", fr: "J'ai peur de rater le train." } },
  ],
  grammaire: `## Le chemin
| Russe | Français |
|---|---|
| *прямо* | tout droit |
| *направо / налево* | à droite / à gauche |
| *рядом* | à côté |
| *далеко / близко* | loin / près |

## Deux questions
- *Как **пройти к** метро?* — à pied, ***к*** + datif
- *Как **доехать до** вокзала?* — en transport, ***до*** + génitif

## Dans le métro
- *Осторожно, двери закрываются.* — Attention, les portes se ferment.
- *Следующая станция…* — Prochaine station…
- *Вы выходите?* — Vous descendez ? (pour passer)

## À la gare
- *билет **туда и обратно*** — un aller-retour
- *С какой **платформы**?* — De quel quai ?`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« налево »", options: ["à gauche", "à droite", "tout droit"], reponse: "à gauche" },
    { type: "paires", paires: [["как пройти", "comment aller (à pied)"], ["остановка", "arrêt"], ["направо", "à droite"], ["налево", "à gauche"], ["пересадка", "correspondance"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Вы выходите? » dans le métro", options: ["Vous descendez ?", "Vous montez ?", "Vous sortez ce soir ?"], reponse: "Vous descendez ?" },
    { type: "ordre", question: "Comment aller au métro ?", mots: ["Как", "пройти", "к", "метро?"], reponses: ["Как пройти к метро?"] },
    { type: "trous", question: "Как доехать ___ вокзала?", indice: "jusqu'à", reponses: ["до"] },
    { type: "dictee", audio: "Скоро будет наша остановка.", traduction: "Ce sera bientôt notre arrêt.", reponses: ["Скоро будет наша остановка."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "un aller-retour", options: ["билет туда и обратно", "билет туда и туда", "два раза билет"], reponse: "билет туда и обратно" },
    { type: "ecoute", audio: "Идите прямо, потом направо.", traduction: "Allez tout droit, puis à droite.", options: ["Идите прямо, потом направо.", "На углу поверните налево.", "Вам нужно сделать пересадку."], reponse: "Идите прямо, потом направо." },
    { type: "traduction", sens: "fr-en", question: "Comment aller au métro ? (à pied)", reponses: ["Как пройти к метро?"] },
    { type: "ordre", question: "J'ai peur de rater le train.", mots: ["Я", "боюсь", "опоздать", "на", "поезд."], reponses: ["Я боюсь опоздать на поезд."] },
    { type: "dictee", audio: "Один билет до Казани, пожалуйста.", traduction: "Un billet pour Kazan, s'il vous plaît.", reponses: ["Один билет до Казани, пожалуйста."] },
  ],
});
