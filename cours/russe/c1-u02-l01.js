Cours.lecon("russe", {
  id: "c1-u02-l01",
  titre: "Lire les classiques",
  objectifs: ["Lire une phrase de Tolstoï", "Reconnaître les mots littéraires", "Situer les grands auteurs"],
  vocabulaire: [
    { id: "ru.schastlivyy", en: "счастливый", fr: "heureux", exemple: { en: "Все счастливые семьи похожи.", fr: "Toutes les familles heureuses se ressemblent." } },
    { id: "ru.roman", en: "роман", fr: "roman", exemple: { en: "Достоевский написал этот роман.", fr: "Dostoïevski a écrit ce roman." } },
    { id: "ru.stikh", en: "стих", fr: "vers (poésie)", exemple: { en: "Я знаю эти стихи наизусть.", fr: "Je connais ces vers par cœur." } },
    { id: "ru.dusha", en: "душа", fr: "âme", exemple: { en: "У него добрая душа.", fr: "Il a une bonne âme." } },
    { id: "ru.ochi", en: "очи", fr: "yeux (poétique)", note: "Courant : глаза.", exemple: { en: "Очи чёрные, очи страстные.", fr: "Des yeux noirs, des yeux passionnés." } },
    { id: "ru.ibo", en: "ибо", fr: "car (soutenu)", exemple: { en: "Молчи, ибо он спит.", fr: "Tais-toi, car il dort." } },
  ],
  grammaire: `## Deux débuts célèbres
*Все счастливые семьи похожи друг на друга, каждая несчастливая семья несчастлива по-своему.* (Толстой, *Анна Каренина*)

« Toutes les familles heureuses se ressemblent, chaque famille malheureuse est malheureuse à sa façon. »

*Я помню чудное мгновенье: передо мной явилась ты.* (Пушкин)

« Je me souviens d'un instant merveilleux : devant moi tu es apparue. »

## Mots de la langue littéraire
| Littéraire | Courant |
|---|---|
| *очи* | *глаза* |
| *уста* | *губы* (lèvres) |
| *град* | *город* |
| *ибо* | *потому что* |
| *сей* | *этот* |

## Les repères
| Auteur | Œuvre |
|---|---|
| *Пушкин* | *Евгений Онегин* |
| *Гоголь* | *Мёртвые души* (Les Âmes mortes) |
| *Достоевский* | *Преступление и наказание* (Crime et Châtiment) |
| *Чехов* | *Вишнёвый сад* (La Cerisaie) |
| *Булгаков* | *Мастер и Маргарита* |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« очи » en langue courante", options: ["глаза", "уши", "руки"], reponse: "глаза" },
    { type: "paires", paires: [["счастливый", "heureux"], ["роман", "roman"], ["стих", "vers (poésie)"], ["душа", "âme"], ["очи", "yeux (poétique)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Auteur de « Анна Каренина »", options: ["Толстой", "Чехов", "Пушкин"], reponse: "Толстой" },
    { type: "ordre", question: "Toutes les familles heureuses se ressemblent.", mots: ["Все", "счастливые", "семьи", "похожи."], reponses: ["Все счастливые семьи похожи."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« по-своему »", options: ["à sa façon", "par sa faute", "chez soi"], reponse: "à sa façon" },
    { type: "dictee", audio: "Достоевский написал этот роман.", traduction: "Dostoïevski a écrit ce roman.", reponses: ["Достоевский написал этот роман."] },
    { type: "trous", question: "Я помню чудное ___", indice: "instant", reponses: ["мгновенье"] },
    { type: "ecoute", audio: "Я знаю эти стихи наизусть.", traduction: "Je connais ces vers par cœur.", options: ["Я знаю эти стихи наизусть.", "У него добрая душа.", "Очи чёрные, очи страстные."], reponse: "Я знаю эти стихи наизусть." },
    { type: "traduction", sens: "fr-en", question: "Toutes les familles heureuses se ressemblent.", reponses: ["Все счастливые семьи похожи. / Все счастливые семьи похожи друг на друга."] },
    { type: "ordre", question: "Tais-toi, car il dort.", mots: ["Молчи,", "ибо", "он", "спит."], reponses: ["Молчи, ибо он спит."] },
    { type: "dictee", audio: "Очи чёрные, очи страстные.", traduction: "Des yeux noirs, des yeux passionnés.", reponses: ["Очи чёрные, очи страстные."] },
  ],
});
