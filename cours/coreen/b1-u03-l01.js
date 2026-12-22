Cours.lecon("coreen", {
  id: "b1-u03-l01",
  titre: "Expérience et intention",
  objectifs: ["Parler de ses expériences", "Exprimer une intention", "Dire qu'on essaie"],
  vocabulaire: [
    { id: "ko.eun-jeogi-itda", en: "〜(으)ㄴ 적이 있다", rom: "eun jeogi itda", fr: "avoir déjà fait", exemple: { en: "제주도에 가 본 적이 있어요?", rom: "jejudoe ga bon jeogi isseoyo?", fr: "Êtes-vous déjà allé à Jeju ?" } },
    { id: "ko.euryeogo", en: "〜(으)려고", rom: "euryeogo", fr: "avec l'intention de", exemple: { en: "살을 빼려고 운동해요.", rom: "sareul ppaeryeogo undonghaeyo.", fr: "Je fais du sport pour maigrir." } },
    { id: "ko.a", en: "〜아 / 어 보다", rom: "a / eo boda", fr: "essayer de", exemple: { en: "이 옷 한번 입어 보세요.", rom: "i ot hanbeon ibeo boseyo.", fr: "Essayez donc ce vêtement." } },
    { id: "ko.giro-haesseoyo", en: "〜기로 했어요", rom: "giro haesseoyo", fr: "avoir décidé de", exemple: { en: "술을 끊기로 했어요.", rom: "sureul kkeunkiro haesseoyo.", fr: "J'ai décidé d'arrêter l'alcool." } },
    { id: "ko.gyehoek", en: "계획", rom: "gyehoek", fr: "projet", exemple: { en: "여름 휴가 계획이 있어요?", rom: "yeoreum hyuga gyehoegi isseoyo?", fr: "As-tu des projets pour les vacances d'été ?" } },
    { id: "ko.eureo", en: "〜(으)러", rom: "eureo", fr: "(aller) pour", exemple: { en: "책을 빌리러 도서관에 가요.", rom: "chaegeul billireo doseogwane gayo.", fr: "Je vais à la bibliothèque emprunter un livre." } },
  ],
  grammaire: `## Avoir déjà fait
passé en *-(으)ㄴ* + *적이 있어요 / 없어요* :
*먹**은 적이 있어요*** ; souvent avec *보다* : *먹어 **본 적이 있어요*** (meogeo bon jeogi isseoyo).

## Essayer : 아 / 어 보다
| | |
|---|---|
| *먹**어 보세요*** | goûtez |
| *가 **봤어요*** | j'y suis (déjà) allé, pour voir |

## Pour, avec l'intention de
| | 러 | 려고 |
|---|---|---|
| verbe suivant | *가다, 오다, 다니다* | n'importe lequel |
| ordre ou proposition après | ✔ | ✘ |

*밥 먹**으러** 가자!* (bap meogeureo gaja) — Allons manger !

## Projets
- *가**려고 해요*** (garyeogo haeyo) — je compte y aller
- *가**기로 했어요*** — j'ai décidé d'y aller
- *갈 **생각이에요*** (gal saenggagieyo) — je pense y aller`,
  romanisation: {"적":"jeok","으러":"eureo","제주도에 가 본 적이 있어요?":"jejudoe ga bon jeogi isseoyo","제주도에 간 적이 있어요?":"jejudoe gan jeogi isseoyo","제주도에 가 봤어요?":"jejudoe ga bwasseoyo"},
  exercices: [
    { type: "trous", question: "가 본 ___이 있어요?", indice: "(expérience)", reponses: ["적"] },
    { type: "paires", paires: [["〜(으)ㄴ 적이 있다", "avoir déjà fait"], ["〜(으)려고", "avec l'intention de"], ["〜아 / 어 보다", "essayer de"], ["〜기로 했어요", "avoir décidé de"], ["계획", "projet"]] },
    { type: "trous", question: "밥 먹___ 가자!", indice: "pour (aller)", reponses: ["으러"] },
    { type: "ordre", question: "Êtes-vous déjà allé à Jeju ?", mots: ["제주도에", "가", "본", "적이", "있어요?"], reponses: ["제주도에 가 본 적이 있어요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 입어 보세요 »", options: ["essayez-le (vêtement)", "regardez-le", "enlevez-le"], reponse: "essayez-le (vêtement)" },
    { type: "dictee", audio: "살을 빼려고 운동해요.", traduction: "Je fais du sport pour maigrir.", reponses: ["살을 빼려고 운동해요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 끊기로 했어요 »", options: ["j'ai décidé d'arrêter", "j'ai essayé d'arrêter", "j'arrête toujours"], reponse: "j'ai décidé d'arrêter" },
    { type: "ecoute", audio: "이 옷 한번 입어 보세요.", traduction: "Essayez donc ce vêtement.", options: ["이 옷 한번 입어 보세요.", "술을 끊기로 했어요.", "여름 휴가 계획이 있어요?"], reponse: "이 옷 한번 입어 보세요." },
    { type: "traduction", sens: "fr-en", question: "Êtes-vous déjà allé à Jeju ?", reponses: ["제주도에 가 본 적이 있어요? / 제주도에 간 적이 있어요? / 제주도에 가 봤어요?"] },
    { type: "ordre", question: "Je vais à la bibliothèque emprunter un livre.", mots: ["책을", "빌리러", "도서관에", "가요."], reponses: ["책을 빌리러 도서관에 가요."] },
    { type: "dictee", audio: "여름 휴가 계획이 있어요?", traduction: "As-tu des projets pour les vacances d'été ?", reponses: ["여름 휴가 계획이 있어요?"] },
  ],
});
