Cours.lecon("coreen", {
  id: "c2-u02-l01",
  titre: "Littérature et presse",
  objectifs: ["Lire quelques vers célèbres", "Décoder un titre de presse", "Situer les auteurs"],
  vocabulaire: [
    { id: "ko.siin", en: "시인", rom: "siin", fr: "poète", exemple: { en: "윤동주는 유명한 시인이다.", rom: "yundongjuneun yumyeonghan siinida.", fr: "Yun Dong-ju est un poète célèbre." } },
    { id: "ko.soseol", en: "소설", rom: "soseol", fr: "roman", exemple: { en: "한강의 소설을 읽었어요.", rom: "hangangui soseoreul ilgeosseoyo.", fr: "J'ai lu un roman de Han Kang." } },
    { id: "ko.haneul", en: "하늘", rom: "haneul", fr: "ciel", note: "Yun Dong-ju, « Prologue ».", exemple: { en: "하늘을 우러러 한 점 부끄럼이 없기를.", rom: "haneureul ureoreo han jeom bukkeureomi eopgireul.", fr: "Puissé-je, face au ciel, n'avoir aucune honte." } },
    { id: "ko.jindallaekkot", en: "진달래꽃", rom: "jindallaekkot", fr: "azalée", exemple: { en: "김소월은 「진달래꽃」을 썼다.", rom: "gimsoworeun jindallaekkocheul sseotda.", fr: "Kim Sowol a écrit « Les Azalées »." } },
    { id: "ko.jeongbu", en: "정부", rom: "jeongbu", fr: "gouvernement", exemple: { en: "정부가 대책을 발표했다.", rom: "jeongbuga daechaegeul balpyohaetda.", fr: "Le gouvernement a annoncé des mesures." } },
    { id: "ko.nollan", en: "논란", rom: "nollan", fr: "controverse", exemple: { en: "새 법을 두고 논란이 크다.", rom: "sae beobeul dugo nollani keuda.", fr: "La nouvelle loi suscite une vive controverse." } },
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

## Les titres de presse
| Procédé | Exemple |
|---|---|
| particules supprimées | *정부 대책 발표* |
| nom final | *물가 상승* hausse des prix |
| caractères isolés | *美* États-Unis, *日* Japon, *中* Chine, *北* Corée du Nord |`,
  romanisation: {"한강":"hangang","김소월":"gimsowol","윤동주":"yundongju","발표했다":"balpyohaetda","발표하였다":"balpyohayeotda","한강의 소설을 읽었어요.":"hangangui soseoreul ilgeosseoyo","한강 소설을 읽었어요.":"hangang soseoreul ilgeosseoyo","한강의 소설을 읽었습니다.":"hangangui soseoreul ilgeotseumnida"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 北 » dans un titre", options: ["la Corée du Nord", "le Japon", "le sud"], reponse: "la Corée du Nord" },
    { type: "paires", paires: [["시인", "poète"], ["소설", "roman"], ["하늘", "ciel"], ["진달래꽃", "azalée"], ["정부", "gouvernement"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Prix Nobel de littérature 2024", options: ["한강", "김소월", "윤동주"], reponse: "한강" },
    { type: "ordre", question: "Yun Dong-ju est un poète célèbre.", mots: ["윤동주는", "유명한", "시인이다."], reponses: ["윤동주는 유명한 시인이다."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 물가 상승 »", options: ["hausse des prix", "montée des eaux", "baisse des salaires"], reponse: "hausse des prix" },
    { type: "dictee", audio: "한강의 소설을 읽었어요.", traduction: "J'ai lu un roman de Han Kang.", reponses: ["한강의 소설을 읽었어요."] },
    { type: "trous", question: "정부가 대책을 ___. (발표하다, écrit, passé)", indice: "a annoncé", reponses: ["발표했다 / 발표하였다"] },
    { type: "ecoute", audio: "하늘을 우러러 한 점 부끄럼이 없기를.", traduction: "Puissé-je, face au ciel, n'avoir aucune honte.", options: ["하늘을 우러러 한 점 부끄럼이 없기를.", "김소월은 「진달래꽃」을 썼다.", "정부가 대책을 발표했다."], reponse: "하늘을 우러러 한 점 부끄럼이 없기를." },
    { type: "traduction", sens: "fr-en", question: "J'ai lu un roman de Han Kang.", reponses: ["한강의 소설을 읽었어요. / 한강 소설을 읽었어요. / 한강의 소설을 읽었습니다."] },
    { type: "ordre", question: "La nouvelle loi suscite une vive controverse.", mots: ["새", "법을", "두고", "논란이", "크다."], reponses: ["새 법을 두고 논란이 크다."] },
    { type: "dictee", audio: "정부가 대책을 발표했다.", traduction: "Le gouvernement a annoncé des mesures.", reponses: ["정부가 대책을 발표했다."] },
  ],
});
