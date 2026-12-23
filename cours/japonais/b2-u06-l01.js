Cours.lecon("japonais", {
  id: "b2-u06-l01",
  titre: "について, によって, にとって",
  objectifs: ["Employer les particules composées", "Dire « selon », « pour », « en tant que »", "Lire une phrase d'article"],
  vocabulaire: [
    { id: "ja.ni-tsuite", en: "について", rom: "ni tsuite", fr: "au sujet de", exemple: { en: "日本の歴史について調べた。", rom: "nihon no rekishi ni tsuite shirabeta.", fr: "J'ai fait des recherches sur l'histoire du Japon." } },
    { id: "ja.ni-yotte", en: "によって", rom: "ni yotte", fr: "selon, par", exemple: { en: "習慣は国によって違う。", rom: "shūkan wa kuni ni yotte chigau.", fr: "Les coutumes diffèrent selon les pays." } },
    { id: "ja.ni-totte", en: "にとって", rom: "ni totte", fr: "pour (quelqu'un)", exemple: { en: "私にとって大切な本です。", rom: "watashi ni totte taisetsu na hon desu.", fr: "C'est un livre important pour moi." } },
    { id: "ja.to-shite", en: "として", rom: "to shite", fr: "en tant que", exemple: { en: "医者として働いています。", rom: "isha to shite hataraite imasu.", fr: "Je travaille comme médecin." } },
    { id: "ja.ni-taishite", en: "に対して", rom: "ni taishite", fr: "envers, face à", exemple: { en: "客に対して失礼だ。", rom: "kyaku ni taishite shitsurei da.", fr: "C'est impoli envers un client." } },
    { id: "ja.ni-yoru-to", en: "によると", rom: "ni yoru to", fr: "d'après", exemple: { en: "天気予報によると明日は雪だ。", rom: "tenki yohō ni yoru to ashita wa yuki da.", fr: "D'après la météo, il neigera demain." } },
  ],
  grammaire: `## Les six qu'on confond
| Forme | Question | Exemple |
|---|---|---|
| *について* | à propos de quoi ? | *仕事**について**話す* |
| *に関して* (ni kanshite) | idem, plus formel | *契約**に関して*** |
| *に対して* | envers qui ? | *親**に対して**反抗する* |
| *にとって* | aux yeux de qui ? | *子供**にとって**難しい* |
| *として* | en quelle qualité ? | *代表**として*** |
| *によって* | selon quoi ? par qui ? | *人**によって**違う* |

## によって, quatre emplois
1. selon : *場所**によって***
2. moyen : *話し合い**によって**解決する* (hanashiai ni yotte)
3. cause : *台風**によって*** (taifū)
4. auteur, au passif : *この寺は秀吉**によって**建てられた。* (kono tera wa hideyoshi ni yotte taterareta)

## Devant un nom
On met *の*, ou la forme du dictionnaire : *日本に**ついての**本*, *環境に**関する**問題* (kankyō ni kansuru mondai), *彼に**対する**気持ち*.

## Autres à reconnaître
*〜を通じて* (o tsūjite) par l'intermédiaire de ; *〜をめぐって* (o megutte) autour de, au sujet (débattu) de ; *〜に基づいて* (ni motozuite) sur la base de ; *〜に伴って* (ni tomonatte) à mesure que`,
  romanisation: {"よって":"yotte","とって":"totte","医者として":"isha to shite","医者にとって":"isha ni totte","医者について":"isha ni tsuite","日本についての本":"nihon ni tsuite no hon","日本についてな本":"nihon ni tsuite na hon","日本によっての本":"nihon ni yotte no hon","天気予報によると明日は雪だ。":"tenki yohō ni yoru to ashita wa yuki da.","天気予報によると、明日は雪です。":"tenki yohō ni yoru to, ashita wa yuki desu.","天気予報によると、明日は雪だそうです。":"tenki yohō ni yoru to, ashita wa yuki da sō desu."},
  exercices: [
    { type: "trous", question: "習慣は国に___違う。", indice: "selon", reponses: ["よって"] },
    { type: "paires", paires: [["について", "au sujet de"], ["によって", "selon, par"], ["にとって", "pour (quelqu'un)"], ["として", "en tant que"], ["に対して", "envers, face à"]] },
    { type: "trous", question: "私に___大切な本です。", indice: "pour (à mes yeux)", reponses: ["とって"] },
    { type: "ordre", question: "J'ai fait des recherches sur l'histoire du Japon.", mots: ["日本", "の", "歴史", "に", "ついて", "調べた。"], reponses: ["日本 の 歴史 に ついて 調べた。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en tant que médecin »", options: ["医者として", "医者にとって", "医者について"], reponse: "医者として" },
    { type: "dictee", audio: "習慣は国によって違う。", traduction: "Les coutumes diffèrent selon les pays.", reponses: ["習慣は国によって違う。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un livre sur le Japon »", options: ["日本についての本", "日本についてな本", "日本によっての本"], reponse: "日本についての本" },
    { type: "ecoute", audio: "私にとって大切な本です。", traduction: "C'est un livre important pour moi.", options: ["私にとって大切な本です。", "医者として働いています。", "客に対して失礼だ。"], reponse: "私にとって大切な本です。" },
    { type: "traduction", sens: "fr-en", question: "D'après la météo, il neigera demain.", reponses: ["天気予報によると明日は雪だ。 / 天気予報によると、明日は雪です。 / 天気予報によると、明日は雪だそうです。"] },
    { type: "ordre", question: "D'après la météo, il neigera demain.", mots: ["天気予報", "に", "よると", "明日", "は", "雪", "だ。"], reponses: ["天気予報 に よると 明日 は 雪 だ。"] },
    { type: "dictee", audio: "客に対して失礼だ。", traduction: "C'est impoli envers un client.", reponses: ["客に対して失礼だ。"] },
  ],
});
