Cours.lecon("russe", {
  id: "a1-u03-l01",
  titre: "Я студент : je suis étudiant",
  objectifs: ["Dire je suis sans verbe", "Connaître les pronoms", "Se présenter"],
  vocabulaire: [
    { id: "ru.ya-student", en: "я студент", fr: "je suis étudiant", note: "Une femme : я студентка.", exemple: { en: "Я студент, а ты?", fr: "Je suis étudiant, et toi ?" } },
    { id: "ru.eto-a1-u03-l01", en: "это", fr: "c'est / ce sont", exemple: { en: "Это моя подруга Анна.", fr: "C'est mon amie Anna." } },
    { id: "ru.on", en: "он", fr: "il", exemple: { en: "Он врач, а она учитель.", fr: "Il est médecin et elle est professeure." } },
    { id: "ru.menya-zovut-a1-u03-l01", en: "меня зовут", fr: "je m'appelle", exemple: { en: "Меня зовут Пётр.", fr: "Je m'appelle Piotr." } },
    { id: "ru.my", en: "мы", fr: "nous", exemple: { en: "Мы друзья.", fr: "Nous sommes amis." } },
    { id: "ru.ochen-priyatno-a1-u03-l01", en: "очень приятно", fr: "enchanté", exemple: { en: "Очень приятно, я Марк.", fr: "Enchanté, je suis Mark." } },
  ],
  grammaire: `## Pas de verbe « être » au présent
*Я студент.* — mot à mot : « je étudiant ». Entre deux **noms**, on écrit un tiret : *Москва **—** столица.* (Moscou est la capitale.)

## Pas d'article non plus !
*студент* = étudiant, un étudiant, l'étudiant.

## Les pronoms
| | |
|---|---|
| *я* | je |
| *ты* | tu |
| *он, она, оно* | il, elle, (neutre) |
| *мы* | nous |
| *вы* | vous |
| *они* | ils, elles |

## Это
*Это* ne change jamais : *Это Анна. Это мои друзья.*

## А ou и ?
- *и* = et (en plus)
- *а* = et (contraste) : *Я врач, **а** она студентка.*`,
  exercices: [
    { type: "trous", question: "___ зовут Анна.", indice: "je (m'appelle)", reponses: ["Меня"] },
    { type: "paires", paires: [["я студент", "je suis étudiant"], ["это", "c'est / ce sont"], ["он", "il"], ["меня зовут", "je m'appelle"], ["мы", "nous"]] },
    { type: "trous", question: "___ студенты.", indice: "nous", reponses: ["Мы"] },
    { type: "ordre", question: "Je suis étudiant, et toi ?", mots: ["Я", "студент,", "а", "ты?"], reponses: ["Я студент, а ты?"] },
    { type: "traduction", sens: "fr-en", question: "C'est Anna.", reponses: ["Это Анна."] },
    { type: "dictee", audio: "Это моя подруга Анна.", traduction: "C'est mon amie Anna.", reponses: ["Это моя подруга Анна."] },
    { type: "traduction", sens: "fr-en", question: "Je suis étudiant.", reponses: ["Я студент. / Я студентка."] },
    { type: "ecoute", audio: "Он врач, а она учитель.", traduction: "Il est médecin et elle est professeure.", options: ["Он врач, а она учитель.", "Меня зовут Пётр.", "Очень приятно, я Марк."], reponse: "Он врач, а она учитель." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il est médecin. »", options: ["Он врач.", "Он есть врач.", "Он быть врач."], reponse: "Он врач." },
    { type: "ordre", question: "Enchanté, je suis Mark.", mots: ["Очень", "приятно,", "я", "Марк."], reponses: ["Очень приятно, я Марк."] },
    { type: "dictee", audio: "Меня зовут Пётр.", traduction: "Je m'appelle Piotr.", reponses: ["Меня зовут Пётр."] },
  ],
});
