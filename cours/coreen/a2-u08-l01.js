Cours.lecon("coreen", {
  id: "a2-u08-l01",
  titre: "Plus que, le plus",
  objectifs: ["Comparer deux choses", "Dire le plus", "Exprimer une préférence"],
  vocabulaire: [
    { id: "ko.boda", en: "보다", rom: "boda", fr: "que (comparaison)", exemple: { en: "버스가 택시보다 싸요.", rom: "beoseuga taeksiboda ssayo.", fr: "Le bus est moins cher que le taxi." } },
    { id: "ko.deo", en: "더", rom: "deo", fr: "plus", exemple: { en: "이게 더 좋아요.", rom: "ige deo joayo.", fr: "Celui-ci est mieux." } },
    { id: "ko.jeil", en: "제일", rom: "jeil", fr: "le plus / numéro un", note: "Aussi : 가장 (gajang), plus écrit.", exemple: { en: "김치찌개를 제일 좋아해요.", rom: "gimchijjigaereul jeil joahaeyo.", fr: "Mon plat préféré, c'est le ragoût de kimchi." } },
    { id: "ko.deol", en: "덜", rom: "deol", fr: "moins", exemple: { en: "오늘은 어제보다 덜 추워요.", rom: "oneureun eojeboda deol chuwoyo.", fr: "Il fait moins froid qu'hier." } },
    { id: "ko.biseuthaeyo", en: "비슷해요", rom: "biseuthaeyo", fr: "être semblable", exemple: { en: "두 개가 비슷해요.", rom: "du gaega biseuthaeyo.", fr: "Les deux se ressemblent." } },
    { id: "ko.jeomjeom", en: "점점", rom: "jeomjeom", fr: "de plus en plus", exemple: { en: "날씨가 점점 더워져요.", rom: "nalssiga jeomjeom deowojyeoyo.", fr: "Il fait de plus en plus chaud." } },
  ],
  grammaire: `## A가 B보다 (더) + adjectif
*서울이 부산**보다 더** 커요.* (seouri busanboda deo keoyo) — Séoul est plus grande que Busan.

L'ordre est libre, *보다* reste collé à **ce qui sert de référence**.

## Le plus
- *한국에서 **제일** 높은 산* (hangugeseo jeil nopeun san) — la plus haute montagne de Corée
- entre plusieurs : *과일 **중에서** 뭘 제일 좋아해요?* (gwail jungeseo) — Parmi les fruits, lequel préfères-tu ?

## Aussi… que
*만큼* (mankeum) : *언니**만큼** 커요.* — Je suis aussi grande que ma sœur.

## Devenir : 아 / 어지다
*예쁘다 → 예**뻐져요*** (yeppeojyeoyo) devenir joli, *좋다 → 좋**아졌어요*** (joajyeosseoyo) s'être amélioré`,
  romanisation: {"보다":"boda","더":"deo","제일 높은":"jeil nopeun","더 높은":"deo nopeun","덜 높은":"deol nopeun","어제보다 덜 추워요.":"eojeboda deol chuwoyo","오늘은 어제보다 덜 추워요.":"oneureun eojeboda deol chuwoyo"},
  exercices: [
    { type: "trous", question: "버스가 택시___ 싸요.", indice: "que", reponses: ["보다"] },
    { type: "paires", paires: [["보다", "que (comparaison)"], ["더", "plus"], ["제일", "le plus / numéro un"], ["덜", "moins"], ["비슷해요", "être semblable"]] },
    { type: "trous", question: "이게 ___ 좋아요.", indice: "plus", reponses: ["더"] },
    { type: "ordre", question: "Le bus est moins cher que le taxi.", mots: ["버스가", "택시보다", "싸요."], reponses: ["버스가 택시보다 싸요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le plus haut »", options: ["제일 높은", "더 높은", "덜 높은"], reponse: "제일 높은" },
    { type: "dictee", audio: "이게 더 좋아요.", traduction: "Celui-ci est mieux.", reponses: ["이게 더 좋아요."] },
    { type: "traduction", sens: "fr-en", question: "Il fait moins froid qu'hier.", reponses: ["어제보다 덜 추워요. / 오늘은 어제보다 덜 추워요."] },
    { type: "ecoute", audio: "김치찌개를 제일 좋아해요.", traduction: "Mon plat préféré, c'est le ragoût de kimchi.", options: ["김치찌개를 제일 좋아해요.", "오늘은 어제보다 덜 추워요.", "두 개가 비슷해요."], reponse: "김치찌개를 제일 좋아해요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 좋아졌어요 »", options: ["ça s'est amélioré", "c'était bien", "ça me plaisait"], reponse: "ça s'est amélioré" },
    { type: "ordre", question: "Il fait de plus en plus chaud.", mots: ["날씨가", "점점", "더워져요."], reponses: ["날씨가 점점 더워져요."] },
    { type: "dictee", audio: "두 개가 비슷해요.", traduction: "Les deux se ressemblent.", reponses: ["두 개가 비슷해요."] },
  ],
});
