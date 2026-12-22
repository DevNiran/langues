Cours.lecon("coreen", {
  id: "c1-u03-l01",
  titre: "Proverbes et expressions à 4 caractères",
  objectifs: ["Comprendre des proverbes", "Employer des sajaseongeo", "Expliquer une expression du corps"],
  vocabulaire: [
    { id: "ko.sokdam", en: "속담", rom: "sokdam", fr: "proverbe", exemple: { en: "이 속담은 무슨 뜻이에요?", rom: "i sokdameun museun tteusieyo?", fr: "Que veut dire ce proverbe ?" } },
    { id: "ko.sijagi-banida", en: "시작이 반이다", rom: "sijagi banida", fr: "commencer, c'est la moitié du travail", exemple: { en: "시작이 반이다. 힘내!", rom: "sijagi banida. himnae!", fr: "Commencer, c'est déjà la moitié. Courage !" } },
    { id: "ko.sigeun-juk-meokgi", en: "식은 죽 먹기", rom: "sigeun juk meokgi", fr: "un jeu d'enfant", note: "« manger de la bouillie refroidie ».", exemple: { en: "그 시험은 식은 죽 먹기였어.", rom: "geu siheomeun sigeun juk meokgiyeosseo.", fr: "Cet examen était un jeu d'enfant." } },
    { id: "ko.ilseogijo", en: "일석이조", rom: "ilseogijo", fr: "faire d'une pierre deux coups", exemple: { en: "운동도 되고 일석이조예요.", rom: "undongdo doego ilseogijoyeyo.", fr: "Ça fait aussi du sport, c'est d'une pierre deux coups." } },
    { id: "ko.bari-neolda", en: "발이 넓다", rom: "bari neolda", fr: "connaître beaucoup de monde", note: "« avoir le pied large ».", exemple: { en: "그 사람은 발이 넓어요.", rom: "geu sarameun bari neolbeoyo.", fr: "Cette personne connaît du monde." } },
    { id: "ko.jaksimsamil", en: "작심삼일", rom: "jaksimsamil", fr: "bonnes résolutions qui durent trois jours", exemple: { en: "다이어트는 늘 작심삼일이야.", rom: "daieoteuneun neul jaksimsamiriya.", fr: "Mes régimes ne durent jamais que trois jours." } },
  ],
  grammaire: `## Proverbes
| Coréen | Mot à mot | Équivalent |
|---|---|---|
| *가는 말이 고와야 오는 말이 곱다* | si les mots qui partent sont doux, ceux qui viennent le sont | on récolte ce qu'on sème |
| *원숭이도 나무에서 떨어진다* | même le singe tombe de l'arbre | l'erreur est humaine |
| *호랑이도 제 말 하면 온다* | parle du tigre, il arrive | quand on parle du loup |
| *티끌 모아 태산* | poussière à poussière, une montagne | petit à petit, l'oiseau fait son nid |

## Quatre caractères
| | |
|---|---|
| *일석이조* 一石二鳥 | d'une pierre deux coups |
| *작심삼일* 作心三日 | résolution de trois jours |
| *동문서답* 東問西答 | répondre à côté |
| *고진감래* 苦盡甘來 | après l'effort, le réconfort |

## Le corps
*손이 크다* (soni keuda) être généreux en cuisine, *입이 무겁다* (ibi mugeopda) savoir se taire, *눈이 높다* (nuni nopda) être exigeant`,
  romanisation: {"반":"ban","이 속담은 무슨 뜻이에요?":"i sokdameun museun tteusieyo","이 속담이 무슨 뜻이에요?":"i sokdami museun tteusieyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 식은 죽 먹기 »", options: ["un jeu d'enfant", "un repas froid", "une corvée"], reponse: "un jeu d'enfant" },
    { type: "paires", paires: [["속담", "proverbe"], ["시작이 반이다", "commencer, c'est la moitié du travail"], ["식은 죽 먹기", "un jeu d'enfant"], ["일석이조", "faire d'une pierre deux coups"], ["발이 넓다", "connaître beaucoup de monde"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 동문서답 »", options: ["répondre à côté", "faire deux choses à la fois", "voyager partout"], reponse: "répondre à côté" },
    { type: "ordre", question: "Que veut dire ce proverbe ?", mots: ["이", "속담은", "무슨", "뜻이에요?"], reponses: ["이 속담은 무슨 뜻이에요?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 입이 무겁다 »", options: ["savoir garder un secret", "trop manger", "parler lentement"], reponse: "savoir garder un secret" },
    { type: "dictee", audio: "시작이 반이다. 힘내!", traduction: "Commencer, c'est déjà la moitié. Courage !", reponses: ["시작이 반이다. 힘내!"] },
    { type: "trous", question: "시작이 ___이다.", indice: "la moitié", reponses: ["반"] },
    { type: "ecoute", audio: "그 시험은 식은 죽 먹기였어.", traduction: "Cet examen était un jeu d'enfant.", options: ["그 시험은 식은 죽 먹기였어.", "운동도 되고 일석이조예요.", "그 사람은 발이 넓어요."], reponse: "그 시험은 식은 죽 먹기였어." },
    { type: "traduction", sens: "fr-en", question: "Que veut dire ce proverbe ?", reponses: ["이 속담은 무슨 뜻이에요? / 이 속담이 무슨 뜻이에요?"] },
    { type: "ordre", question: "Mes régimes ne durent jamais que trois jours.", mots: ["다이어트는", "늘", "작심삼일이야."], reponses: ["다이어트는 늘 작심삼일이야."] },
    { type: "dictee", audio: "그 사람은 발이 넓어요.", traduction: "Cette personne connaît du monde.", reponses: ["그 사람은 발이 넓어요."] },
  ],
});
