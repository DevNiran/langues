Cours.lecon("russe", {
  id: "b2-u01-l01",
  titre: "Nuances des aspects",
  objectifs: ["Sentir l'aspect dans la négation", "Distinguer tentative et réussite", "Poser une question naturelle"],
  vocabulaire: [
    { id: "ru.reshat", en: "решать", fr: "résoudre (chercher à)", exemple: { en: "Я долго решал эту задачу.", fr: "J'ai longtemps cherché la solution de ce problème." } },
    { id: "ru.reshit", en: "решить", fr: "résoudre / décider (réussir)", exemple: { en: "Наконец я решил задачу.", fr: "J'ai enfin résolu le problème." } },
    { id: "ru.sdavat-ekzamen", en: "сдавать экзамен", fr: "passer un examen", exemple: { en: "Завтра я сдаю экзамен.", fr: "Demain, je passe un examen." } },
    { id: "ru.sdat-ekzamen", en: "сдать экзамен", fr: "réussir un examen", exemple: { en: "Я сдал экзамен!", fr: "J'ai réussi l'examen !" } },
    { id: "ru.ne-zvonil", en: "не звонил", fr: "n'a pas appelé (du tout)", exemple: { en: "Он мне не звонил.", fr: "Il ne m'a pas appelé." } },
    { id: "ru.tak-i-ne", en: "так и не", fr: "n'a finalement pas", exemple: { en: "Он так и не позвонил.", fr: "Il n'a finalement pas appelé." } },
  ],
  grammaire: `## Tenter ou réussir
| Imperfectif | Perfectif |
|---|---|
| *сдавать экзамен* passer | *сдать экзамен* **réussir** |
| *уговаривать* chercher à convaincre | *уговорить* convaincre |
| *поступать* postuler (université) | *поступить* être admis |

## Au passé négatif
- *Я **не читал** эту книгу.* — Je ne l'ai pas lue (fait général).
- *Я **не прочитал** эту книгу.* — Je ne l'ai pas finie (c'était prévu).

## La question neutre : imperfectif
*Вы **читали** «Войну и мир»?* — on demande l'expérience.
*Вы **прочитали** статью?* — vous deviez la lire : c'est fait ?

## Résultat annulé
| Imperfectif | Perfectif |
|---|---|
| *Я **открывал** окно.* (il est refermé) | *Я **открыл** окно.* (il est ouvert) |
| *Он **брал** книгу.* (il l'a rendue) | *Он **взял** книгу.* (il l'a encore) |

## Не + infinitif
- *Не надо **покупать**.* — pas la peine : imperfectif
- *Здесь не **пройти**.* — impossible de passer : perfectif`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Я сдал экзамен. »", options: ["J'ai réussi l'examen.", "J'ai passé l'examen (résultat inconnu).", "J'ai raté l'examen."], reponse: "J'ai réussi l'examen." },
    { type: "paires", paires: [["решать", "résoudre (chercher à)"], ["решить", "résoudre / décider (réussir)"], ["сдавать экзамен", "passer un examen"], ["сдать экзамен", "réussir un examen"], ["не звонил", "n'a pas appelé (du tout)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La fenêtre est refermée :", options: ["Я открывал окно.", "Я открыл окно.", "Я открою окно."], reponse: "Я открывал окно." },
    { type: "ordre", question: "J'ai longtemps cherché la solution de ce problème.", mots: ["Я", "долго", "решал", "эту", "задачу."], reponses: ["Я долго решал эту задачу."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous demandez une expérience :", options: ["Вы читали Толстого?", "Вы прочитали Толстого?", "Вы прочитаете Толстого?"], reponse: "Вы читали Толстого?" },
    { type: "dictee", audio: "Наконец я решил задачу.", traduction: "J'ai enfin résolu le problème.", reponses: ["Наконец я решил задачу."] },
    { type: "trous", question: "Я долго ___ эту задачу. (решать / решить, homme)", indice: "ai cherché", reponses: ["решал"] },
    { type: "ecoute", audio: "Завтра я сдаю экзамен.", traduction: "Demain, je passe un examen.", options: ["Завтра я сдаю экзамен.", "Я сдал экзамен!", "Он мне не звонил."], reponse: "Завтра я сдаю экзамен." },
    { type: "traduction", sens: "fr-en", question: "Il ne m'a pas appelé.", reponses: ["Он мне не звонил. / Он не звонил мне. / Он мне не позвонил."] },
    { type: "ordre", question: "Il n'a finalement pas appelé.", mots: ["Он", "так", "и", "не", "позвонил."], reponses: ["Он так и не позвонил."] },
    { type: "dictee", audio: "Он мне не звонил.", traduction: "Il ne m'a pas appelé.", reponses: ["Он мне не звонил."] },
  ],
});
