Cours.lecon("coreen", {
  id: "b2-u04-l01",
  titre: "L'oral rapide",
  objectifs: ["Décoder les contractions", "Comprendre les liaisons", "Employer les mots de remplissage"],
  vocabulaire: [
    { id: "ko.geunde", en: "근데", rom: "geunde", fr: "mais / au fait", note: "= 그런데.", exemple: { en: "근데 너 어디야?", rom: "geunde neo eodiya?", fr: "Au fait, t'es où ?" } },
    { id: "ko.gyae", en: "걔", rom: "gyae", fr: "lui / elle (familier)", note: "= 그 아이.", exemple: { en: "걔 진짜 웃겨.", rom: "gyae jinjja utgyeo.", fr: "Lui, il est trop drôle." } },
    { id: "ko.mwol", en: "뭘", rom: "mwol", fr: "quoi (objet)", note: "= 무엇을.", exemple: { en: "뭘 그렇게 봐?", rom: "mwol geureoke bwa?", fr: "Qu'est-ce que tu regardes comme ça ?" } },
    { id: "ko.geunyang", en: "그냥", rom: "geunyang", fr: "comme ça / sans raison", exemple: { en: "그냥 한번 전화했어.", rom: "geunyang hanbeon jeonhwahaesseo.", fr: "J'appelais juste comme ça." } },
    { id: "ko.mak", en: "막", rom: "mak", fr: "genre / à peine", exemple: { en: "지금 막 도착했어.", rom: "jigeum mak dochakaesseo.", fr: "Je viens tout juste d'arriver." } },
    { id: "ko.doege", en: "되게", rom: "doege", fr: "super / très", exemple: { en: "이거 되게 맛있다.", rom: "igeo doege masitda.", fr: "C'est super bon." } },
  ],
  grammaire: `## Écrit → entendu
| Complet | Oral |
|---|---|
| *이것은, 이것이* | *이건, 이게* |
| *저는, 저를* | *전, 절* |
| *무엇을* | *뭘* |
| *그런데* | *근데* |
| *그 아이* | *걔* |
| *하지는 않아요* | *하**진** 않아요* |
| *-(으)려고* | « -ㄹ려고 » |
| *-고* | « -구 » (Séoul) |

Attention : *-지 않아* se contracte en *-**잖**아*, mais ce mot a pris le sens « tu sais bien que ».

## Les sons qui se fondent
| Écrit | Dit |
|---|---|
| *못 해요* | « motaeyo » |
| *한국말* | « hangungmal » |
| *좋아요* | « joayo » |
| *같이* | « gachi » |
| *십만* | « simman » |

## Gagner du temps
*음…* (eum), *저기…* (jeogi), *뭐랄까…* (mworalkka : comment dire), *있잖아…* (itjana : tu sais…)

## Accuser réception
*아 진짜?, 헐* (heol), *대박* (daebak), *맞아 맞아* (maja maja)`,
  romanisation: {"그런데":"geureonde","그래서":"geuraeseo","그리고":"geurigo","무엇을":"mueoseul","물을":"mureul","말을":"mareul","그냥":"geunyang","이거 되게 맛있다.":"igeo doege masitda","되게 맛있어.":"doege masisseo","진짜 맛있다.":"jinjja masitda","되게 맛있다.":"doege masitda"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 근데 » =", options: ["그런데", "그래서", "그리고"], reponse: "그런데" },
    { type: "paires", paires: [["근데", "mais / au fait"], ["걔", "lui / elle (familier)"], ["뭘", "quoi (objet)"], ["그냥", "comme ça / sans raison"], ["막", "genre / à peine"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 뭘 » =", options: ["무엇을", "물을", "말을"], reponse: "무엇을" },
    { type: "ordre", question: "Au fait, t'es où ?", mots: ["근데", "너", "어디야?"], reponses: ["근데 너 어디야?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 한국말 » se prononce", options: ["hangungmal", "hangukmal", "hanguma"], reponse: "hangungmal" },
    { type: "dictee", audio: "걔 진짜 웃겨.", traduction: "Lui, il est trop drôle.", reponses: ["걔 진짜 웃겨."] },
    { type: "trous", question: "___ 한번 전화했어.", indice: "comme ça", reponses: ["그냥"] },
    { type: "ecoute", audio: "뭘 그렇게 봐?", traduction: "Qu'est-ce que tu regardes comme ça ?", options: ["뭘 그렇게 봐?", "그냥 한번 전화했어.", "지금 막 도착했어."], reponse: "뭘 그렇게 봐?" },
    { type: "traduction", sens: "fr-en", question: "C'est super bon. (familier)", reponses: ["이거 되게 맛있다. / 되게 맛있어. / 진짜 맛있다. / 되게 맛있다."] },
    { type: "ordre", question: "C'est super bon.", mots: ["이거", "되게", "맛있다."], reponses: ["이거 되게 맛있다."] },
    { type: "dictee", audio: "지금 막 도착했어.", traduction: "Je viens tout juste d'arriver.", reponses: ["지금 막 도착했어."] },
  ],
});
