Cours.lecon("coreen", {
  id: "a1-u03-l02",
  titre: "Hana, dul, set : les nombres coréens",
  objectifs: ["Compter en coréen", "Raccourcir devant un compteur", "Choisir la bonne série"],
  vocabulaire: [
    { id: "ko.hana-a1-u03-l02", en: "하나", rom: "hana", fr: "un (coréen)", note: "Pour la photo !", exemple: { en: "하나, 둘, 셋!", rom: "hana, dul, set!", fr: "Un, deux, trois !" } },
    { id: "ko.han", en: "한", rom: "han", fr: "un (devant un compteur)", exemple: { en: "커피 한 잔 주세요.", rom: "keopi han jan juseyo.", fr: "Un café, s'il vous plaît." } },
    { id: "ko.du", en: "두", rom: "du", fr: "deux (devant un compteur)", exemple: { en: "친구 두 명이 와요.", rom: "chingu du myeongi wayo.", fr: "Deux amis viennent." } },
    { id: "ko.gae-a1-u03-l02", en: "개", rom: "gae", fr: "(compteur d'objets)", exemple: { en: "사과 세 개 주세요.", rom: "sagwa se gae juseyo.", fr: "Trois pommes, s'il vous plaît." } },
    { id: "ko.myeong", en: "명", rom: "myeong", fr: "(compteur de personnes)", note: "Respectueux : 분 (bun).", exemple: { en: "모두 몇 명이에요?", rom: "modu myeot myeongieyo?", fr: "Vous êtes combien en tout ?" } },
    { id: "ko.seumul", en: "스물", rom: "seumul", fr: "vingt (coréen)", exemple: { en: "저는 스물한 살이에요.", rom: "jeoneun seumulhan sarieyo.", fr: "J'ai vingt et un ans." } },
  ],
  grammaire: `## De 1 à 10
| | | |
|---|---|---|
| 1 *하나* hana | 2 *둘* dul | 3 *셋* set |
| 4 *넷* net | 5 *다섯* daseot | 6 *여섯* yeoseot |
| 7 *일곱* ilgop | 8 *여덟* yeodeol | 9 *아홉* ahop |
| 10 *열* yeol | 11 *열하나* yeolhana | 20 *스물* seumul |

Dizaines : 30 *서른* seoreun, 40 *마흔* maheun, 50 *쉰* swin. À partir de 100 : sino-coréen.

## Cinq nombres raccourcissent
Devant un compteur :
| Seul | + compteur |
|---|---|
| *하나* | *한 개* |
| *둘* | *두 개* |
| *셋* | *세 개* |
| *넷* | *네 개* |
| *스물* | *스무 개* |

## Quelle série ?
| Coréens | Sino-coréens |
|---|---|
| objets, personnes, âge, **heures** | prix, dates, **minutes**, numéros |`,
  romanisation: {"한":"han","세":"se","일곱":"ilgop","여덟":"yeodeol","칠":"chil","명":"myeong","개":"gae","잔":"jan","사과 두 개 주세요.":"sagwa du gae juseyo"},
  exercices: [
    { type: "trous", question: "커피 ___ 잔 주세요.", indice: "un", reponses: ["한"] },
    { type: "paires", paires: [["하나", "un (coréen)"], ["한", "un (devant un compteur)"], ["두", "deux (devant un compteur)"], ["개", "(compteur d'objets)"], ["명", "(compteur de personnes)"]] },
    { type: "trous", question: "사과 ___ 개 주세요.", indice: "trois", reponses: ["세"] },
    { type: "ordre", question: "Un, deux, trois !", mots: ["하나,", "둘,", "셋!"], reponses: ["하나, 둘, 셋!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "7 en coréen", options: ["일곱", "여덟", "칠"], reponse: "일곱" },
    { type: "dictee", audio: "커피 한 잔 주세요.", traduction: "Un café, s'il vous plaît.", reponses: ["커피 한 잔 주세요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour compter des personnes", options: ["명", "개", "잔"], reponse: "명" },
    { type: "ecoute", audio: "친구 두 명이 와요.", traduction: "Deux amis viennent.", options: ["친구 두 명이 와요.", "사과 세 개 주세요.", "모두 몇 명이에요?"], reponse: "친구 두 명이 와요." },
    { type: "traduction", sens: "fr-en", question: "Deux pommes, s'il vous plaît.", reponses: ["사과 두 개 주세요."] },
    { type: "ordre", question: "J'ai vingt et un ans.", mots: ["저는", "스물한", "살이에요."], reponses: ["저는 스물한 살이에요."] },
    { type: "dictee", audio: "모두 몇 명이에요?", traduction: "Vous êtes combien en tout ?", reponses: ["모두 몇 명이에요?"] },
  ],
});
