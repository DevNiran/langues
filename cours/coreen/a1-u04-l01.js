Cours.lecon("coreen", {
  id: "a1-u04-l01",
  titre: "Ma famille",
  objectifs: ["Nommer sa famille", "Choisir le mot selon qui parle", "Présenter ses proches"],
  vocabulaire: [
    { id: "ko.gajok", en: "가족", rom: "gajok", fr: "famille", exemple: { en: "우리 가족은 네 명이에요.", rom: "uri gajogeun ne myeongieyo.", fr: "Nous sommes quatre dans ma famille." } },
    { id: "ko.eomeoni", en: "어머니", rom: "eomeoni", fr: "mère", note: "Maman : 엄마 (eomma).", exemple: { en: "어머니는 선생님이에요.", rom: "eomeonineun seonsaengnimieyo.", fr: "Ma mère est professeure." } },
    { id: "ko.abeoji", en: "아버지", rom: "abeoji", fr: "père", note: "Papa : 아빠 (appa).", exemple: { en: "아버지는 회사에 다녀요.", rom: "abeojineun hoesae danyeoyo.", fr: "Mon père travaille dans une entreprise." } },
    { id: "ko.uri-a1-u04-l01", en: "우리", rom: "uri", fr: "notre / nous", note: "On dit « notre » là où le français dit « mon ».", exemple: { en: "우리 집은 서울에 있어요.", rom: "uri jibeun seoure isseoyo.", fr: "Ma maison est à Séoul." } },
    { id: "ko.dongsaeng", en: "동생", rom: "dongsaeng", fr: "petit frère / petite sœur", exemple: { en: "동생이 한 명 있어요.", rom: "dongsaengi han myeong isseoyo.", fr: "J'ai un petit frère (ou une petite sœur)." } },
    { id: "ko.eonni", en: "언니", rom: "eonni", fr: "grande sœur (d'une femme)", exemple: { en: "언니는 요리를 잘해요.", rom: "eonnineun yorireul jalhaeyo.", fr: "Ma grande sœur cuisine bien." } },
  ],
  grammaire: `## Le mot dépend de qui parle
| | Un homme dit | Une femme dit |
|---|---|---|
| grand frère | *형* hyeong | *오빠* oppa |
| grande sœur | *누나* nuna | *언니* eonni |

Petit frère *남동생* (namdongsaeng), petite sœur *여동생* (yeodongsaeng) : pour tout le monde.

## Pas seulement la famille
Ces mots s'emploient avec des amis **un peu plus âgés**, au lieu de leur prénom.

## 우리 : notre
*우리 엄마* (uri eomma) — « notre maman », même quand on est enfant unique.

## Les grands-parents
*할아버지* (harabeoji) grand-père, *할머니* (halmeoni) grand-mère : aussi pour toute personne âgée.`,
  romanisation: {"오빠":"oppa","형":"hyeong","누나":"nuna","언니":"eonni","우리":"uri","어머니는 선생님이에요.":"eomeonineun seonsaengnimieyo","우리 어머니는 선생님이에요.":"uri eomeonineun seonsaengnimieyo","엄마는 선생님이에요.":"eommaneun seonsaengnimieyo","동생이 한 명 있어요.":"dongsaengi han myeong isseoyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une femme parle de son grand frère :", options: ["오빠", "형", "누나"], reponse: "오빠" },
    { type: "paires", paires: [["가족", "famille"], ["어머니", "mère"], ["아버지", "père"], ["우리", "notre / nous"], ["동생", "petit frère / petite sœur"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un homme parle de sa grande sœur :", options: ["누나", "언니", "오빠"], reponse: "누나" },
    { type: "ordre", question: "Nous sommes quatre dans ma famille.", mots: ["우리", "가족은", "네", "명이에요."], reponses: ["우리 가족은 네 명이에요."] },
    { type: "trous", question: "___ 가족은 네 명이에요.", indice: "notre / ma", reponses: ["우리"] },
    { type: "dictee", audio: "아버지는 회사에 다녀요.", traduction: "Mon père travaille dans une entreprise.", reponses: ["아버지는 회사에 다녀요."] },
    { type: "traduction", sens: "fr-en", question: "Ma mère est professeure.", reponses: ["어머니는 선생님이에요. / 우리 어머니는 선생님이에요. / 엄마는 선생님이에요."] },
    { type: "ecoute", audio: "우리 집은 서울에 있어요.", traduction: "Ma maison est à Séoul.", options: ["우리 집은 서울에 있어요.", "동생이 한 명 있어요.", "언니는 요리를 잘해요."], reponse: "우리 집은 서울에 있어요." },
    { type: "traduction", sens: "en-fr", question: "동생이 한 명 있어요.", reponses: ["J'ai un petit frère. / J'ai une petite sœur."] },
    { type: "ordre", question: "Ma grande sœur cuisine bien.", mots: ["언니는", "요리를", "잘해요."], reponses: ["언니는 요리를 잘해요."] },
    { type: "dictee", audio: "동생이 한 명 있어요.", traduction: "J'ai un petit frère (ou une petite sœur).", reponses: ["동생이 한 명 있어요."] },
  ],
});
