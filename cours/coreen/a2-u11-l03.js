Cours.lecon("coreen", {
  id: "a2-u11-l03",
  titre: "위, 아래, 옆 : où est l'objet ?",
  objectifs: ["Situer un objet", "Demander où il est", "Placer le mot de position"],
  vocabulaire: [
    { id: "ko.wi-a2-u11-l03", en: "위", rom: "wi", fr: "dessus / sur", exemple: { en: "열쇠가 책상 위에 있어요.", rom: "yeolsoega chaeksang wie isseoyo.", fr: "La clé est sur le bureau." } },
    { id: "ko.arae", en: "아래", rom: "arae", fr: "dessous / sous", exemple: { en: "고양이가 의자 아래에 있어요.", rom: "goyangiga uija araee isseoyo.", fr: "Le chat est sous la chaise." } },
    { id: "ko.yeop", en: "옆", rom: "yeop", fr: "à côté", exemple: { en: "은행 옆에 약국이 있어요.", rom: "eunhaeng yeope yakgugi isseoyo.", fr: "À côté de la banque, il y a une pharmacie." } },
    { id: "ko.an-a2-u11-l03", en: "안", rom: "an", fr: "dedans / dans", exemple: { en: "우유는 냉장고 안에 있어요.", rom: "uyuneun naengjanggo ane isseoyo.", fr: "Le lait est dans le réfrigérateur." } },
    { id: "ko.ap", en: "앞", rom: "ap", fr: "devant", exemple: { en: "역 앞에서 만나요.", rom: "yeok apeseo mannayo.", fr: "On se retrouve devant la gare." } },
    { id: "ko.dwi", en: "뒤", rom: "dwi", fr: "derrière", exemple: { en: "학교 뒤에 산이 있어요.", rom: "hakgyo dwie sani isseoyo.", fr: "Derrière l'école, il y a une montagne." } },
    { id: "ko.sai", en: "사이", rom: "sai", fr: "entre", exemple: { en: "병원과 은행 사이에 있어요.", rom: "byeongwongwa eunhaeng saie isseoyo.", fr: "C'est entre l'hôpital et la banque." } },
  ],
  grammaire: `## Lieu + position + 에
L'inverse du français : « bureau **dessus** ».
*책상 **위에*** (chaeksang wie) — sur le bureau

| Mot | Sens |
|---|---|
| *위* | dessus |
| *아래 / 밑* mit | dessous |
| *앞 / 뒤* | devant / derrière |
| *안 / 밖* bak | dedans / dehors |
| *옆* | à côté |
| *오른쪽* oreunjjok | à droite |
| *왼쪽* oenjjok | à gauche |

## 에 ou 에서 ?
- on y **est** : *역 앞**에** 있어요.*
- on y **fait** quelque chose : *역 앞**에서** 만나요.*

## Deux « 안 »
*안* = dedans, après un nom ; *안* = ne… pas, devant un verbe : *집 **안**에 있어요* / ***안** 가요*.`,
  romanisation: {"위에":"wie","에서":"eseo","은행 옆에":"eunhaeng yeope","옆 은행에":"yeop eunhaenge","은행에 옆":"eunhaenge yeop","우유는 냉장고 안에 있어요.":"uyuneun naengjanggo ane isseoyo.","우유가 냉장고 안에 있어요.":"uyuga naengjanggo ane isseoyo.","우유는 냉장고에 있어요.":"uyuneun naengjanggoe isseoyo."},
  exercices: [
    { type: "trous", question: "열쇠가 책상 ___ 있어요.", indice: "sur", reponses: ["위에"] },
    { type: "paires", paires: [["위", "dessus / sur"], ["아래", "dessous / sous"], ["옆", "à côté"], ["안", "dedans / dans"], ["앞", "devant"]] },
    { type: "trous", question: "역 앞___ 만나요.", indice: "(on y fait)", reponses: ["에서"] },
    { type: "ordre", question: "La clé est sur le bureau.", mots: ["열쇠가", "책상", "위에", "있어요."], reponses: ["열쇠가 책상 위에 있어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« à côté de la banque »", options: ["은행 옆에", "옆 은행에", "은행에 옆"], reponse: "은행 옆에" },
    { type: "dictee", audio: "고양이가 의자 아래에 있어요.", traduction: "Le chat est sous la chaise.", reponses: ["고양이가 의자 아래에 있어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 왼쪽 »", options: ["à gauche", "à droite", "en face"], reponse: "à gauche" },
    { type: "ecoute", audio: "은행 옆에 약국이 있어요.", traduction: "À côté de la banque, il y a une pharmacie.", options: ["은행 옆에 약국이 있어요.", "우유는 냉장고 안에 있어요.", "역 앞에서 만나요."], reponse: "은행 옆에 약국이 있어요." },
    { type: "traduction", sens: "fr-en", question: "Le lait est dans le réfrigérateur.", reponses: ["우유는 냉장고 안에 있어요. / 우유가 냉장고 안에 있어요. / 우유는 냉장고에 있어요."] },
    { type: "ordre", question: "C'est entre l'hôpital et la banque.", mots: ["병원과", "은행", "사이에", "있어요."], reponses: ["병원과 은행 사이에 있어요."] },
    { type: "dictee", audio: "학교 뒤에 산이 있어요.", traduction: "Derrière l'école, il y a une montagne.", reponses: ["학교 뒤에 산이 있어요."] },
  ],
});
