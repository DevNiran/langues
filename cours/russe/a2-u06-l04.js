Cours.lecon("russe", {
  id: "a2-u06-l04",
  titre: "У врача : chez le médecin",
  objectifs: ["Dire où on a mal", "Décrire ses symptômes", "Comprendre une ordonnance"],
  vocabulaire: [
    { id: "ru.u-menya-bolit", en: "у меня болит", fr: "j'ai mal à", exemple: { en: "У меня болит голова.", fr: "J'ai mal à la tête." } },
    { id: "ru.apteka", en: "аптека", fr: "pharmacie", exemple: { en: "Где здесь аптека?", fr: "Où y a-t-il une pharmacie ici ?" } },
    { id: "ru.pomogite", en: "помогите", fr: "au secours / aidez-moi", exemple: { en: "Помогите мне, пожалуйста!", fr: "Aidez-moi, s'il vous plaît !" } },
    { id: "ru.temperatura", en: "температура", fr: "fièvre, température", exemple: { en: "У ребёнка высокая температура.", fr: "L'enfant a beaucoup de fièvre." } },
    { id: "ru.lekarstvo", en: "лекарство", fr: "médicament", exemple: { en: "Принимайте это лекарство утром.", fr: "Prenez ce médicament le matin." } },
    { id: "ru.prostuditsya", en: "простудиться", fr: "prendre froid", note: "Une femme : простудилась.", exemple: { en: "Кажется, я простудился.", fr: "Je crois que j'ai pris froid." } },
    { id: "ru.skoraya-pomoshch", en: "скорая помощь", fr: "ambulance, urgences", exemple: { en: "Вызовите скорую помощь!", fr: "Appelez une ambulance !" } },
  ],
  grammaire: `## J'ai mal
- un endroit : *У меня **болит** живот.* — J'ai mal au ventre.
- plusieurs : *У меня **болят** зубы.* — J'ai mal aux dents.

## Le corps
| | | |
|---|---|---|
| *голова* tête | *горло* gorge | *живот* ventre |
| *спина* dos | *рука* bras, main | *нога* jambe, pied |
| *зуб* dent | *глаз* œil | *ухо* oreille |

## Expliquer
- *У меня температура.* — J'ai de la fièvre.
- *У меня кашель и насморк.* — Je tousse et j'ai le nez qui coule.
- *Меня тошнит.* — J'ai la nausée.
- *У меня аллергия **на** антибиотики.* — Je suis allergique aux antibiotiques.

## Le médecin répond
- *На что жалуетесь?* — De quoi vous plaignez-vous ?
- *три раза в день, после еды* — trois fois par jour, après le repas

*Выздоравливайте!* — Bon rétablissement !`,
  exercices: [
    { type: "trous", question: "У меня ___ голова.", indice: "mal", reponses: ["болит"] },
    { type: "paires", paires: [["у меня болит", "j'ai mal à"], ["аптека", "pharmacie"], ["помогите", "au secours / aidez-moi"], ["температура", "fièvre, température"], ["лекарство", "médicament"]] },
    { type: "trous", question: "У меня ___ зубы.", indice: "mal (pluriel)", reponses: ["болят"] },
    { type: "ordre", question: "J'ai mal à la tête.", mots: ["У", "меня", "болит", "голова."], reponses: ["У меня болит голова."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« три раза в день »", options: ["trois fois par jour", "tous les trois jours", "pendant trois jours"], reponse: "trois fois par jour" },
    { type: "dictee", audio: "Где здесь аптека?", traduction: "Où y a-t-il une pharmacie ici ?", reponses: ["Где здесь аптека?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Меня тошнит. »", options: ["J'ai la nausée.", "J'ai froid.", "J'ai mal au dos."], reponse: "J'ai la nausée." },
    { type: "ecoute", audio: "Помогите мне, пожалуйста!", traduction: "Aidez-moi, s'il vous plaît !", options: ["Помогите мне, пожалуйста!", "У ребёнка высокая температура.", "Принимайте это лекарство утром."], reponse: "Помогите мне, пожалуйста!" },
    { type: "traduction", sens: "fr-en", question: "Où y a-t-il une pharmacie ici ?", reponses: ["Где здесь аптека?"] },
    { type: "ordre", question: "Appelez une ambulance !", mots: ["Вызовите", "скорую", "помощь!"], reponses: ["Вызовите скорую помощь!"] },
    { type: "dictee", audio: "Кажется, я простудился.", traduction: "Je crois que j'ai pris froid.", reponses: ["Кажется, я простудился."] },
  ],
});
