Cours.lecon("coreen", {
  id: "b2-u02-l01",
  titre: "La langue écrite",
  objectifs: ["Lire le style en 다", "Connaître les connecteurs écrits", "Reconnaître la nominalisation"],
  vocabulaire: [
    { id: "ko.neunda", en: "〜는다 / ㄴ다", rom: "neunda / nda", fr: "(fin neutre écrite)", exemple: { en: "많은 사람이 이 책을 읽는다.", rom: "maneun sarami i chaegeul ingneunda.", fr: "Beaucoup de gens lisent ce livre." } },
    { id: "ko.geureona", en: "그러나", rom: "geureona", fr: "cependant (écrit)", exemple: { en: "그러나 문제는 남아 있다.", rom: "geureona munjeneun nama itda.", fr: "Cependant, le problème demeure." } },
    { id: "ko.ttaraseo", en: "따라서", rom: "ttaraseo", fr: "par conséquent", exemple: { en: "따라서 대책이 필요하다.", rom: "ttaraseo daechaegi piryohada.", fr: "Par conséquent, des mesures sont nécessaires." } },
    { id: "ko.e-ttareumyeon", en: "〜에 따르면", rom: "e ttareumyeon", fr: "selon", exemple: { en: "조사에 따르면 물가가 올랐다.", rom: "josae ttareumyeon mulgaga ollatda.", fr: "Selon l'enquête, les prix ont augmenté." } },
    { id: "ko.edo-bulguhago", en: "〜에도 불구하고", rom: "edo bulguhago", fr: "malgré", exemple: { en: "비에도 불구하고 많이 왔다.", rom: "biedo bulguhago mani watda.", fr: "Malgré la pluie, beaucoup sont venus." } },
    { id: "ko.euro-inhae", en: "〜(으)로 인해", rom: "euro inhae", fr: "à cause de / en raison de", exemple: { en: "태풍으로 인해 취소되었다.", rom: "taepungeuro inhae chwisodoeeotda.", fr: "Cela a été annulé en raison du typhon." } },
  ],
  grammaire: `## Le style neutre de l'écrit
| Type | Présent | Passé |
|---|---|---|
| verbe, voyelle | *간**다*** | *갔**다*** |
| verbe, consonne | *먹**는다*** | *먹**었다*** |
| adjectif | *좋**다*** | *좋**았다*** |
| nom | *문제**이다*** | *문제**였다*** |

Livres, journaux, essais, journal intime : ni poli ni impoli, il s'adresse à **tout le monde**.

## Oral → écrit
| Oral | Écrit |
|---|---|
| *하지만* | *그러나* |
| *그래서* | *따라서* |
| *때문에* | *-(으)로 인해* |
| *하고, 랑* | *와 / 과, 및* (mit) |
| *되게, 진짜* | *매우* (maeu) |

## Transformer en nom
- *-기* : activité — *읽**기*** la lecture
- *-(으)ㅁ* : fait établi — *중요**함*** (jungyoham), *회의 있**음*** « réunion prévue » (notes, avis)
- *-는 것* : partout`,
  romanisation: {"먹는다":"meongneunda","먹다":"meokda","먹습니다":"meokseumnida","좋다":"jota","좋는다":"jonneunda","좋은다":"joeunda","따라서":"ttaraseo","그러나":"geureona","및":"mit","따르면":"ttareumyeon","그러나 문제는 남아 있다.":"geureona munjeneun nama itda","그러나 문제가 남아 있다.":"geureona munjega nama itda"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "style écrit de « 먹어요 »", options: ["먹는다", "먹다", "먹습니다"], reponse: "먹는다" },
    { type: "paires", paires: [["〜는다 / ㄴ다", "(fin neutre écrite)"], ["그러나", "cependant (écrit)"], ["따라서", "par conséquent"], ["〜에 따르면", "selon"], ["〜에도 불구하고", "malgré"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "style écrit de « 좋아요 »", options: ["좋다", "좋는다", "좋은다"], reponse: "좋다" },
    { type: "ordre", question: "Beaucoup de gens lisent ce livre.", mots: ["많은", "사람이", "이", "책을", "읽는다."], reponses: ["많은 사람이 이 책을 읽는다."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "écrit de « 그래서 »", options: ["따라서", "그러나", "및"], reponse: "따라서" },
    { type: "dictee", audio: "그러나 문제는 남아 있다.", traduction: "Cependant, le problème demeure.", reponses: ["그러나 문제는 남아 있다."] },
    { type: "trous", question: "조사에 ___ 물가가 올랐다.", indice: "selon", reponses: ["따르면"] },
    { type: "ecoute", audio: "따라서 대책이 필요하다.", traduction: "Par conséquent, des mesures sont nécessaires.", options: ["따라서 대책이 필요하다.", "조사에 따르면 물가가 올랐다.", "비에도 불구하고 많이 왔다."], reponse: "따라서 대책이 필요하다." },
    { type: "traduction", sens: "fr-en", question: "Cependant, le problème demeure. (écrit)", reponses: ["그러나 문제는 남아 있다. / 그러나 문제가 남아 있다."] },
    { type: "ordre", question: "Cela a été annulé en raison du typhon.", mots: ["태풍으로", "인해", "취소되었다."], reponses: ["태풍으로 인해 취소되었다."] },
    { type: "dictee", audio: "비에도 불구하고 많이 왔다.", traduction: "Malgré la pluie, beaucoup sont venus.", reponses: ["비에도 불구하고 많이 왔다."] },
  ],
});
