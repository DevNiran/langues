Cours.lecon("coreen", {
  id: "b1-u03-l02",
  titre: "-(으)려고, -기로 했다 : l'intention",
  objectifs: ["Exprimer un but", "Choisir 러 ou 려고", "Annoncer une décision"],
  vocabulaire: [
    { id: "ko.euryeogo", en: "〜(으)려고", rom: "euryeogo", fr: "avec l'intention de", exemple: { en: "살을 빼려고 운동해요.", rom: "sareul ppaeryeogo undonghaeyo.", fr: "Je fais du sport pour maigrir." } },
    { id: "ko.giro-haesseoyo", en: "〜기로 했어요", rom: "giro haesseoyo", fr: "avoir décidé de", exemple: { en: "술을 끊기로 했어요.", rom: "sureul kkeunkiro haesseoyo.", fr: "J'ai décidé d'arrêter l'alcool." } },
    { id: "ko.gyehoek", en: "계획", rom: "gyehoek", fr: "projet", exemple: { en: "여름 휴가 계획이 있어요?", rom: "yeoreum hyuga gyehoegi isseoyo?", fr: "As-tu des projets pour les vacances d'été ?" } },
    { id: "ko.eureo", en: "〜(으)러", rom: "eureo", fr: "(aller) pour", exemple: { en: "책을 빌리러 도서관에 가요.", rom: "chaegeul billireo doseogwane gayo.", fr: "Je vais à la bibliothèque emprunter un livre." } },
    { id: "ko.euryeogo-hada", en: "〜(으)려고 하다", rom: "euryeogo hada", fr: "compter faire", exemple: { en: "내년에 이사하려고 해요.", rom: "naenyeone isaharyeogo haeyo.", fr: "Je compte déménager l'année prochaine." } },
    { id: "ko.eul-saenggagida", en: "〜(으)ㄹ 생각이다", rom: "eul saenggagida", fr: "penser faire", exemple: { en: "한국에서 일할 생각이에요.", rom: "hangugeseo ilhal saenggagieyo.", fr: "Je pense travailler en Corée." } },
  ],
  grammaire: `## Pour, avec l'intention de
| | 러 | 려고 |
|---|---|---|
| verbe suivant | *가다, 오다, 다니다* | n'importe lequel |
| ordre ou proposition après | ✔ | ✘ |

*밥 먹**으러** 가자!* (bap meogeureo gaja) — Allons manger !

## Du projet à la décision
| Forme | Degré |
|---|---|
| *갈 **생각이에요*** (gal saenggagieyo) | j'y pense |
| *가**려고 해요*** (garyeogo haeyo) | je compte y aller |
| *가**기로 했어요*** (gagiro haesseoyo) | c'est décidé |

## J'allais le faire, mais…
*전화하**려고 했는데** 잊어버렸어요.* (jeonhwaharyeogo haenneunde ijeobeoryeosseoyo) — Je comptais appeler, mais j'ai oublié.

## Décider ensemble
*우리 여섯 시에 만나**기로 했어요**.* — Nous avons **convenu** de nous voir à six heures.`,
  romanisation: {"으러":"eureo","려고":"ryeogo","러":"reo","기로":"giro","내년에 이사하려고 해요.":"naenyeone isaharyeogo haeyo.","내년에 이사할 생각이에요.":"naenyeone isahal saenggagieyo."},
  exercices: [
    { type: "trous", question: "밥 먹___ 가자!", indice: "pour (aller)", reponses: ["으러"] },
    { type: "paires", paires: [["〜(으)려고", "avec l'intention de"], ["〜기로 했어요", "avoir décidé de"], ["계획", "projet"], ["〜(으)러", "(aller) pour"], ["〜(으)려고 하다", "compter faire"]] },
    { type: "trous", question: "살을 빼___ 운동해요.", indice: "pour (intention)", reponses: ["려고"] },
    { type: "ordre", question: "Je fais du sport pour maigrir.", mots: ["살을", "빼려고", "운동해요."], reponses: ["살을 빼려고 운동해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 끊기로 했어요 »", options: ["j'ai décidé d'arrêter", "j'ai essayé d'arrêter", "j'arrête toujours"], reponse: "j'ai décidé d'arrêter" },
    { type: "dictee", audio: "술을 끊기로 했어요.", traduction: "J'ai décidé d'arrêter l'alcool.", reponses: ["술을 끊기로 했어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avant un ordre, « pour » se dit", options: ["러", "려고", "기로"], reponse: "러" },
    { type: "ecoute", audio: "여름 휴가 계획이 있어요?", traduction: "As-tu des projets pour les vacances d'été ?", options: ["여름 휴가 계획이 있어요?", "책을 빌리러 도서관에 가요.", "내년에 이사하려고 해요."], reponse: "여름 휴가 계획이 있어요?" },
    { type: "traduction", sens: "fr-en", question: "Je compte déménager l'année prochaine.", reponses: ["내년에 이사하려고 해요. / 내년에 이사할 생각이에요."] },
    { type: "ordre", question: "Je pense travailler en Corée.", mots: ["한국에서", "일할", "생각이에요."], reponses: ["한국에서 일할 생각이에요."] },
    { type: "dictee", audio: "내년에 이사하려고 해요.", traduction: "Je compte déménager l'année prochaine.", reponses: ["내년에 이사하려고 해요."] },
  ],
});
