Cours.lecon("coreen", {
  id: "c1-u02-l01",
  titre: "Registres et argot",
  objectifs: ["Comprendre l'argot du net", "Reconnaître les abréviations", "Savoir ce qui choque"],
  vocabulaire: [
    { id: "ko.daebak", en: "대박", rom: "daebak", fr: "génial / carton plein", exemple: { en: "와, 완전 대박이다!", rom: "wa, wanjeon daebagida!", fr: "Waouh, c'est carrément génial !" } },
    { id: "ko.heol", en: "헐", rom: "heol", fr: "oh là là / quoi ?!", exemple: { en: "헐, 진짜야?", rom: "heol, jinjjaya?", fr: "Oh là là, c'est vrai ?" } },
    { id: "ko.kkuljaem", en: "꿀잼", rom: "kkuljaem", fr: "hyper marrant", note: "« miel + amusant » ; contraire : 노잼 (nojaem).", exemple: { en: "어제 드라마 꿀잼이었어.", rom: "eoje deurama kkuljaemieosseo.", fr: "L'épisode d'hier était génial." } },
    { id: "ko.chimaek", en: "치맥", rom: "chimaek", fr: "poulet frit et bière", note: "치킨 + 맥주.", exemple: { en: "오늘 치맥 어때?", rom: "oneul chimaek eottae?", fr: "Un poulet-bière ce soir ?" } },
    { id: "ko.selka", en: "셀카", rom: "selka", fr: "selfie", exemple: { en: "우리 셀카 찍자!", rom: "uri selka jjikja!", fr: "On fait un selfie !" } },
    { id: "ko.nunchi-eopda", en: "눈치 없다", rom: "nunchi eopda", fr: "manquer de tact", exemple: { en: "걔는 진짜 눈치 없어.", rom: "gyaeneun jinjja nunchi eopseo.", fr: "Il manque vraiment de tact." } },
  ],
  grammaire: `## Le coréen des messages
| Écrit | Sens |
|---|---|
| *ㅋㅋㅋ* | mdr |
| *ㅎㅎ* | hihi |
| *ㅠㅠ* | je pleure |
| *ㅇㅇ* | *응* oui |
| *ㄴㄴ* | non non |
| *ㄱㅅ* | *감사* merci |
| *ㅊㅋ* | *축하* bravo |

## On colle les premières syllabes
*치킨 + 맥주 → **치맥*** ; *셀프 카메라 → **셀카*** ; *아이스 아메리카노 → **아아*** (a-a)

## Renforcer
*완전* (wanjeon), *진짜* (jinjja), *개-* (gae-, « chien » : vulgaire)

## Trois familles à distinguer
| Style | « Il est mort » |
|---|---|
| respectueux | *돌아가셨습니다* (doragasyeotseumnida) |
| neutre | *죽었다* (jugeotda) |
| écrit formel | *별세하였다, 사망하였다* |

Dire *죽었어요* d'un aîné est **choquant**.

L'argot se démode vite : écoutez avant d'employer.`,
  romanisation: {"돌아가셨습니다":"doragasyeotseumnida","죽었어요":"jugeosseoyo","대박":"daebak","셀카":"selka","헐, 진짜야?":"heol, jinjjaya","헐, 진짜?":"heol, jinjja"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ㅋㅋㅋ »", options: ["mdr", "merci", "triste"], reponse: "mdr" },
    { type: "paires", paires: [["대박", "génial / carton plein"], ["헐", "oh là là / quoi ?!"], ["꿀잼", "hyper marrant"], ["치맥", "poulet frit et bière"], ["셀카", "selfie"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ㄱㅅ »", options: ["merci", "pardon", "bravo"], reponse: "merci" },
    { type: "ordre", question: "Waouh, c'est carrément génial !", mots: ["와,", "완전", "대박이다!"], reponses: ["와, 완전 대박이다!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour annoncer le décès d'un aîné :", options: ["돌아가셨습니다", "죽었어요", "대박"], reponse: "돌아가셨습니다" },
    { type: "dictee", audio: "어제 드라마 꿀잼이었어.", traduction: "L'épisode d'hier était génial.", reponses: ["어제 드라마 꿀잼이었어."] },
    { type: "trous", question: "우리 ___ 찍자!", indice: "selfie", reponses: ["셀카"] },
    { type: "ecoute", audio: "오늘 치맥 어때?", traduction: "Un poulet-bière ce soir ?", options: ["오늘 치맥 어때?", "우리 셀카 찍자!", "걔는 진짜 눈치 없어."], reponse: "오늘 치맥 어때?" },
    { type: "traduction", sens: "fr-en", question: "Oh là là, c'est vrai ?", reponses: ["헐, 진짜야? / 헐, 진짜? / 헐 진짜야"] },
    { type: "ordre", question: "Il manque vraiment de tact.", mots: ["걔는", "진짜", "눈치", "없어."], reponses: ["걔는 진짜 눈치 없어."] },
    { type: "dictee", audio: "우리 셀카 찍자!", traduction: "On fait un selfie !", reponses: ["우리 셀카 찍자!"] },
  ],
});
