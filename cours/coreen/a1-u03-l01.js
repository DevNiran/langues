Cours.lecon("coreen", {
  id: "a1-u03-l01",
  titre: "Il, i, sam : les nombres sino-coréens",
  objectifs: ["Compter en sino-coréen", "Dire un numéro", "Lire les grands nombres"],
  vocabulaire: [
    { id: "ko.il", en: "일", rom: "il", fr: "un (sino-coréen)", exemple: { en: "일, 이, 삼, 시작!", rom: "il, i, sam, sijak!", fr: "Un, deux, trois, partez !" } },
    { id: "ko.sip", en: "십", rom: "sip", fr: "dix", exemple: { en: "십까지 세어 보세요.", rom: "sipkkaji seeo boseyo.", fr: "Comptez jusqu'à dix." } },
    { id: "ko.baek", en: "백", rom: "baek", fr: "cent", exemple: { en: "백 원만 주세요.", rom: "baek wonman juseyo.", fr: "Donnez-moi juste cent wons." } },
    { id: "ko.cheon", en: "천", rom: "cheon", fr: "mille", exemple: { en: "이 물은 천 원이에요.", rom: "i mureun cheon wonieyo.", fr: "Cette eau coûte mille wons." } },
    { id: "ko.man", en: "만", rom: "man", fr: "dix mille", exemple: { en: "만 원 있어요?", rom: "man won isseoyo?", fr: "Tu as dix mille wons ?" } },
    { id: "ko.jeonhwabeonho", en: "전화번호", rom: "jeonhwabeonho", fr: "numéro de téléphone", exemple: { en: "전화번호가 뭐예요?", rom: "jeonhwabeonhoga mwoyeyo?", fr: "Quel est votre numéro de téléphone ?" } },
  ],
  grammaire: `## De 0 à 10
| | | |
|---|---|---|
| 0 *영 / 공* yeong / gong | 1 *일* il | 2 *이* i |
| 3 *삼* sam | 4 *사* sa | 5 *오* o |
| 6 *육* yuk | 7 *칠* chil | 8 *팔* pal |
| 9 *구* gu | 10 *십* sip | |

## Après 10
| | |
|---|---|
| 11 | *십일* (sibil) |
| 20 | *이십* (isip) = 2 × 10 |
| 35 | *삼십오* (samsibo) |
| 100 | *백* |

## On compte par dix mille
10 000 *만*, 50 000 *오만*, 100 000 *십만* (simman)

## Quand les employer ?
Prix, dates, minutes, numéros de téléphone, étages. Le 0 d'un téléphone se dit *공*.`,
  romanisation: {"이십":"isip","십이":"sibi","이백":"ibaek","칠":"chil","팔":"pal","육":"yuk","삼십오":"samsibo","만 원":"man won"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "20", options: ["이십", "십이", "이백"], reponse: "이십" },
    { type: "paires", paires: [["일", "un (sino-coréen)"], ["십", "dix"], ["백", "cent"], ["천", "mille"], ["만", "dix mille"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "7", options: ["칠", "팔", "육"], reponse: "칠" },
    { type: "ordre", question: "Un, deux, trois, partez !", mots: ["일,", "이,", "삼,", "시작!"], reponses: ["일, 이, 삼, 시작!"] },
    { type: "traduction", sens: "fr-en", question: "35", reponses: ["삼십오"] },
    { type: "dictee", audio: "십까지 세어 보세요.", traduction: "Comptez jusqu'à dix.", reponses: ["십까지 세어 보세요."] },
    { type: "traduction", sens: "fr-en", question: "dix mille wons", reponses: ["만 원 / 만원"] },
    { type: "ecoute", audio: "백 원만 주세요.", traduction: "Donnez-moi juste cent wons.", options: ["백 원만 주세요.", "이 물은 천 원이에요.", "만 원 있어요?"], reponse: "백 원만 주세요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour un prix, on emploie les nombres", options: ["sino-coréens", "coréens", "au choix"], reponse: "sino-coréens" },
    { type: "ordre", question: "Tu as dix mille wons ?", mots: ["만", "원", "있어요?"], reponses: ["만 원 있어요?"] },
    { type: "dictee", audio: "이 물은 천 원이에요.", traduction: "Cette eau coûte mille wons.", reponses: ["이 물은 천 원이에요."] },
  ],
});
