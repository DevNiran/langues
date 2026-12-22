Cours.lecon("russe", {
  id: "a1-u04-l01",
  titre: "Masculin, féminin, neutre",
  objectifs: ["Reconnaître le genre d'un nom", "Remplacer par он, она, оно", "Accorder l'adjectif"],
  vocabulaire: [
    { id: "ru.dom", en: "дом", fr: "maison", note: "Masculin.", exemple: { en: "Это новый дом.", fr: "C'est une nouvelle maison." } },
    { id: "ru.kniga", en: "книга", fr: "livre", note: "Féminin.", exemple: { en: "Это интересная книга.", fr: "C'est un livre intéressant." } },
    { id: "ru.pismo", en: "письмо", fr: "lettre (courrier)", note: "Neutre.", exemple: { en: "Вот ваше письмо.", fr: "Voici votre lettre." } },
    { id: "ru.novyy", en: "новый", fr: "nouveau / neuf", exemple: { en: "У нас новый учитель.", fr: "Nous avons un nouveau professeur." } },
    { id: "ru.bolshoy", en: "большой", fr: "grand", exemple: { en: "Это большое окно.", fr: "C'est une grande fenêtre." } },
    { id: "ru.more", en: "море", fr: "mer", note: "Neutre.", exemple: { en: "Чёрное море тёплое.", fr: "La mer Noire est chaude." } },
  ],
  grammaire: `## La dernière lettre décide
| Genre | Fin | Exemple | Pronom |
|---|---|---|---|
| masculin | **consonne**, -й | *дом, чай* | *он* |
| féminin | **-а, -я** | *книга, Россия* | *она* |
| neutre | **-о, -е** | *письмо, море* | *оно* |

- **-ь** : masculin (*день*) ou féminin (*соль*), à apprendre
- **-мя** : neutre (*имя, время*)
- hommes en -а : masculins (*папа, дедушка*)

## L'adjectif s'accorde
| m. | f. | n. | pl. |
|---|---|---|---|
| *нов**ый*** | *нов**ая*** | *нов**ое*** | *нов**ые*** |
| *больш**ой*** | *больш**ая*** | *больш**ое*** | *больш**ие*** |

## Он pour une chose
*Где телефон? — Вот **он**.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "genre de « книга »", options: ["féminin", "masculin", "neutre"], reponse: "féminin" },
    { type: "paires", paires: [["дом", "maison"], ["книга", "livre"], ["письмо", "lettre (courrier)"], ["новый", "nouveau / neuf"], ["большой", "grand"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "genre de « письмо »", options: ["neutre", "masculin", "féminin"], reponse: "neutre" },
    { type: "ordre", question: "C'est une nouvelle maison.", mots: ["Это", "новый", "дом."], reponses: ["Это новый дом."] },
    { type: "trous", question: "Где книга? Вот ___.", indice: "elle", reponses: ["она"] },
    { type: "dictee", audio: "Это интересная книга.", traduction: "C'est un livre intéressant.", reponses: ["Это интересная книга."] },
    { type: "trous", question: "Нов___ дом", indice: "terminaison", reponses: ["ый"] },
    { type: "ecoute", audio: "Вот ваше письмо.", traduction: "Voici votre lettre.", options: ["Вот ваше письмо.", "У нас новый учитель.", "Это большое окно."], reponse: "Вот ваше письмо." },
    { type: "trous", question: "Нов___ книга", indice: "terminaison", reponses: ["ая"] },
    { type: "ordre", question: "La mer Noire est chaude.", mots: ["Чёрное", "море", "тёплое."], reponses: ["Чёрное море тёплое."] },
    { type: "traduction", sens: "fr-en", question: "C'est une grande maison.", reponses: ["Это большой дом."] },
    { type: "dictee", audio: "Это большое окно.", traduction: "C'est une grande fenêtre.", reponses: ["Это большое окно."] },
  ],
});
