Cours.lecon("coreen", {
  id: "a2-u04-l01",
  titre: "Les verbes irréguliers",
  objectifs: ["Reconnaître les radicaux irréguliers", "Conjuguer ㅂ, ㄷ, 르, 으", "Retrouver le dictionnaire"],
  vocabulaire: [
    { id: "ko.chuwoyo", en: "추워요", rom: "chuwoyo", fr: "faire froid", note: "Dictionnaire : 춥다.", exemple: { en: "오늘 너무 추워요.", rom: "oneul neomu chuwoyo.", fr: "Il fait trop froid aujourd'hui." } },
    { id: "ko.deureoyo", en: "들어요", rom: "deureoyo", fr: "écouter", note: "Dictionnaire : 듣다.", exemple: { en: "음악을 자주 들어요.", rom: "eumageul jaju deureoyo.", fr: "J'écoute souvent de la musique." } },
    { id: "ko.mollaseo", en: "몰라서", rom: "mollaseo", fr: "parce que je ne sais pas", note: "Dictionnaire : 모르다.", exemple: { en: "길을 몰라서 물었어요.", rom: "gireul mollaseo mureosseoyo.", fr: "Je ne connaissais pas le chemin, alors j'ai demandé." } },
    { id: "ko.bappayo", en: "바빠요", rom: "bappayo", fr: "être occupé", note: "Dictionnaire : 바쁘다.", exemple: { en: "이번 주는 바빠요.", rom: "ibeon juneun bappayo.", fr: "Je suis occupé cette semaine." } },
    { id: "ko.naasseoyo", en: "나았어요", rom: "naasseoyo", fr: "être guéri", note: "Dictionnaire : 낫다.", exemple: { en: "감기가 다 나았어요.", rom: "gamgiga da naasseoyo.", fr: "Mon rhume est guéri." } },
    { id: "ko.ppalgaeyo", en: "빨개요", rom: "ppalgaeyo", fr: "être rouge", note: "Dictionnaire : 빨갛다.", exemple: { en: "얼굴이 빨개요.", rom: "eolguri ppalgaeyo.", fr: "Tu as le visage rouge." } },
  ],
  grammaire: `## Six familles, devant une voyelle
| Type | Changement | Exemple |
|---|---|---|
| **ㅂ** | ㅂ → **우** | *춥다 → 추**워**요* |
| **ㄷ** | ㄷ → **ㄹ** | *듣다 → 들**어**요* |
| **ㅅ** | ㅅ tombe | *낫다 → 나**아**요* |
| **르** | ㄹ doublé | *모르다 → 몰**라**요* |
| **으** | 으 tombe | *바쁘다 → 바**빠**요* |
| **ㅎ** | ㅎ tombe | *빨갛다 → 빨**개**요* |

Devant une **consonne**, rien ne bouge : *춥**지만**, 듣**고**, 모르**고***

## Tous ne le sont pas
| Irréguliers | Réguliers |
|---|---|
| *덥다* chaud, *맵다* épicé, *돕다* aider (→ *도와요*) | *입다* porter → *입어요* |
| *걷다* marcher → *걸어요* | *받다* recevoir → *받아요* |
| *짓다* construire → *지어요* | *웃다* rire → *웃어요* |

## Retrouver le dictionnaire
*매워요 → 맵다*, *불러요 → 부르다* (appeler, chanter)`,
  romanisation: {"추워요":"chuwoyo","춥어요":"chubeoyo","추어요":"chueoyo","들어요":"deureoyo","듣어요":"deudeoyo","드어요":"deueoyo","맵다":"maepda","매우다":"maeuda","매다":"maeda","바빠요":"bappayo","오늘 추워요.":"oneul chuwoyo","오늘은 추워요.":"oneureun chuwoyo"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "춥다 →", options: ["추워요", "춥어요", "추어요"], reponse: "추워요" },
    { type: "paires", paires: [["추워요", "faire froid"], ["들어요", "écouter"], ["몰라서", "parce que je ne sais pas"], ["바빠요", "être occupé"], ["나았어요", "être guéri"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "듣다 →", options: ["들어요", "듣어요", "드어요"], reponse: "들어요" },
    { type: "ordre", question: "Il fait trop froid aujourd'hui.", mots: ["오늘", "너무", "추워요."], reponses: ["오늘 너무 추워요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 매워요 » vient de", options: ["맵다", "매우다", "매다"], reponse: "맵다" },
    { type: "dictee", audio: "음악을 자주 들어요.", traduction: "J'écoute souvent de la musique.", reponses: ["음악을 자주 들어요."] },
    { type: "trous", question: "이번 주는 ___. (바쁘다)", indice: "suis occupé", reponses: ["바빠요"] },
    { type: "ecoute", audio: "길을 몰라서 물었어요.", traduction: "Je ne connaissais pas le chemin, alors j'ai demandé.", options: ["길을 몰라서 물었어요.", "이번 주는 바빠요.", "감기가 다 나았어요."], reponse: "길을 몰라서 물었어요." },
    { type: "traduction", sens: "fr-en", question: "Il fait froid aujourd'hui.", reponses: ["오늘 추워요. / 오늘은 추워요."] },
    { type: "ordre", question: "Mon rhume est guéri.", mots: ["감기가", "다", "나았어요."], reponses: ["감기가 다 나았어요."] },
    { type: "dictee", audio: "이번 주는 바빠요.", traduction: "Je suis occupé cette semaine.", reponses: ["이번 주는 바빠요."] },
  ],
});
