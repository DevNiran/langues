Cours.lecon("coreen", {
  id: "a2-u06-l01",
  titre: "-는, -(으)ㄴ, -(으)ㄹ",
  objectifs: ["Construire une relative", "Choisir le temps", "Placer un adjectif devant un nom"],
  vocabulaire: [
    { id: "ko.ingneun-chaek", en: "읽는 책", rom: "ingneun chaek", fr: "le livre que je lis", exemple: { en: "지금 읽는 책이 재미있어요.", rom: "jigeum ingneun chaegi jaemiisseoyo.", fr: "Le livre que je lis en ce moment est intéressant." } },
    { id: "ko.meogeun-eumsik", en: "먹은 음식", rom: "meogeun eumsik", fr: "le plat que j'ai mangé", exemple: { en: "어제 먹은 음식이 매웠어요.", rom: "eoje meogeun eumsigi maewosseoyo.", fr: "Le plat que j'ai mangé hier était épicé." } },
    { id: "ko.hal-il", en: "할 일", rom: "hal il", fr: "des choses à faire", note: "Prononcé « hal lil ».", exemple: { en: "오늘 할 일이 많아요.", rom: "oneul hal iri manayo.", fr: "J'ai beaucoup de choses à faire aujourd'hui." } },
    { id: "ko.joeun", en: "좋은", rom: "joeun", fr: "bon (devant un nom)", exemple: { en: "정말 좋은 생각이에요.", rom: "jeongmal joeun saenggagieyo.", fr: "C'est vraiment une bonne idée." } },
    { id: "ko.yeppeun", en: "예쁜", rom: "yeppeun", fr: "joli (devant un nom)", exemple: { en: "예쁜 꽃을 샀어요.", rom: "yeppeun kkocheul sasseoyo.", fr: "J'ai acheté de jolies fleurs." } },
    { id: "ko.ttae", en: "때", rom: "ttae", fr: "moment / quand", exemple: { en: "시간이 있을 때 전화하세요.", rom: "sigani isseul ttae jeonhwahaseyo.", fr: "Appelez quand vous aurez le temps." } },
  ],
  grammaire: `## Tout ce qui décrit passe devant le nom
| Temps | Fin | Exemple |
|---|---|---|
| présent | *-는* | *먹**는** 사람* la personne **qui mange** |
| passé | *-(으)ㄴ* | *먹**은** 사람* **qui a mangé** |
| futur | *-(으)ㄹ* | *먹**을** 사람* **qui va manger** |

## Les adjectifs : -(으)ㄴ au présent
| | |
|---|---|
| voyelle *예쁘다* | *예**쁜** 꽃* |
| consonne *작다* | *작**은** 집* (jageun jip) |
| *있다 / 없다* | *맛있**는** 음식* (masinneun eumsik) |

## Le sujet garde 이 / 가
*제**가** 좋아하**는** 노래* (jega joahaneun norae) — la chanson **que j'aime**

## Des expressions en -ㄹ
- *먹**을 것*** (meogeul geot) — quelque chose à manger
- *갈 **때*** (gal ttae) — quand on y va`,
  romanisation: {"먹는 사람":"meongneun saram","먹은 사람":"meogeun saram","먹을 사람":"meogeul saram","읽은 책":"ilgeun chaek","읽는 책":"ingneun chaek","읽을 책":"ilgeul chaek","좋은":"joeun","할":"hal","제가 좋아하는 노래":"jega joahaneun norae","내가 좋아하는 노래":"naega joahaneun norae"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la personne qui mange »", options: ["먹는 사람", "먹은 사람", "먹을 사람"], reponse: "먹는 사람" },
    { type: "paires", paires: [["읽는 책", "le livre que je lis"], ["먹은 음식", "le plat que j'ai mangé"], ["할 일", "des choses à faire"], ["좋은", "bon (devant un nom)"], ["예쁜", "joli (devant un nom)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le livre que j'ai lu »", options: ["읽은 책", "읽는 책", "읽을 책"], reponse: "읽은 책" },
    { type: "ordre", question: "Le livre que je lis en ce moment est intéressant.", mots: ["지금", "읽는", "책이", "재미있어요."], reponses: ["지금 읽는 책이 재미있어요."] },
    { type: "trous", question: "정말 ___ 생각이에요. (좋다)", indice: "bonne", reponses: ["좋은"] },
    { type: "dictee", audio: "어제 먹은 음식이 매웠어요.", traduction: "Le plat que j'ai mangé hier était épicé.", reponses: ["어제 먹은 음식이 매웠어요."] },
    { type: "trous", question: "오늘 ___ 일이 많아요. (하다)", indice: "à faire", reponses: ["할"] },
    { type: "ecoute", audio: "오늘 할 일이 많아요.", traduction: "J'ai beaucoup de choses à faire aujourd'hui.", options: ["오늘 할 일이 많아요.", "정말 좋은 생각이에요.", "예쁜 꽃을 샀어요."], reponse: "오늘 할 일이 많아요." },
    { type: "traduction", sens: "fr-en", question: "la chanson que j'aime", reponses: ["제가 좋아하는 노래 / 내가 좋아하는 노래"] },
    { type: "ordre", question: "Appelez quand vous aurez le temps.", mots: ["시간이", "있을", "때", "전화하세요."], reponses: ["시간이 있을 때 전화하세요."] },
    { type: "dictee", audio: "예쁜 꽃을 샀어요.", traduction: "J'ai acheté de jolies fleurs.", reponses: ["예쁜 꽃을 샀어요."] },
  ],
});
