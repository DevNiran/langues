Cours.lecon("coreen", {
  id: "a2-u11-l02",
  titre: "은 / 는 ou 이 / 가 ?",
  objectifs: ["Distinguer thème et sujet", "Répondre à « qui ? »", "Opposer deux choses"],
  vocabulaire: [
    { id: "ko.eun-a2-u11-l02", en: "은 / 는", rom: "eun / neun", fr: "(thème) quant à", exemple: { en: "저는 학생이에요.", rom: "jeoneun haksaengieyo.", fr: "Moi, je suis étudiant." } },
    { id: "ko.i", en: "이 / 가", rom: "i / ga", fr: "(sujet)", exemple: { en: "제가 할게요.", rom: "jega halgeyo.", fr: "C'est moi qui vais le faire." } },
    { id: "ko.nuga", en: "누가", rom: "nuga", fr: "qui (sujet)", exemple: { en: "누가 전화했어요?", rom: "nuga jeonhwahaesseoyo?", fr: "Qui a téléphoné ?" } },
    { id: "ko.jega", en: "제가", rom: "jega", fr: "moi, je (sujet, poli)", exemple: { en: "제가 어제 전화했어요.", rom: "jega eoje jeonhwahaesseoyo.", fr: "C'est moi qui ai téléphoné hier." } },
    { id: "ko.gogineun", en: "고기는", rom: "gogineun", fr: "la viande, elle (contraste)", exemple: { en: "고기는 먹지만 생선은 안 먹어요.", rom: "gogineun meokjiman saengseoneun an meogeoyo.", fr: "Je mange de la viande, mais pas de poisson." } },
    { id: "ko.meoriga", en: "머리가", rom: "meoriga", fr: "la tête (sujet)", note: "머리 : tête et cheveux.", exemple: { en: "머리가 길어요.", rom: "meoriga gireoyo.", fr: "Il a les cheveux longs." } },
  ],
  grammaire: `## Deux idées différentes
| | *은 / 는* | *이 / 가* |
|---|---|---|
| idée | « quant à… » | « c'est… qui » |
| info | on en parle déjà | nouvelle |
| question | que fait-il ? | **qui** ? **quoi** ? |

- ***저는** 마리예요.* (jeoneun mariyeyo) — Moi, je suis Marie. (je me présente)
- ***제가** 마리예요.* (jega mariyeyo) — Marie, c'est moi. (vous la cherchiez)

## Toujours 이 / 가
- après les mots *qui, quoi* : ***누가** 왔어요?*
- avec *있다, 없다* : *시간**이** 없어요.* (sigani eopseoyo)
- avec *좋다, 아프다* : *날씨**가** 좋아요.* (nalssiga joayo)

## Toujours 은 / 는
- pour opposer : *커피**는** 좋아하지만 차**는** 싫어해요.* (keopineun joahajiman chaneun sireohaeyo)
- pour une vérité générale : *지구**는** 둥글어요.* (jiguneun dunggeureoyo) — La Terre est ronde.

## Les deux dans une phrase
*민수**는** 눈**이** 커요.* (minsuneun nuni keoyo) — Minsu a de grands yeux : « quant à Minsu, les yeux sont grands ».

## Trois formes spéciales
*저 + 가 → **제가***, *나 + 가 → **내가***, *누구 + 가 → **누가***`,
  romanisation: {"가":"ga","이":"i","제가 할게요.":"jega halgeyo.","저는 할게요.":"jeoneun halgeyo.","저가 할게요.":"jeoga halgeyo.","저는 마리예요.":"jeoneun mariyeyo.","제가 마리예요.":"jega mariyeyo.","저를 마리예요.":"jeoreul mariyeyo.","고기는 먹지만 생선은 안 먹어요.":"gogineun meokjiman saengseoneun an meogeoyo.","저는 고기는 먹지만 생선은 안 먹어요.":"jeoneun gogineun meokjiman saengseoneun an meogeoyo."},
  exercices: [
    { type: "trous", question: "누___ 전화했어요?", indice: "qui (sujet)", reponses: ["가"] },
    { type: "paires", paires: [["은 / 는", "(thème) quant à"], ["이 / 가", "(sujet)"], ["누가", "qui (sujet)"], ["제가", "moi, je (sujet, poli)"], ["고기는", "la viande, elle (contraste)"]] },
    { type: "trous", question: "민수는 눈___ 커요.", indice: "(sujet)", reponses: ["이"] },
    { type: "ordre", question: "C'est moi qui ai téléphoné hier.", mots: ["제가", "어제", "전화했어요."], reponses: ["제가 어제 전화했어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« C'est moi qui vais le faire. »", options: ["제가 할게요.", "저는 할게요.", "저가 할게요."], reponse: "제가 할게요." },
    { type: "dictee", audio: "고기는 먹지만 생선은 안 먹어요.", traduction: "Je mange de la viande, mais pas de poisson.", reponses: ["고기는 먹지만 생선은 안 먹어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour vous présenter, dites", options: ["저는 마리예요.", "제가 마리예요.", "저를 마리예요."], reponse: "저는 마리예요." },
    { type: "ecoute", audio: "저는 학생이에요.", traduction: "Moi, je suis étudiant.", options: ["저는 학생이에요.", "제가 할게요.", "누가 전화했어요?"], reponse: "저는 학생이에요." },
    { type: "traduction", sens: "fr-en", question: "Je mange de la viande, mais pas de poisson.", reponses: ["고기는 먹지만 생선은 안 먹어요. / 저는 고기는 먹지만 생선은 안 먹어요."] },
    { type: "ordre", question: "Qui a téléphoné ?", mots: ["누가", "전화했어요?"], reponses: ["누가 전화했어요?"] },
    { type: "dictee", audio: "제가 할게요.", traduction: "C'est moi qui vais le faire.", reponses: ["제가 할게요."] },
  ],
});
