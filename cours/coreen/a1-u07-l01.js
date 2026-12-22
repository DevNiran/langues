Cours.lecon("coreen", {
  id: "a1-u07-l01",
  titre: "Ne pas faire, ne pas pouvoir",
  objectifs: ["Nier avec 안", "Nier avec 지 않아요", "Dire qu'on ne peut pas avec 못"],
  vocabulaire: [
    { id: "ko.an-a1-u07-l01", en: "안", rom: "an", fr: "ne… pas", exemple: { en: "오늘은 안 가요.", rom: "oneureun an gayo.", fr: "Aujourd'hui, je n'y vais pas." } },
    { id: "ko.mot", en: "못", rom: "mot", fr: "ne pas pouvoir", note: "Prononcé « mon meogeoyo ».", exemple: { en: "매운 음식을 못 먹어요.", rom: "maeun eumsigeul mot meogeoyo.", fr: "Je ne peux pas manger épicé." } },
    { id: "ko.ji-anayo", en: "〜지 않아요", rom: "ji anayo", fr: "ne… pas (plus soigné)", exemple: { en: "이 책은 비싸지 않아요.", rom: "i chaegeun bissaji anayo.", fr: "Ce livre n'est pas cher." } },
    { id: "ko.mollayo", en: "몰라요", rom: "mollayo", fr: "ne pas savoir", note: "Contraire : 알아요 (arayo).", exemple: { en: "저는 잘 몰라요.", rom: "jeoneun jal mollayo.", fr: "Je ne sais pas trop." } },
    { id: "ko.sireoyo", en: "싫어요", rom: "sireoyo", fr: "ne pas aimer / ne pas vouloir", exemple: { en: "비 오는 날은 싫어요.", rom: "bi oneun nareun sireoyo.", fr: "Je n'aime pas les jours de pluie." } },
    { id: "ko.jeonhyeo", en: "전혀", rom: "jeonhyeo", fr: "pas du tout", exemple: { en: "술을 전혀 안 마셔요.", rom: "sureul jeonhyeo an masyeoyo.", fr: "Je ne bois pas du tout d'alcool." } },
  ],
  grammaire: `## Ne pas faire
| Façon | Où | Exemple |
|---|---|---|
| *안* | **devant** le verbe | *안 먹어요* (an meogeoyo) |
| *-지 않아요* | **après** le radical | *먹지 않아요* (meokji anayo) |

Même sens ; la première est plus parlée.

## Verbes en 하다
*안* se glisse au milieu : *공부 **안** 해요* (gongbu an haeyo).

## Ne pas pouvoir
| | |
|---|---|
| *못 가요* (mot gayo) | je ne peux pas y aller |
| *가지 못해요* (gaji motaeyo) | idem, plus soigné |

*안 가요* : je n'y vais pas (**choix**). *못 가요* : je ne peux pas (**empêchement**).

## Trois verbes négatifs tout faits
*있어요 → **없어요**, 알아요 → **몰라요**, 이에요 → **이 / 가 아니에요***`,
  romanisation: {"안":"an","못":"mot","공부 안 해요.":"gongbu an haeyo","안 있어 공부.":"an isseo gongbu","공부 없어요.":"gongbu eopseoyo","몰라요.":"mollayo","저는 몰라요.":"jeoneun mollayo","잘 몰라요.":"jal mollayo","안 비싸요.":"an bissayo","비싸지 않아요.":"bissaji anayo"},
  exercices: [
    { type: "trous", question: "오늘은 ___ 가요.", indice: "ne pas (choix)", reponses: ["안"] },
    { type: "paires", paires: [["안", "ne… pas"], ["못", "ne pas pouvoir"], ["〜지 않아요", "ne… pas (plus soigné)"], ["몰라요", "ne pas savoir"], ["싫어요", "ne pas aimer / ne pas vouloir"]] },
    { type: "trous", question: "매운 음식을 ___ 먹어요.", indice: "ne pas pouvoir", reponses: ["못"] },
    { type: "ordre", question: "Aujourd'hui, je n'y vais pas.", mots: ["오늘은", "안", "가요."], reponses: ["오늘은 안 가요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'étudie pas. »", options: ["공부 안 해요.", "안 있어 공부.", "공부 없어요."], reponse: "공부 안 해요." },
    { type: "dictee", audio: "매운 음식을 못 먹어요.", traduction: "Je ne peux pas manger épicé.", reponses: ["매운 음식을 못 먹어요."] },
    { type: "traduction", sens: "fr-en", question: "Je ne sais pas.", reponses: ["몰라요. / 저는 몰라요. / 잘 몰라요."] },
    { type: "ecoute", audio: "이 책은 비싸지 않아요.", traduction: "Ce livre n'est pas cher.", options: ["이 책은 비싸지 않아요.", "저는 잘 몰라요.", "비 오는 날은 싫어요."], reponse: "이 책은 비싸지 않아요." },
    { type: "traduction", sens: "fr-en", question: "Ce n'est pas cher.", reponses: ["안 비싸요. / 비싸지 않아요."] },
    { type: "ordre", question: "Je ne bois pas du tout d'alcool.", mots: ["술을", "전혀", "안", "마셔요."], reponses: ["술을 전혀 안 마셔요."] },
    { type: "dictee", audio: "비 오는 날은 싫어요.", traduction: "Je n'aime pas les jours de pluie.", reponses: ["비 오는 날은 싫어요."] },
  ],
});
