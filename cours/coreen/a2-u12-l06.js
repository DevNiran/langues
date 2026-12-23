Cours.lecon("coreen", {
  id: "a2-u12-l06",
  titre: "여보세요 : au téléphone et par message",
  objectifs: ["Commencer un appel", "Demander quelqu'un", "Écrire un message court"],
  vocabulaire: [
    { id: "ko.yeoboseyo", en: "여보세요", rom: "yeoboseyo", fr: "allô", exemple: { en: "여보세요, 김민수 씨 계세요?", rom: "yeoboseyo, gimminsu ssi gyeseyo?", fr: "Allô, monsieur Kim Minsu est-il là ?" } },
    { id: "ko.jeonhwahada", en: "전화하다", rom: "jeonhwahada", fr: "téléphoner", exemple: { en: "나중에 다시 전화할게요.", rom: "najunge dasi jeonhwahalgeyo.", fr: "Je rappellerai plus tard." } },
    { id: "ko.batda", en: "받다", rom: "batda", fr: "recevoir / décrocher", exemple: { en: "왜 전화를 안 받아요?", rom: "wae jeonhwareul an badayo?", fr: "Pourquoi tu ne décroches pas ?" } },
    { id: "ko.jeonhwabeonho", en: "전화번호", rom: "jeonhwabeonho", fr: "numéro de téléphone", exemple: { en: "전화번호가 뭐예요?", rom: "jeonhwabeonhoga mwoyeyo?", fr: "Quel est votre numéro de téléphone ?" } },
    { id: "ko.munja", en: "문자", rom: "munja", fr: "message (texto)", exemple: { en: "문자를 보내 주세요.", rom: "munjareul bonae juseyo.", fr: "Envoyez-moi un message." } },
    { id: "ko.bakkuda", en: "바꾸다", rom: "bakkuda", fr: "changer / passer (quelqu'un)", exemple: { en: "잠깐만요, 바꿔 드릴게요.", rom: "jamkkanmanyo, bakkwo deurilgeyo.", fr: "Un instant, je vous le passe." } },
  ],
  grammaire: `## Un appel, étape par étape
| Étape | Phrase |
|---|---|
| répondre | *여보세요?* |
| qui appelle ? | *누구세요?* nuguseyo |
| se présenter | *저 마리**인데요**.* jeo mariindeyo |
| demander quelqu'un | *민수 씨 **좀 바꿔 주세요**.* |
| finir | *네, 들어가세요.* deureogaseyo |

*여보세요* ne se dit qu'au téléphone.

## -(으)ㄴ데요 : laisser parler l'autre
*저 마리**인데요**…* : « ici Marie… » La phrase reste ouverte, c'est poli.

## Problèmes
- *통화 중이에요.* (tonghwa jungieyo) — C'est occupé.
- *잘 안 들려요.* (jal an deullyeoyo) — J'entends mal.
- *잘못 거셨어요.* (jalmot geosyeosseoyo) — Vous avez fait un faux numéro.

## Par message : KakaoTalk
*카톡 해!* (katok hae) — Écris-moi sur KakaoTalk ! Le numéro se dit chiffre par chiffre, en sino-coréen ; 0 = *공* (gong).`,
  romanisation: {"여보세요?":"yeoboseyo?","안녕히 가세요.":"annyeonghi gaseyo.","실례했습니다.":"sillyehaetseumnida.","받아요":"badayo","공":"gong","하나":"hana","열":"yeol","나중에 다시 전화할게요.":"najunge dasi jeonhwahalgeyo.","나중에 전화할게요.":"najunge jeonhwahalgeyo.","다시 전화할게요.":"dasi jeonhwahalgeyo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On décroche en disant", options: ["여보세요?", "안녕히 가세요.", "실례했습니다."], reponse: "여보세요?" },
    { type: "paires", paires: [["여보세요", "allô"], ["전화하다", "téléphoner"], ["받다", "recevoir / décrocher"], ["전화번호", "numéro de téléphone"], ["문자", "message (texto)"]] },
    { type: "trous", question: "왜 전화를 안 ___?", indice: "décrochez", reponses: ["받아요"] },
    { type: "ordre", question: "Allô, monsieur Kim Minsu est-il là ?", mots: ["여보세요,", "김민수", "씨", "계세요?"], reponses: ["여보세요, 김민수 씨 계세요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 통화 중이에요 »", options: ["C'est occupé.", "C'est un faux numéro.", "J'arrive."], reponse: "C'est occupé." },
    { type: "dictee", audio: "나중에 다시 전화할게요.", traduction: "Je rappellerai plus tard.", reponses: ["나중에 다시 전화할게요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans un numéro, 0 se dit", options: ["공", "하나", "열"], reponse: "공" },
    { type: "ecoute", audio: "왜 전화를 안 받아요?", traduction: "Pourquoi tu ne décroches pas ?", options: ["왜 전화를 안 받아요?", "문자를 보내 주세요.", "잠깐만요, 바꿔 드릴게요."], reponse: "왜 전화를 안 받아요?" },
    { type: "traduction", sens: "fr-en", question: "Je rappellerai plus tard.", reponses: ["나중에 다시 전화할게요. / 나중에 전화할게요. / 다시 전화할게요."] },
    { type: "ordre", question: "Un instant, je vous le passe.", mots: ["잠깐만요,", "바꿔", "드릴게요."], reponses: ["잠깐만요, 바꿔 드릴게요."] },
    { type: "dictee", audio: "문자를 보내 주세요.", traduction: "Envoyez-moi un message.", reponses: ["문자를 보내 주세요."] },
  ],
});
