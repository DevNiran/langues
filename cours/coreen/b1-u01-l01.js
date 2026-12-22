Cours.lecon("coreen", {
  id: "b1-u01-l01",
  titre: "Si…, même si…",
  objectifs: ["Poser une condition", "Exprimer la concession", "Exprimer un souhait"],
  vocabulaire: [
    { id: "ko.eumyeon", en: "〜(으)면", rom: "eumyeon", fr: "si / quand", exemple: { en: "시간이 있으면 같이 가요.", rom: "sigani isseumyeon gachi gayo.", fr: "Si tu as le temps, allons-y ensemble." } },
    { id: "ko.ado", en: "〜아도 / 어도", rom: "ado / eodo", fr: "même si", exemple: { en: "비가 와도 갈 거예요.", rom: "biga wado gal geoyeyo.", fr: "J'irai même s'il pleut." } },
    { id: "ko.manyak", en: "만약", rom: "manyak", fr: "si jamais", exemple: { en: "만약 늦으면 전화하세요.", rom: "manyak neujeumyeon jeonhwahaseyo.", fr: "Si jamais vous êtes en retard, appelez." } },
    { id: "ko.asseumyeon-jokesseoyo", en: "〜았으면 좋겠어요", rom: "asseumyeon jokesseoyo", fr: "j'aimerais que", exemple: { en: "눈이 왔으면 좋겠어요.", rom: "nuni wasseumyeon jokesseoyo.", fr: "J'aimerais qu'il neige." } },
    { id: "ko.amuri", en: "아무리", rom: "amuri", fr: "avoir beau", exemple: { en: "아무리 비싸도 살 거예요.", rom: "amuri bissado sal geoyeyo.", fr: "Aussi cher que ce soit, je l'achèterai." } },
    { id: "ko.euryeomyeon", en: "〜(으)려면", rom: "euryeomyeon", fr: "si on veut / pour", exemple: { en: "서울역에 가려면 어떻게 해요?", rom: "seouryeoge garyeomyeon eotteoke haeyo?", fr: "Comment faire pour aller à la gare de Séoul ?" } },
  ],
  grammaire: `## 면 : si, quand
| Radical | Forme |
|---|---|
| voyelle, ㄹ | *가**면**, 살**면*** |
| consonne | *먹**으면*** (meogeumyeon) |
| passé | *갔**으면*** |

Vaut pour l'hypothèse **et** pour la répétition : *봄이 되**면** 꽃이 펴요.* (bomi doemyeon kkochi pyeoyo) — Au printemps, les fleurs s'ouvrent.

## 도 : même si
*먹**어도***, *가**도***, *해**도***. Avec *아무리* : « avoir beau ».

## Rêver
| | |
|---|---|
| *가**면 좋겠어요*** | j'aimerais y aller |
| *갔**으면 좋겠어요*** | idem, plus vif |
| *갔**더라면*** (gatdeoramyeon) | si j'y étais allé (regret) |

## Conseil avec 면 되다
*여기서 기다리**면 돼요**.* (yeogiseo gidarimyeon dwaeyo) — Il suffit d'attendre ici.`,
  romanisation: {"으면":"eumyeon","도":"do","눈이 왔으면 좋겠어요.":"nuni wasseumyeon jokesseoyo","눈이 오면 좋겠어요.":"nuni omyeon jokesseoyo"},
  exercices: [
    { type: "trous", question: "시간이 있___ 같이 가요.", indice: "si", reponses: ["으면"] },
    { type: "paires", paires: [["〜(으)면", "si / quand"], ["〜아도 / 어도", "même si"], ["만약", "si jamais"], ["〜았으면 좋겠어요", "j'aimerais que"], ["아무리", "avoir beau"]] },
    { type: "trous", question: "비가 와___ 갈 거예요.", indice: "même si", reponses: ["도"] },
    { type: "ordre", question: "Si tu as le temps, allons-y ensemble.", mots: ["시간이", "있으면", "같이", "가요."], reponses: ["시간이 있으면 같이 가요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 기다리면 돼요 »", options: ["il suffit d'attendre", "il ne faut pas attendre", "j'ai attendu"], reponse: "il suffit d'attendre" },
    { type: "dictee", audio: "비가 와도 갈 거예요.", traduction: "J'irai même s'il pleut.", reponses: ["비가 와도 갈 거예요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 아무리 비싸도 »", options: ["aussi cher que ce soit", "parce que c'est cher", "si c'est moins cher"], reponse: "aussi cher que ce soit" },
    { type: "ecoute", audio: "만약 늦으면 전화하세요.", traduction: "Si jamais vous êtes en retard, appelez.", options: ["만약 늦으면 전화하세요.", "눈이 왔으면 좋겠어요.", "아무리 비싸도 살 거예요."], reponse: "만약 늦으면 전화하세요." },
    { type: "traduction", sens: "fr-en", question: "J'aimerais qu'il neige.", reponses: ["눈이 왔으면 좋겠어요. / 눈이 오면 좋겠어요."] },
    { type: "ordre", question: "Comment faire pour aller à la gare de Séoul ?", mots: ["서울역에", "가려면", "어떻게", "해요?"], reponses: ["서울역에 가려면 어떻게 해요?"] },
    { type: "dictee", audio: "아무리 비싸도 살 거예요.", traduction: "Aussi cher que ce soit, je l'achèterai.", reponses: ["아무리 비싸도 살 거예요."] },
  ],
});
