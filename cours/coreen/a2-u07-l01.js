Cours.lecon("coreen", {
  id: "a2-u07-l01",
  titre: "Parler avec respect",
  objectifs: ["Ajouter 시 au verbe", "Connaître les verbes spéciaux", "Honorer la bonne personne"],
  vocabulaire: [
    { id: "ko.haseyo", en: "하세요", rom: "haseyo", fr: "faire (respectueux)", exemple: { en: "무슨 일을 하세요?", rom: "museun ireul haseyo?", fr: "Que faites-vous dans la vie ?" } },
    { id: "ko.deuseyo", en: "드세요", rom: "deuseyo", fr: "manger / boire (respectueux)", exemple: { en: "맛있게 드세요.", rom: "masitge deuseyo.", fr: "Bon appétit." } },
    { id: "ko.gyeseyo", en: "계세요", rom: "gyeseyo", fr: "être quelque part (respectueux)", exemple: { en: "할머니께서 집에 계세요.", rom: "halmeonikkeseo jibe gyeseyo.", fr: "Grand-mère est à la maison." } },
    { id: "ko.jumuseyo", en: "주무세요", rom: "jumuseyo", fr: "dormir (respectueux)", exemple: { en: "안녕히 주무세요.", rom: "annyeonghi jumuseyo.", fr: "Bonne nuit." } },
    { id: "ko.malsseum", en: "말씀", rom: "malsseum", fr: "paroles (respectueux)", exemple: { en: "말씀 많이 들었습니다.", rom: "malsseum mani deureotseumnida.", fr: "J'ai beaucoup entendu parler de vous." } },
    { id: "ko.seongham", en: "성함", rom: "seongham", fr: "nom (respectueux)", exemple: { en: "성함이 어떻게 되세요?", rom: "seonghami eotteoke doeseyo?", fr: "Puis-je connaître votre nom ?" } },
  ],
  grammaire: `## Radical + (으)시
| | Présent poli | Passé |
|---|---|---|
| voyelle *가-* | *가**세요*** | *가**셨어요*** (gasyeosseoyo) |
| consonne *읽-* | *읽**으세요*** | *읽**으셨어요*** |

*-세요* sert donc à **trois** choses : affirmation, question, demande polie.

## Des mots entiers changent
| Neutre | Respectueux |
|---|---|
| *먹다, 마시다* | *드시다* |
| *있다* (être là) | *계시다* |
| *자다* | *주무시다* |
| *이름* | *성함* |
| *나이* | *연세* |
| *집* | *댁* (daek) |
| particule *이 / 가* | *께서* |
| *에게* (à) | *께* |

## Jamais pour soi
*저는 **드세요*** ✘ → *저는 먹어요* ✔

## S'abaisser
*드리다* (deurida) offrir à un aîné : *선물을 **드렸어요**.* *뵙다* (boepda) rencontrer : *내일 **뵙겠습니다**.*`,
  romanisation: {"주무시다":"jumusida","계시다":"gyesida","드시다":"deusida","저는 먹어요":"jeoneun meogeoyo","저는 드세요":"jeoneun deuseyo","저는 드셨어요":"jeoneun deusyeosseoyo","계세요":"gyeseyo","계십니다":"gyesimnida","맛있게 드세요.":"masitge deuseyo","많이 드세요.":"mani deuseyo","무슨 일을 하세요?":"museun ireul haseyo","무슨 일 하세요?":"museun il haseyo","직업이 뭐예요?":"jigeobi mwoyeyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "respectueux de « 자다 »", options: ["주무시다", "계시다", "드시다"], reponse: "주무시다" },
    { type: "paires", paires: [["하세요", "faire (respectueux)"], ["드세요", "manger / boire (respectueux)"], ["계세요", "être quelque part (respectueux)"], ["주무세요", "dormir (respectueux)"], ["말씀", "paroles (respectueux)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour vous-même, dites", options: ["저는 먹어요", "저는 드세요", "저는 드셨어요"], reponse: "저는 먹어요" },
    { type: "ordre", question: "Que faites-vous dans la vie ?", mots: ["무슨", "일을", "하세요?"], reponses: ["무슨 일을 하세요?"] },
    { type: "trous", question: "할머니께서 집에 ___.", indice: "est (respect)", reponses: ["계세요 / 계십니다"] },
    { type: "dictee", audio: "할머니께서 집에 계세요.", traduction: "Grand-mère est à la maison.", reponses: ["할머니께서 집에 계세요."] },
    { type: "traduction", sens: "fr-en", question: "Bon appétit.", reponses: ["맛있게 드세요. / 많이 드세요."] },
    { type: "ecoute", audio: "말씀 많이 들었습니다.", traduction: "J'ai beaucoup entendu parler de vous.", options: ["말씀 많이 들었습니다.", "성함이 어떻게 되세요?", "맛있게 드세요."], reponse: "말씀 많이 들었습니다." },
    { type: "traduction", sens: "fr-en", question: "Que faites-vous dans la vie ?", reponses: ["무슨 일을 하세요? / 무슨 일 하세요? / 직업이 뭐예요?"] },
    { type: "ordre", question: "Bon appétit.", mots: ["맛있게", "드세요."], reponses: ["맛있게 드세요."] },
    { type: "dictee", audio: "성함이 어떻게 되세요?", traduction: "Puis-je connaître votre nom ?", reponses: ["성함이 어떻게 되세요?"] },
  ],
});
