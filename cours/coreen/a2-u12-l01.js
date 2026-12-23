Cours.lecon("coreen", {
  id: "a2-u12-l01",
  titre: "에게, 한테, 부터, 까지, (으)로",
  objectifs: ["Dire à qui et de qui", "Dire de… à", "Dire par quel moyen"],
  vocabulaire: [
    { id: "ko.hante", en: "한테", rom: "hante", fr: "à (une personne, oral)", exemple: { en: "친구한테 선물을 줬어요.", rom: "chinguhante seonmureul jwosseoyo.", fr: "J'ai offert un cadeau à un ami." } },
    { id: "ko.hanteseo", en: "한테서", rom: "hanteseo", fr: "de la part de", exemple: { en: "언니한테서 편지를 받았어요.", rom: "eonnihanteseo pyeonjireul badasseoyo.", fr: "J'ai reçu une lettre de ma grande sœur." } },
    { id: "ko.buteo", en: "부터", rom: "buteo", fr: "à partir de (temps)", exemple: { en: "내일부터 휴가예요.", rom: "naeilbuteo hyugayeyo.", fr: "Je suis en congé à partir de demain." } },
    { id: "ko.kkaji", en: "까지", rom: "kkaji", fr: "jusqu'à", exemple: { en: "아홉 시까지 오세요.", rom: "ahop sikkaji oseyo.", fr: "Venez avant neuf heures." } },
    { id: "ko.eu-ro", en: "(으)로", rom: "(eu)ro", fr: "en, par, vers", exemple: { en: "젓가락으로 먹어요.", rom: "jeotgarageuro meogeoyo.", fr: "On mange avec des baguettes." } },
    { id: "ko.man", en: "만", rom: "man", fr: "seulement", exemple: { en: "물만 주세요.", rom: "mulman juseyo.", fr: "Juste de l'eau, s'il vous plaît." } },
  ],
  grammaire: `## À qui, de qui
| Sens | Oral | Écrit | Respect |
|---|---|---|---|
| à quelqu'un | *한테* | *에게* | *께* kke |
| de quelqu'un | *한테서* | *에게서* | *께* |

Pour une chose ou un lieu : *에* — *학교**에** 전화했어요.*

## De… à : temps ou lieu ?
| | De | À |
|---|---|---|
| temps | *아침**부터*** | *저녁**까지*** |
| lieu | *서울**에서*** | *부산**까지*** |

## (으)로 : trois emplois
- moyen : *버스**로*** (beoseuro) en bus
- direction : *오른쪽**으로*** (oreunjjogeuro) vers la droite
- langue, matière : *한국어**로*** (hangugeoro) en coréen

*으로* après consonne, *로* après voyelle **ou ㄹ** : *지하철**로***.`,
  romanisation: {"한테":"hante","에게":"ege","에서":"eseo","로":"ro","아홉 시부터 여섯 시까지":"ahop sibuteo yeoseot sikkaji","아홉 시에서 여섯 시로":"ahop sieseo yeoseot siro","아홉 시까지 여섯 시부터":"ahop sikkaji yeoseot sibuteo","물만 주세요.":"mulman juseyo.","물만 좀 주세요.":"mulman jom juseyo."},
  exercices: [
    { type: "trous", question: "친구___ 선물을 줬어요.", indice: "à", reponses: ["한테 / 에게"] },
    { type: "paires", paires: [["한테", "à (une personne, oral)"], ["한테서", "de la part de"], ["부터", "à partir de (temps)"], ["까지", "jusqu'à"], ["(으)로", "en, par, vers"]] },
    { type: "trous", question: "서울___ 부산까지", indice: "de (lieu)", reponses: ["에서"] },
    { type: "ordre", question: "J'ai offert un cadeau à un ami.", mots: ["친구한테", "선물을", "줬어요."], reponses: ["친구한테 선물을 줬어요."] },
    { type: "trous", question: "버스___ 가요.", indice: "en", reponses: ["로"] },
    { type: "dictee", audio: "언니한테서 편지를 받았어요.", traduction: "J'ai reçu une lettre de ma grande sœur.", reponses: ["언니한테서 편지를 받았어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« de neuf heures à six heures »", options: ["아홉 시부터 여섯 시까지", "아홉 시에서 여섯 시로", "아홉 시까지 여섯 시부터"], reponse: "아홉 시부터 여섯 시까지" },
    { type: "ecoute", audio: "아홉 시까지 오세요.", traduction: "Venez avant neuf heures.", options: ["아홉 시까지 오세요.", "내일부터 휴가예요.", "젓가락으로 먹어요."], reponse: "아홉 시까지 오세요." },
    { type: "traduction", sens: "fr-en", question: "Juste de l'eau, s'il vous plaît.", reponses: ["물만 주세요. / 물만 좀 주세요."] },
    { type: "ordre", question: "On mange avec des baguettes.", mots: ["젓가락으로", "먹어요."], reponses: ["젓가락으로 먹어요."] },
    { type: "dictee", audio: "내일부터 휴가예요.", traduction: "Je suis en congé à partir de demain.", reponses: ["내일부터 휴가예요."] },
  ],
});
