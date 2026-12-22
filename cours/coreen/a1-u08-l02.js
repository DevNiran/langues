Cours.lecon("coreen", {
  id: "a1-u08-l02",
  titre: "Les jours et les dates",
  objectifs: ["Dire le jour", "Dire la date", "Fixer un rendez-vous"],
  vocabulaire: [
    { id: "ko.oneul", en: "오늘", rom: "oneul", fr: "aujourd'hui", exemple: { en: "오늘은 날씨가 좋아요.", rom: "oneureun nalssiga joayo.", fr: "Il fait beau aujourd'hui." } },
    { id: "ko.naeil", en: "내일", rom: "naeil", fr: "demain", exemple: { en: "내일 다시 만나요.", rom: "naeil dasi mannayo.", fr: "On se revoit demain." } },
    { id: "ko.woryoil", en: "월요일", rom: "woryoil", fr: "lundi", exemple: { en: "월요일에 회의가 있어요.", rom: "woryoire hoeuiga isseoyo.", fr: "Lundi, il y a une réunion." } },
    { id: "ko.jumal", en: "주말", rom: "jumal", fr: "week-end", exemple: { en: "주말에 뭐 해요?", rom: "jumare mwo haeyo?", fr: "Que fais-tu ce week-end ?" } },
    { id: "ko.saengil", en: "생일", rom: "saengil", fr: "anniversaire", exemple: { en: "제 생일은 오월이에요.", rom: "je saengireun oworieyo.", fr: "Mon anniversaire est en mai." } },
    { id: "ko.eonje", en: "언제", rom: "eonje", fr: "quand", exemple: { en: "언제 한국에 가요?", rom: "eonje hanguge gayo?", fr: "Quand vas-tu en Corée ?" } },
  ],
  grammaire: `## Les jours : élément + 요일
| | | |
|---|---|---|
| *월요일* woryoil lundi | *화요일* hwayoil mardi | *수요일* suyoil mercredi |
| *목요일* mogyoil jeudi | *금요일* geumyoil vendredi | *토요일* toyoil samedi |
| *일요일* iryoil dimanche | | |

## Les mois : sino-coréen + 월
*일월* janvier, *이월* février… deux exceptions : juin ***유월*** (yuwol), octobre ***시월*** (siwol)

## La date
**année – mois – jour** : *이천이십칠년 삼월 오일* (… samwol oil) — le 5 mars 2027

## 에 ou pas ?
*월요일**에**, 주말**에***, mais **sans** 에 : *오늘, 내일, 어제* (eoje, hier), *지금*.`,
  romanisation: {"금요일":"geumyoil","월요일":"woryoil","목요일":"mogyoil","유월":"yuwol","육월":"yugwol","시월":"siwol","에":"e","내일 다시 만나요.":"naeil dasi mannayo","내일 또 만나요.":"naeil tto mannayo","내일 봐요.":"naeil bwayo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« vendredi »", options: ["금요일", "월요일", "목요일"], reponse: "금요일" },
    { type: "paires", paires: [["오늘", "aujourd'hui"], ["내일", "demain"], ["월요일", "lundi"], ["주말", "week-end"], ["생일", "anniversaire"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« juin »", options: ["유월", "육월", "시월"], reponse: "유월" },
    { type: "ordre", question: "Il fait beau aujourd'hui.", mots: ["오늘은", "날씨가", "좋아요."], reponses: ["오늘은 날씨가 좋아요."] },
    { type: "trous", question: "주말___ 뭐 해요?", indice: "(moment)", reponses: ["에"] },
    { type: "dictee", audio: "내일 다시 만나요.", traduction: "On se revoit demain.", reponses: ["내일 다시 만나요."] },
    { type: "traduction", sens: "fr-en", question: "On se revoit demain.", reponses: ["내일 다시 만나요. / 내일 또 만나요. / 내일 봐요."] },
    { type: "ecoute", audio: "월요일에 회의가 있어요.", traduction: "Lundi, il y a une réunion.", options: ["월요일에 회의가 있어요.", "주말에 뭐 해요?", "제 생일은 오월이에요."], reponse: "월요일에 회의가 있어요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 어제 »", options: ["hier", "demain", "aujourd'hui"], reponse: "hier" },
    { type: "ordre", question: "Quand vas-tu en Corée ?", mots: ["언제", "한국에", "가요?"], reponses: ["언제 한국에 가요?"] },
    { type: "dictee", audio: "제 생일은 오월이에요.", traduction: "Mon anniversaire est en mai.", reponses: ["제 생일은 오월이에요."] },
  ],
});
