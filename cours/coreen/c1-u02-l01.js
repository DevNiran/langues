Cours.lecon("coreen", {
  id: "c1-u02-l01",
  titre: "L'argot des jeunes",
  objectifs: ["Comprendre l'argot courant", "Décoder les mots raccourcis", "Savoir avec qui l'employer"],
  vocabulaire: [
    { id: "ko.daebak", en: "대박", rom: "daebak", fr: "génial / carton plein", exemple: { en: "와, 완전 대박이다!", rom: "wa, wanjeon daebagida!", fr: "Waouh, c'est carrément génial !" } },
    { id: "ko.heol", en: "헐", rom: "heol", fr: "oh là là / quoi ?!", exemple: { en: "헐, 진짜야?", rom: "heol, jinjjaya?", fr: "Oh là là, c'est vrai ?" } },
    { id: "ko.kkuljaem", en: "꿀잼", rom: "kkuljaem", fr: "hyper marrant", note: "« miel + amusant » ; contraire : 노잼 (nojaem).", exemple: { en: "어제 드라마 꿀잼이었어.", rom: "eoje deurama kkuljaemieosseo.", fr: "L'épisode d'hier était génial." } },
    { id: "ko.chimaek", en: "치맥", rom: "chimaek", fr: "poulet frit et bière", note: "치킨 + 맥주.", exemple: { en: "오늘 저녁에 치맥 어때?", rom: "oneul jeonyeoge chimaek eottae?", fr: "Un poulet-bière ce soir ?" } },
    { id: "ko.selka", en: "셀카", rom: "selka", fr: "selfie", exemple: { en: "우리 셀카 찍자!", rom: "uri selka jjikja!", fr: "On fait un selfie !" } },
    { id: "ko.nunchi-eopda", en: "눈치 없다", rom: "nunchi eopda", fr: "manquer de tact", exemple: { en: "걔는 진짜 눈치 없어.", rom: "gyaeneun jinjja nunchi eopseo.", fr: "Il manque vraiment de tact." } },
  ],
  grammaire: `## On colle les premières syllabes
| Complet | Court |
|---|---|
| *치킨 + 맥주* | *치맥* |
| *셀프 카메라* | *셀카* |
| *아이스 아메리카노* | *아아* (a-a) |
| *남자 친구* | *남친* (namchin) petit ami |
| *여자 친구* | *여친* (yeochin) petite amie |

## Renforcer
*완전* (wanjeon) carrément, *진짜* (jinjja) vraiment, *개-* (gae-, « chien » : vulgaire)

## 꿀 et 노
- ***꿀**-* « miel » : *꿀잼* très drôle, *꿀팁* (kkultip) astuce en or
- ***노**-* de l'anglais « no » : *노잼* pas drôle, *노답* (nodap) sans solution

## Avec qui ?
Entre amis du même âge. L'argot se démode vite : **écoutez** avant d'employer. Les abréviations des messages ont leur propre leçon, plus loin.`,
  romanisation: {"셀카":"selka","헐, 진짜야?":"heol, jinjjaya?","헐, 진짜?":"heol, jinjja?"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 노잼 »", options: ["pas drôle", "hyper drôle", "pas de confiture"], reponse: "pas drôle" },
    { type: "paires", paires: [["대박", "génial / carton plein"], ["헐", "oh là là / quoi ?!"], ["꿀잼", "hyper marrant"], ["치맥", "poulet frit et bière"], ["셀카", "selfie"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 남친 »", options: ["petit ami", "petit frère", "ami du Sud"], reponse: "petit ami" },
    { type: "ordre", question: "Waouh, c'est carrément génial !", mots: ["와,", "완전", "대박이다!"], reponses: ["와, 완전 대박이다!"] },
    { type: "trous", question: "우리 ___ 찍자!", indice: "selfie", reponses: ["셀카"] },
    { type: "dictee", audio: "어제 드라마 꿀잼이었어.", traduction: "L'épisode d'hier était génial.", reponses: ["어제 드라마 꿀잼이었어."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 치맥 » réunit", options: ["poulet et bière", "fromage et bière", "riz et kimchi"], reponse: "poulet et bière" },
    { type: "ecoute", audio: "오늘 저녁에 치맥 어때?", traduction: "Un poulet-bière ce soir ?", options: ["오늘 저녁에 치맥 어때?", "우리 셀카 찍자!", "걔는 진짜 눈치 없어."], reponse: "오늘 저녁에 치맥 어때?" },
    { type: "traduction", sens: "fr-en", question: "Oh là là, c'est vrai ?", reponses: ["헐, 진짜야? / 헐, 진짜?"] },
    { type: "ordre", question: "Il manque vraiment de tact.", mots: ["걔는", "진짜", "눈치", "없어."], reponses: ["걔는 진짜 눈치 없어."] },
    { type: "dictee", audio: "우리 셀카 찍자!", traduction: "On fait un selfie !", reponses: ["우리 셀카 찍자!"] },
  ],
});
