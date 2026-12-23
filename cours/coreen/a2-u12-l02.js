Cours.lecon("coreen", {
  id: "a2-u12-l02",
  titre: "아 / 어 주세요 : demander un service",
  objectifs: ["Demander un objet", "Demander un service", "Proposer son aide"],
  vocabulaire: [
    { id: "ko.juseyo-a2-u12-l02", en: "주세요", rom: "juseyo", fr: "donnez-moi", exemple: { en: "물 한 잔 주세요.", rom: "mul han jan juseyo.", fr: "Un verre d'eau, s'il vous plaît." } },
    { id: "ko.dowajuseyo", en: "도와주세요", rom: "dowajuseyo", fr: "aidez-moi", exemple: { en: "저 좀 도와주세요.", rom: "jeo jom dowajuseyo.", fr: "Aidez-moi, s'il vous plaît." } },
    { id: "ko.malhae-juseyo", en: "말해 주세요", rom: "malhae juseyo", fr: "dites-moi", exemple: { en: "천천히 말해 주세요.", rom: "cheoncheonhi malhae juseyo.", fr: "Parlez lentement, s'il vous plaît." } },
    { id: "ko.dowadeurilkkayo", en: "도와드릴까요", rom: "dowadeurilkkayo", fr: "puis-je vous aider", exemple: { en: "무엇을 도와드릴까요?", rom: "mueoseul dowadeurilkkayo?", fr: "En quoi puis-je vous aider ?" } },
    { id: "ko.sseo-juda", en: "써 주다", rom: "sseo juda", fr: "écrire (pour quelqu'un)", exemple: { en: "주소를 써 주시겠어요?", rom: "jusoreul sseo jusigesseoyo?", fr: "Pourriez-vous m'écrire l'adresse ?" } },
    { id: "ko.haji-maseyo", en: "하지 마세요", rom: "haji maseyo", fr: "ne faites pas", exemple: { en: "걱정하지 마세요.", rom: "geokjeonghaji maseyo.", fr: "Ne vous inquiétez pas." } },
  ],
  grammaire: `## Nom + 주세요, verbe + 아 / 어 주세요
| On veut… | Forme | Exemple |
|---|---|---|
| un objet | nom + *주세요* | *메뉴 주세요.* |
| un service | verbe + *아 / 어 주세요* | *사진 찍**어 주세요**.* (sajin jjigeo juseyo) |

*주다* = « donner » : on « donne » l'action.

## De plus en plus poli
| Forme | Ton |
|---|---|
| *도와줘.* | ami |
| *도와주세요.* | poli |
| *도와주시겠어요?* | très poli |

*좀* (jom) adoucit : *창문 **좀** 열어 주세요.* (changmun jom yeoreo juseyo)

## Aider quelqu'un de respectable : 드리다
Je le fais **pour vous** : *도와**드릴게요**.* (dowadeurilgeyo). Pour un ami : *도와**줄게**.*

## Demander de ne pas faire
Verbe + *지 마세요* : *여기서 사진 찍**지 마세요**.* (yeogiseo sajin jjikji maseyo)`,
  romanisation: {"주세요":"juseyo","마세요":"maseyo","사진 찍어 주세요.":"sajin jjigeo juseyo.","사진 찍지 마세요.":"sajin jjikji maseyo.","사진 찍고 싶어요.":"sajin jjikgo sipeoyo.","도와드릴게요.":"dowadeurilgeyo.","도와줄게.":"dowajulge.","도와줘.":"dowajwo.","저 좀 도와주세요.":"jeo jom dowajuseyo.","도와주세요.":"dowajuseyo.","좀 도와주세요.":"jom dowajuseyo."},
  exercices: [
    { type: "trous", question: "천천히 말해 ___.", indice: "s'il vous plaît", reponses: ["주세요"] },
    { type: "paires", paires: [["주세요", "donnez-moi"], ["도와주세요", "aidez-moi"], ["말해 주세요", "dites-moi"], ["도와드릴까요", "puis-je vous aider"], ["써 주다", "écrire (pour quelqu'un)"]] },
    { type: "trous", question: "걱정하지 ___.", indice: "ne… pas", reponses: ["마세요"] },
    { type: "ordre", question: "Un verre d'eau, s'il vous plaît.", mots: ["물", "한", "잔", "주세요."], reponses: ["물 한 잔 주세요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Prenez une photo, s'il vous plaît. »", options: ["사진 찍어 주세요.", "사진 찍지 마세요.", "사진 찍고 싶어요."], reponse: "사진 찍어 주세요." },
    { type: "dictee", audio: "저 좀 도와주세요.", traduction: "Aidez-moi, s'il vous plaît.", reponses: ["저 좀 도와주세요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un client, on dit", options: ["도와드릴게요.", "도와줄게.", "도와줘."], reponse: "도와드릴게요." },
    { type: "ecoute", audio: "천천히 말해 주세요.", traduction: "Parlez lentement, s'il vous plaît.", options: ["천천히 말해 주세요.", "주소를 써 주시겠어요?", "무엇을 도와드릴까요?"], reponse: "천천히 말해 주세요." },
    { type: "traduction", sens: "fr-en", question: "Aidez-moi, s'il vous plaît.", reponses: ["저 좀 도와주세요. / 도와주세요. / 좀 도와주세요."] },
    { type: "ordre", question: "En quoi puis-je vous aider ?", mots: ["무엇을", "도와드릴까요?"], reponses: ["무엇을 도와드릴까요?"] },
    { type: "dictee", audio: "주소를 써 주시겠어요?", traduction: "Pourriez-vous m'écrire l'adresse ?", reponses: ["주소를 써 주시겠어요?"] },
  ],
});
