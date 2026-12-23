Cours.lecon("coreen", {
  id: "a2-u12-l03",
  titre: "(으)ㄹ까요 ?, (으)ㅂ시다 : proposer",
  objectifs: ["Proposer une activité", "Accepter ou refuser", "Fixer un rendez-vous"],
  vocabulaire: [
    { id: "ko.galkkayo", en: "갈까요", rom: "galkkayo", fr: "on y va ?", exemple: { en: "같이 영화 보러 갈까요?", rom: "gachi yeonghwa boreo galkkayo?", fr: "On va voir un film ensemble ?" } },
    { id: "ko.gapsida", en: "갑시다", rom: "gapsida", fr: "allons-y", exemple: { en: "빨리 갑시다.", rom: "ppalli gapsida.", fr: "Allons-y vite." } },
    { id: "ko.gaja", en: "가자", rom: "gaja", fr: "on y va (familier)", exemple: { en: "우리 집에 가자!", rom: "uri jibe gaja!", fr: "Allons chez moi !" } },
    { id: "ko.gachi", en: "같이", rom: "gachi", fr: "ensemble", exemple: { en: "우리 같이 점심 먹어요.", rom: "uri gachi jeomsim meogeoyo.", fr: "Déjeunons ensemble." } },
    { id: "ko.yaksok", en: "약속", rom: "yaksok", fr: "rendez-vous / promesse", exemple: { en: "오늘은 약속이 있어요.", rom: "oneureun yaksogi isseoyo.", fr: "J'ai un rendez-vous aujourd'hui." } },
    { id: "ko.daeume", en: "다음에", rom: "daeume", fr: "la prochaine fois", exemple: { en: "미안해요, 다음에 가요.", rom: "mianhaeyo, daeume gayo.", fr: "Désolé, on ira la prochaine fois." } },
  ],
  grammaire: `## Quatre façons de proposer
| Forme | Ton |
|---|---|
| *-(으)ㄹ까요?* | on… ? (doux, poli) |
| *-아요 / 어요* + *같이* | faisons (naturel) |
| *-자* | entre amis |
| *-(으)ㅂ시다* | officiel, à un groupe |

*-(으)ㅂ시다* ne s'emploie pas avec un supérieur.

## Former
| Verbe | *-(으)ㄹ까요* | *-자* |
|---|---|---|
| *가다* | *갈까요* | *가자* |
| *먹다* | *먹을까요* | *먹자* |
| *만나다* | *만날까요* | *만나자* |

## Répondre
- oui : *좋아요!* (joayo), *그래요.* (geuraeyo)
- non, poliment : *오늘은 **좀**…* (oneureun jom…) — la phrase non finie suffit à refuser.

## Une autre idée : je me demande
*내일 비가 **올까요**?* (naeil biga olkkayo) — Va-t-il pleuvoir demain, à votre avis ?`,
  romanisation: {"갈까요":"galkkayo","먹자!":"meokja!","먹읍시다.":"meogeupsida.","먹습니다.":"meokseumnida.","같이":"gachi","빨리 갑시다.":"ppalli gapsida.","빨리 가요.":"ppalli gayo.","빨리 가자.":"ppalli gaja."},
  exercices: [
    { type: "trous", question: "같이 영화 보러 ___?", indice: "on va", reponses: ["갈까요"] },
    { type: "paires", paires: [["갈까요", "on y va ?"], ["갑시다", "allons-y"], ["가자", "on y va (familier)"], ["같이", "ensemble"], ["약속", "rendez-vous / promesse"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Proposer à un ami proche :", options: ["먹자!", "먹읍시다.", "먹습니다."], reponse: "먹자!" },
    { type: "ordre", question: "On va voir un film ensemble ?", mots: ["같이", "영화", "보러", "갈까요?"], reponses: ["같이 영화 보러 갈까요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 오늘은 좀… »", options: ["un refus poli", "un oui enthousiaste", "une question"], reponse: "un refus poli" },
    { type: "dictee", audio: "우리 집에 가자!", traduction: "Allons chez moi !", reponses: ["우리 집에 가자!"] },
    { type: "trous", question: "우리 ___ 점심 먹어요.", indice: "ensemble", reponses: ["같이"] },
    { type: "ecoute", audio: "우리 같이 점심 먹어요.", traduction: "Déjeunons ensemble.", options: ["우리 같이 점심 먹어요.", "오늘은 약속이 있어요.", "미안해요, 다음에 가요."], reponse: "우리 같이 점심 먹어요." },
    { type: "traduction", sens: "fr-en", question: "Allons-y vite.", reponses: ["빨리 갑시다. / 빨리 가요. / 빨리 가자."] },
    { type: "ordre", question: "Désolé, on ira la prochaine fois.", mots: ["미안해요,", "다음에", "가요."], reponses: ["미안해요, 다음에 가요."] },
    { type: "dictee", audio: "오늘은 약속이 있어요.", traduction: "J'ai un rendez-vous aujourd'hui.", reponses: ["오늘은 약속이 있어요."] },
  ],
});
