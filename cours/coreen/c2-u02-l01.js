Cours.lecon("coreen", {
  id: "c2-u02-l01",
  titre: "La littérature",
  objectifs: ["Lire quelques vers célèbres", "Situer les auteurs", "Reconnaître la langue poétique"],
  vocabulaire: [
    { id: "ko.siin", en: "시인", rom: "siin", fr: "poète", exemple: { en: "윤동주는 유명한 시인이다.", rom: "yundongjuneun yumyeonghan siinida.", fr: "Yun Dong-ju est un poète célèbre." } },
    { id: "ko.soseol", en: "소설", rom: "soseol", fr: "roman", exemple: { en: "한강의 소설을 읽었어요.", rom: "hangangui soseoreul ilgeosseoyo.", fr: "J'ai lu un roman de Han Kang." } },
    { id: "ko.haneul", en: "하늘", rom: "haneul", fr: "ciel", note: "Yun Dong-ju, « Prologue ».", exemple: { en: "하늘을 우러러 한 점 부끄럼이 없기를.", rom: "haneureul ureoreo han jeom bukkeureomi eopgireul.", fr: "Puissé-je, face au ciel, n'avoir aucune honte." } },
    { id: "ko.jindallaekkot", en: "진달래꽃", rom: "jindallaekkot", fr: "azalée", exemple: { en: "김소월은 「진달래꽃」을 썼다.", rom: "gimsoworeun jindallaekkocheul sseotda.", fr: "Kim Sowol a écrit « Les Azalées »." } },
    { id: "ko.jakga", en: "작가", rom: "jakga", fr: "écrivain", exemple: { en: "이 작가의 문체는 아름답다.", rom: "i jakgaui muncheneun areumdapda.", fr: "Le style de cet écrivain est beau." } },
    { id: "ko.juingong", en: "주인공", rom: "juingong", fr: "personnage principal", exemple: { en: "주인공은 끝까지 침묵한다.", rom: "juingongeun kkeutkkaji chimmukanda.", fr: "Le personnage principal se tait jusqu'au bout." } },
  ],
  grammaire: `## Deux poèmes que tout le monde connaît
*죽는 날까지 하늘을 우러러 / 한 점 부끄럼이 없기를* (Yun Dong-ju, 1941)
« Jusqu'au jour de ma mort, face au ciel, puissé-je n'avoir pas une ombre de honte »

*나 보기가 역겨워 / 가실 때에는 / 말없이 고이 보내 드리오리다* (Kim Sowol, 1925)
« Quand, las de me voir, vous partirez, sans un mot, doucement, je vous laisserai aller. »

*-(으)오리다* : promesse ancienne et respectueuse. *-기를* : vœu, le verbe est sous-entendu.

## Repères
| Auteur | Œuvre |
|---|---|
| *박경리* Pak Kyongni | *토지* (La Terre) |
| *조세희* Cho Se-hui | *난장이가 쏘아올린 작은 공* |
| *한강* Han Kang, Nobel 2024 | *채식주의자* (La Végétarienne), *소년이 온다* |

## Le récit
Les romans emploient le style neutre en *-다*, souvent au passé : *그는 말없이 문을 닫**았다**.* — Il ferma la porte sans un mot.`,
  romanisation: {"한강":"han gang","김소월":"gim sowol","윤동주":"yun dongju","박경리":"bak gyeongni","시인":"siin","한강의 소설을 읽었어요.":"hangangui soseoreul ilgeosseoyo.","한강 소설을 읽었어요.":"hangang soseoreul ilgeosseoyo.","한강의 소설을 읽었습니다.":"hangangui soseoreul ilgeotseumnida."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Prix Nobel de littérature 2024", options: ["한강", "김소월", "윤동주"], reponse: "한강" },
    { type: "paires", paires: [["시인", "poète"], ["소설", "roman"], ["하늘", "ciel"], ["진달래꽃", "azalée"], ["작가", "écrivain"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« -기를 » à la fin d'un vers exprime", options: ["un vœu", "un ordre", "un regret"], reponse: "un vœu" },
    { type: "ordre", question: "Yun Dong-ju est un poète célèbre.", mots: ["윤동주는", "유명한", "시인이다."], reponses: ["윤동주는 유명한 시인이다."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Auteur des « Azalées »", options: ["김소월", "박경리", "한강"], reponse: "김소월" },
    { type: "dictee", audio: "한강의 소설을 읽었어요.", traduction: "J'ai lu un roman de Han Kang.", reponses: ["한강의 소설을 읽었어요."] },
    { type: "trous", question: "윤동주는 유명한 ___이다.", indice: "poète", reponses: ["시인"] },
    { type: "ecoute", audio: "하늘을 우러러 한 점 부끄럼이 없기를.", traduction: "Puissé-je, face au ciel, n'avoir aucune honte.", options: ["하늘을 우러러 한 점 부끄럼이 없기를.", "김소월은 「진달래꽃」을 썼다.", "이 작가의 문체는 아름답다."], reponse: "하늘을 우러러 한 점 부끄럼이 없기를." },
    { type: "traduction", sens: "fr-en", question: "J'ai lu un roman de Han Kang.", reponses: ["한강의 소설을 읽었어요. / 한강 소설을 읽었어요. / 한강의 소설을 읽었습니다."] },
    { type: "ordre", question: "Le personnage principal se tait jusqu'au bout.", mots: ["주인공은", "끝까지", "침묵한다."], reponses: ["주인공은 끝까지 침묵한다."] },
    { type: "dictee", audio: "이 작가의 문체는 아름답다.", traduction: "Le style de cet écrivain est beau.", reponses: ["이 작가의 문체는 아름답다."] },
  ],
});
