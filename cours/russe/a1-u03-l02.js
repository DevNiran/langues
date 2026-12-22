Cours.lecon("russe", {
  id: "a1-u03-l02",
  titre: "Questions et négation",
  objectifs: ["Poser une question par la voix", "Répondre да ou нет", "Nier avec не"],
  vocabulaire: [
    { id: "ru.da", en: "да", fr: "oui", exemple: { en: "Да, это я.", fr: "Oui, c'est moi." } },
    { id: "ru.net", en: "нет", fr: "non", exemple: { en: "Нет, это не мой дом.", fr: "Non, ce n'est pas ma maison." } },
    { id: "ru.ne", en: "не", fr: "ne… pas", exemple: { en: "Я не врач.", fr: "Je ne suis pas médecin." } },
    { id: "ru.kto", en: "кто", fr: "qui", exemple: { en: "Кто это на фото?", fr: "Qui est-ce sur la photo ?" } },
    { id: "ru.chto", en: "что", fr: "que / quoi", note: "Se prononce « chto ».", exemple: { en: "Что это такое?", fr: "Qu'est-ce que c'est ?" } },
    { id: "ru.gde", en: "где", fr: "où", exemple: { en: "Где мой телефон?", fr: "Où est mon téléphone ?" } },
  ],
  grammaire: `## La question : seulement la voix
*Это Анна.* (la voix descend) → *Это **Анна**?* (la voix monte **sur le mot important**, puis redescend)

## Нет et не
- ***нет*** = non
- ***не*** = ne… pas, juste devant le mot nié : *Я **не** студент.*

*— Вы врач? — **Нет**, я **не** врач.*

## Кто ou что ?
- *Кто это?* — pour une personne **et un animal**
- *Что это?* — pour une chose

## Les mots interrogatifs
| Mot | Sens |
|---|---|
| *кто* | qui |
| *что* | quoi |
| *где* | où |
| *когда* | quand |
| *как* | comment |
| *почему* | pourquoi |
| *сколько* | combien |`,
  exercices: [
    { type: "trous", question: "___ это? Это Иван.", indice: "qui", reponses: ["Кто"] },
    { type: "paires", paires: [["да", "oui"], ["нет", "non"], ["не", "ne… pas"], ["кто", "qui"], ["что", "que / quoi"]] },
    { type: "trous", question: "___ это? Это книга.", indice: "que", reponses: ["Что"] },
    { type: "ordre", question: "Oui, c'est moi.", mots: ["Да,", "это", "я."], reponses: ["Да, это я."] },
    { type: "trous", question: "Я ___ врач.", indice: "ne… pas", reponses: ["не"] },
    { type: "dictee", audio: "Нет, это не мой дом.", traduction: "Non, ce n'est pas ma maison.", reponses: ["Нет, это не мой дом."] },
    { type: "traduction", sens: "fr-en", question: "Où est Anna ?", reponses: ["Где Анна?"] },
    { type: "ecoute", audio: "Я не врач.", traduction: "Je ne suis pas médecin.", options: ["Я не врач.", "Кто это на фото?", "Что это такое?"], reponse: "Я не врач." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour un chat, on demande", options: ["Кто это?", "Что это?", "Где это?"], reponse: "Кто это?" },
    { type: "ordre", question: "Où est mon téléphone ?", mots: ["Где", "мой", "телефон?"], reponses: ["Где мой телефон?"] },
    { type: "dictee", audio: "Что это такое?", traduction: "Qu'est-ce que c'est ?", reponses: ["Что это такое?"] },
  ],
});
