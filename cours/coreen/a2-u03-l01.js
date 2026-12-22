Cours.lecon("coreen", {
  id: "a2-u03-l01",
  titre: "Et, puis, parce que, mais",
  objectifs: ["Enchaîner des actions", "Donner une raison", "Opposer deux idées"],
  vocabulaire: [
    { id: "ko.go", en: "〜고", rom: "go", fr: "et (puis)", exemple: { en: "밥을 먹고 커피를 마셔요.", rom: "babeul meokgo keopireul masyeoyo.", fr: "Je mange, puis je bois un café." } },
    { id: "ko.aseo", en: "〜아서 / 어서", rom: "aseo / eoseo", fr: "parce que / et alors", exemple: { en: "피곤해서 일찍 잤어요.", rom: "pigonhaeseo iljjik jasseoyo.", fr: "J'étais fatigué, alors je me suis couché tôt." } },
    { id: "ko.jiman", en: "〜지만", rom: "jiman", fr: "mais", exemple: { en: "비싸지만 맛있어요.", rom: "bissajiman masisseoyo.", fr: "C'est cher, mais c'est bon." } },
    { id: "ko.eunikka", en: "〜(으)니까", rom: "eunikka", fr: "puisque / comme", exemple: { en: "비가 오니까 우산을 가져가세요.", rom: "biga onikka usaneul gajyeogaseyo.", fr: "Comme il pleut, prenez un parapluie." } },
    { id: "ko.geuraeseo", en: "그래서", rom: "geuraeseo", fr: "alors / donc", exemple: { en: "그래서 어떻게 됐어요?", rom: "geuraeseo eotteoke dwaesseoyo?", fr: "Et alors, que s'est-il passé ?" } },
    { id: "ko.hajiman", en: "하지만", rom: "hajiman", fr: "cependant / mais (début de phrase)", exemple: { en: "하지만 시간이 없어요.", rom: "hajiman sigani eopseoyo.", fr: "Mais je n'ai pas le temps." } },
  ],
  grammaire: `## Coller au radical
| Fin | Sens | Exemple |
|---|---|---|
| *-고* | et, puis | *먹**고** 가요* |
| *-아서 / 어서* | parce que ; et de là | *늦**어서** 미안해요* |
| *-(으)니까* | puisque | *추우**니까** 들어오세요* |
| *-지만* | mais | *작**지만** 예뻐요* |

## 어서 ou 니까 ?
| | 어서 | 니까 |
|---|---|---|
| avant un **ordre**, une proposition | ✘ | ✔ |
| avec *감사합니다, 미안해요* | ✔ | ✘ |
| après un passé (*았/었*) | ✘ | ✔ |

*늦었어서* ✘ → *늦**어서*** ✔ ou *늦었**으니까*** ✔

## 고 ou 어서 pour « et » ?
- *밥을 먹**고** 갔어요.* — j'ai mangé, **puis** je suis parti
- *친구를 만나**서** 밥을 먹었어요.* — j'ai vu un ami **et avec lui** j'ai mangé

## En début de phrase
*그리고* et, *그래서* donc, *하지만 / 그런데* mais`,
  romanisation: {"지만":"jiman","고":"go","비가 오니까":"biga onikka","비가 와서":"biga waseo","비가 오지만":"biga ojiman","늦어서 미안해요.":"neujeoseo mianhaeyo","늦어서 죄송합니다.":"neujeoseo joesonghamnida","늦어서 죄송해요.":"neujeoseo joesonghaeyo"},
  exercices: [
    { type: "trous", question: "비싸___ 맛있어요.", indice: "mais", reponses: ["지만"] },
    { type: "paires", paires: [["〜고", "et (puis)"], ["〜아서 / 어서", "parce que / et alors"], ["〜지만", "mais"], ["〜(으)니까", "puisque / comme"], ["그래서", "alors / donc"]] },
    { type: "trous", question: "밥을 먹___ 커피를 마셔요.", indice: "puis", reponses: ["고"] },
    { type: "ordre", question: "Je mange, puis je bois un café.", mots: ["밥을", "먹고", "커피를", "마셔요."], reponses: ["밥을 먹고 커피를 마셔요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avant un ordre (« prenez un parapluie »)", options: ["비가 오니까", "비가 와서", "비가 오지만"], reponse: "비가 오니까" },
    { type: "dictee", audio: "피곤해서 일찍 잤어요.", traduction: "J'étais fatigué, alors je me suis couché tôt.", reponses: ["피곤해서 일찍 잤어요."] },
    { type: "traduction", sens: "fr-en", question: "Désolé d'être en retard.", reponses: ["늦어서 미안해요. / 늦어서 죄송합니다. / 늦어서 죄송해요."] },
    { type: "ecoute", audio: "비가 오니까 우산을 가져가세요.", traduction: "Comme il pleut, prenez un parapluie.", options: ["비가 오니까 우산을 가져가세요.", "그래서 어떻게 됐어요?", "하지만 시간이 없어요."], reponse: "비가 오니까 우산을 가져가세요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 피곤해서 »", options: ["parce que je suis fatigué", "bien que je sois fatigué", "pour être fatigué"], reponse: "parce que je suis fatigué" },
    { type: "ordre", question: "Mais je n'ai pas le temps.", mots: ["하지만", "시간이", "없어요."], reponses: ["하지만 시간이 없어요."] },
    { type: "dictee", audio: "그래서 어떻게 됐어요?", traduction: "Et alors, que s'est-il passé ?", reponses: ["그래서 어떻게 됐어요?"] },
  ],
});
