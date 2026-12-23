Cours.lecon("coreen", {
  id: "c1-u06-l01",
  titre: "Texte : parler deux langues",
  objectifs: ["Lire un texte de niveau journal", "Repérer les tournures écrites", "Défendre une idée"],
  vocabulaire: [
    { id: "ko.ijung-eoneo", en: "이중 언어", rom: "ijung eoneo", fr: "bilinguisme", exemple: { en: "이중 언어 교육이 인기를 끌고 있다.", rom: "ijung eoneo gyoyugi ingireul kkeulgo itda.", fr: "L'éducation bilingue a du succès." } },
    { id: "ko.yeongu", en: "연구", rom: "yeongu", fr: "étude, recherche", exemple: { en: "연구 결과는 예상과 달랐다.", rom: "yeongu gyeolgwaneun yesanggwa dallatda.", fr: "Les résultats de l'étude n'étaient pas ceux attendus." } },
    { id: "ko.banghaega-doeda", en: "방해가 되다", rom: "banghaega doeda", fr: "gêner, faire obstacle", exemple: { en: "소음은 집중에 방해가 된다.", rom: "soeumeun jipjunge banghaega doenda.", fr: "Le bruit gêne la concentration." } },
    { id: "ko.ohae", en: "오해", rom: "ohae", fr: "malentendu", exemple: { en: "그것은 흔한 오해이다.", rom: "geugeoseun heunhan ohaeida.", fr: "C'est un malentendu courant." } },
    { id: "ko.dallyeo-itda", en: "달려 있다", rom: "dallyeo itda", fr: "dépendre de", exemple: { en: "결과는 노력에 달려 있다.", rom: "gyeolgwaneun noryeoge dallyeo itda.", fr: "Le résultat dépend des efforts." } },
    { id: "ko.sigak", en: "시각", rom: "sigak", fr: "point de vue", exemple: { en: "새로운 시각이 필요하다.", rom: "saeroun sigagi piryohada.", fr: "Il faut un point de vue nouveau." } },
  ],
  grammaire: `## Le texte
*오랫동안 이중 언어는 아이의 발달에 방해가 된다고 여겨졌다.* *그러나 오늘날의 연구자들은 오히려 그 반대라고 말한다.*

*두 언어를 하는 사람은 자신도 모르게 끊임없이 단어를 선택해야 한다.* *이러한 훈련은 집중력을 높이는 데 도움이 된다.*

*그렇다고 해서 지나치게 과장할 필요는 없다.* *이중 언어가 사람을 더 똑똑하게 만드는 것은 아니다.* *다만 문을 하나 더 열어 줄 뿐이다.*

*어릴 때 시작해야만 유창해질 수 있다는 것도 흔한 오해이다.* *사실 모든 것은 그 언어를 얼마나 자주 쓰느냐에 달려 있다.*

*다른 언어로 말한다는 것은 단순히 단어를 옮기는 일이 아니라 세상을 다른 시각으로 바라보는 일이다.*

## La traduction
Longtemps, on a considéré que le bilinguisme gênait le développement de l'enfant. Mais les chercheurs d'aujourd'hui disent plutôt le contraire. Une personne qui parle deux langues doit sans cesse choisir ses mots, sans même s'en rendre compte. Cet entraînement aide à renforcer la concentration. Il n'est pas nécessaire pour autant d'exagérer : le bilinguisme ne rend pas plus intelligent, il ouvre simplement une porte de plus. Qu'il faille commencer petit pour parler couramment est aussi un malentendu courant. En fait, tout dépend de la fréquence à laquelle on emploie la langue. Parler une autre langue, ce n'est pas simplement transposer des mots, c'est regarder le monde d'un autre point de vue.

## À repérer
- *-다고 여겨지다* (dago yeogyeojida) — être considéré comme
- *-는 데 도움이 되다* (neun de doumi doeda) — aider à
- *그렇다고 해서* (geureotago haeseo) — pour autant
- *-(으)ㄹ 뿐이다* (l ppunida) — ne faire que
- *-느냐에 달려 있다* (neunyae dallyeo itda) — dépendre de (question)
- *A가 아니라 B* — non pas A, mais B`,
  romanisation: {"발달에 방해가 된다":"baldare banghaega doenda","집중력을 높인다":"jipjungnyeogeul nopinda","더 똑똑해진다":"deo ttokttokaejinda","뿐":"ppun","결과는 노력에 달려 있다.":"gyeolgwaneun noryeoge dallyeo itda.","결과는 노력에 달려 있습니다.":"gyeolgwaneun noryeoge dallyeo itseumnida.","결과는 노력에 달려 있어요.":"gyeolgwaneun noryeoge dallyeo isseoyo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "예전에는 어떻게 생각했습니까?", options: ["발달에 방해가 된다", "집중력을 높인다", "더 똑똑해진다"], reponse: "발달에 방해가 된다" },
    { type: "paires", paires: [["이중 언어", "bilinguisme"], ["연구", "étude, recherche"], ["방해가 되다", "gêner, faire obstacle"], ["오해", "malentendu"], ["달려 있다", "dépendre de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Selon le texte, peut-on devenir à l'aise en commençant adulte ?", options: ["Oui, tout dépend de la pratique.", "Non, il faut commencer petit.", "Oui, si l'on est très intelligent."], reponse: "Oui, tout dépend de la pratique." },
    { type: "ordre", question: "L'éducation bilingue a du succès.", mots: ["이중", "언어", "교육이", "인기를", "끌고", "있다."], reponses: ["이중 언어 교육이 인기를 끌고 있다."] },
    { type: "trous", question: "문을 하나 더 열어 줄 ___이다.", indice: "seulement", reponses: ["뿐"] },
    { type: "dictee", audio: "연구 결과는 예상과 달랐다.", traduction: "Les résultats de l'étude n'étaient pas ceux attendus.", reponses: ["연구 결과는 예상과 달랐다."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 자신도 모르게 »", options: ["sans s'en rendre compte", "sans se connaître", "en le sachant bien"], reponse: "sans s'en rendre compte" },
    { type: "ecoute", audio: "소음은 집중에 방해가 된다.", traduction: "Le bruit gêne la concentration.", options: ["소음은 집중에 방해가 된다.", "그것은 흔한 오해이다.", "결과는 노력에 달려 있다."], reponse: "소음은 집중에 방해가 된다." },
    { type: "traduction", sens: "fr-en", question: "Le résultat dépend des efforts.", reponses: ["결과는 노력에 달려 있다. / 결과는 노력에 달려 있습니다. / 결과는 노력에 달려 있어요."] },
    { type: "ordre", question: "Il faut un point de vue nouveau.", mots: ["새로운", "시각이", "필요하다."], reponses: ["새로운 시각이 필요하다."] },
    { type: "dictee", audio: "결과는 노력에 달려 있다.", traduction: "Le résultat dépend des efforts.", reponses: ["결과는 노력에 달려 있다."] },
  ],
});
