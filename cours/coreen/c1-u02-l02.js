Cours.lecon("coreen", {
  id: "c1-u02-l02",
  titre: "Les registres : le mot juste",
  objectifs: ["Choisir un mot selon la personne", "Annoncer une nouvelle grave avec respect", "Passer de l'oral à l'écrit formel"],
  vocabulaire: [
    { id: "ko.doragasida", en: "돌아가시다", rom: "doragasida", fr: "décéder (respectueux)", note: "Mot à mot : « s'en retourner ».", exemple: { en: "할아버지께서 작년에 돌아가셨어요.", rom: "harabeojikkeseo jangnyeone doragasyeosseoyo.", fr: "Mon grand-père est décédé l'an dernier." } },
    { id: "ko.yeojjupda", en: "여쭙다", rom: "yeojjupda", fr: "demander (à un aîné)", exemple: { en: "한 가지 여쭤봐도 될까요?", rom: "han gaji yeojjwobwado doelkkayo?", fr: "Puis-je vous demander quelque chose ?" } },
    { id: "ko.siksahada", en: "식사하다", rom: "siksahada", fr: "prendre un repas (soigné)", exemple: { en: "식사하셨어요?", rom: "siksahasyeosseoyo?", fr: "Avez-vous mangé ?" } },
    { id: "ko.chia", en: "치아", rom: "chia", fr: "dent (soigné)", note: "Courant : 이.", exemple: { en: "치아가 정말 고르시네요.", rom: "chiaga jeongmal goreusineyo.", fr: "Vous avez les dents vraiment bien alignées." } },
    { id: "ko.samanghada", en: "사망하다", rom: "samanghada", fr: "décéder (presse, administration)", exemple: { en: "사고로 두 명이 사망했다.", rom: "sagoro du myeongi samanghaetda.", fr: "Deux personnes sont mortes dans l'accident." } },
    { id: "ko.gwanhayeo", en: "관하여", rom: "gwanhayeo", fr: "au sujet de (écrit)", exemple: { en: "환경 문제에 관하여 논의했다.", rom: "hwangyeong munjee gwanhayeo nonuihaetda.", fr: "On a débattu de la question de l'environnement." } },
  ],
  grammaire: `## Un sens, trois niveaux
| | Courant | Respectueux | Écrit formel |
|---|---|---|---|
| mourir | *죽다* | *돌아가시다* | *사망하다, 별세하다* |
| manger | *먹다* | *드시다* | *식사하다, 섭취하다* |
| maison | *집* | *댁* | *주택, 자택* |
| dire | *말하다* | *말씀하시다* | *발언하다* |
| maintenant | *지금* | *지금* | *현재* |

Dire *죽었어요* d'un aîné est **choquant** : *돌아가셨어요*.

## Coréen ou sino-coréen ?
Pour un même sens, le mot d'origine chinoise est souvent plus soigné : *나이 → **연세***, *이름 → **성함***, *이 → **치아***, *고맙습니다 → **감사**합니다*.

## Une phrase, trois publics
| À qui | « J'ai une question. » |
|---|---|
| un ami | *나 물어볼 거 있어.* |
| un collègue | *물어볼 게 있어요.* |
| un professeur | *여쭤볼 것이 있습니다.* |`,
  romanisation: {"돌아가셨습니다":"doragasyeotseumnida","죽었어요":"jugeosseoyo","대박":"daebak","댁":"daek","방":"bang","주택":"jutaek","두 명이 사망했다":"du myeongi samanghaetda","두 명이 돌아가셨어요":"du myeongi doragasyeosseoyo","두 명이 가셨다":"du myeongi gasyeotda","여쭤":"yeojjwo","식사하셨어요?":"siksahasyeosseoyo?","진지 드셨어요?":"jinji deusyeosseoyo?","식사는 하셨어요?":"siksaneun hasyeosseoyo?"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour annoncer le décès d'un aîné :", options: ["돌아가셨습니다", "죽었어요", "대박"], reponse: "돌아가셨습니다" },
    { type: "paires", paires: [["돌아가시다", "décéder (respectueux)"], ["여쭙다", "demander (à un aîné)"], ["식사하다", "prendre un repas (soigné)"], ["치아", "dent (soigné)"], ["사망하다", "décéder (presse, administration)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "respectueux de « 집 »", options: ["댁", "방", "주택"], reponse: "댁" },
    { type: "ordre", question: "Mon grand-père est décédé l'an dernier.", mots: ["할아버지께서", "작년에", "돌아가셨어요."], reponses: ["할아버지께서 작년에 돌아가셨어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Dans la presse, « deux morts » :", options: ["두 명이 사망했다", "두 명이 돌아가셨어요", "두 명이 가셨다"], reponse: "두 명이 사망했다" },
    { type: "dictee", audio: "한 가지 여쭤봐도 될까요?", traduction: "Puis-je vous demander quelque chose ?", reponses: ["한 가지 여쭤봐도 될까요?"] },
    { type: "trous", question: "한 가지 ___봐도 될까요?", indice: "demander (respect)", reponses: ["여쭤"] },
    { type: "ecoute", audio: "치아가 정말 고르시네요.", traduction: "Vous avez les dents vraiment bien alignées.", options: ["치아가 정말 고르시네요.", "사고로 두 명이 사망했다.", "환경 문제에 관하여 논의했다."], reponse: "치아가 정말 고르시네요." },
    { type: "traduction", sens: "fr-en", question: "Avez-vous mangé ? (à un aîné)", reponses: ["식사하셨어요? / 진지 드셨어요? / 식사는 하셨어요?"] },
    { type: "ordre", question: "On a débattu de la question de l'environnement.", mots: ["환경", "문제에", "관하여", "논의했다."], reponses: ["환경 문제에 관하여 논의했다."] },
    { type: "dictee", audio: "사고로 두 명이 사망했다.", traduction: "Deux personnes sont mortes dans l'accident.", reponses: ["사고로 두 명이 사망했다."] },
  ],
});
