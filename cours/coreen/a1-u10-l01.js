Cours.lecon("coreen", {
  id: "a1-u10-l01",
  titre: "Au restaurant",
  objectifs: ["Commander", "Parler du goût", "Demander l'addition"],
  vocabulaire: [
    { id: "ko.juseyo", en: "주세요", rom: "juseyo", fr: "donnez-moi, s'il vous plaît", exemple: { en: "비빔밥 하나 주세요.", rom: "bibimbap hana juseyo.", fr: "Un bibimbap, s'il vous plaît." } },
    { id: "ko.menyu", en: "메뉴", rom: "menyu", fr: "menu", exemple: { en: "메뉴 좀 보여 주세요.", rom: "menyu jom boyeo juseyo.", fr: "Montrez-moi le menu, s'il vous plaît." } },
    { id: "ko.masisseoyo", en: "맛있어요", rom: "masisseoyo", fr: "c'est bon / délicieux", exemple: { en: "이 김치는 정말 맛있어요.", rom: "i gimchineun jeongmal masisseoyo.", fr: "Ce kimchi est vraiment délicieux." } },
    { id: "ko.maewoyo", en: "매워요", rom: "maewoyo", fr: "c'est épicé", exemple: { en: "이거 많이 매워요?", rom: "igeo mani maewoyo?", fr: "C'est très épicé ?" } },
    { id: "ko.yeogiyo", en: "여기요", rom: "yeogiyo", fr: "par ici, s'il vous plaît !", exemple: { en: "여기요, 주문할게요.", rom: "yeogiyo, jumunhalgeyo.", fr: "S'il vous plaît, je voudrais commander." } },
    { id: "ko.gyesanhae-juseyo", en: "계산해 주세요", rom: "gyesanhae juseyo", fr: "l'addition, s'il vous plaît", exemple: { en: "여기 계산해 주세요.", rom: "yeogi gyesanhae juseyo.", fr: "L'addition par ici, s'il vous plaît." } },
  ],
  grammaire: `## Commander
**plat + nombre coréen + 주세요** : *김밥 **두 줄** 주세요.*, *불고기 **이 인분** 주세요.* (i inbun : deux portions)

## Au restaurant
| Coréen | Français |
|---|---|
| *몇 분이세요?* (myeot buniseyo) | Vous êtes combien ? |
| *안 맵게 해 주세요.* (an maepge hae juseyo) | Pas épicé, s'il vous plaît. |
| *고기 빼고 주세요.* (gogi ppaego juseyo) | Sans viande, s'il vous plaît. |
| *포장해 주세요.* (pojanghae juseyo) | À emporter, s'il vous plaît. |
| *잘 먹겠습니다.* (jal meokgesseumnida) | avant de manger |
| *잘 먹었습니다.* (jal meogeosseumnida) | après |

## À savoir
Les petits plats (*반찬* banchan) et l'eau sont **gratuits** et resservis. Il y a souvent une sonnette sur la table. **Pas de pourboire.**`,
  romanisation: {"주세요":"juseyo","안 맵게 해 주세요":"an maepge hae juseyo","많이 주세요":"mani juseyo","포장해 주세요":"pojanghae juseyo","잘 먹겠습니다":"jal meokgesseumnida","잘 먹었습니다":"jal meogeosseumnida","계산해 주세요":"gyesanhae juseyo","맛있어요.":"masisseoyo","정말 맛있어요.":"jeongmal masisseoyo","커피 한 잔 주세요.":"keopi han jan juseyo","커피 하나 주세요.":"keopi hana juseyo","커피 주세요.":"keopi juseyo"},
  exercices: [
    { type: "trous", question: "비빔밥 하나 ___.", indice: "s'il vous plaît", reponses: ["주세요"] },
    { type: "paires", paires: [["주세요", "donnez-moi, s'il vous plaît"], ["메뉴", "menu"], ["맛있어요", "c'est bon / délicieux"], ["매워요", "c'est épicé"], ["여기요", "par ici, s'il vous plaît !"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pas trop épicé :", options: ["안 맵게 해 주세요", "많이 주세요", "포장해 주세요"], reponse: "안 맵게 해 주세요" },
    { type: "ordre", question: "Un bibimbap, s'il vous plaît.", mots: ["비빔밥", "하나", "주세요."], reponses: ["비빔밥 하나 주세요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avant de manger, on dit", options: ["잘 먹겠습니다", "잘 먹었습니다", "계산해 주세요"], reponse: "잘 먹겠습니다" },
    { type: "dictee", audio: "메뉴 좀 보여 주세요.", traduction: "Montrez-moi le menu, s'il vous plaît.", reponses: ["메뉴 좀 보여 주세요."] },
    { type: "traduction", sens: "fr-en", question: "C'est délicieux.", reponses: ["맛있어요. / 정말 맛있어요."] },
    { type: "ecoute", audio: "이 김치는 정말 맛있어요.", traduction: "Ce kimchi est vraiment délicieux.", options: ["이 김치는 정말 맛있어요.", "이거 많이 매워요?", "여기 계산해 주세요."], reponse: "이 김치는 정말 맛있어요." },
    { type: "traduction", sens: "fr-en", question: "Un café, s'il vous plaît.", reponses: ["커피 한 잔 주세요. / 커피 하나 주세요. / 커피 주세요."] },
    { type: "ordre", question: "L'addition par ici, s'il vous plaît.", mots: ["여기", "계산해", "주세요."], reponses: ["여기 계산해 주세요."] },
    { type: "dictee", audio: "이거 많이 매워요?", traduction: "C'est très épicé ?", reponses: ["이거 많이 매워요?"] },
  ],
});
