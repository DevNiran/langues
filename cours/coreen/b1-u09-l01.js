Cours.lecon("coreen", {
  id: "b1-u09-l01",
  titre: "것 같아요, 지도 몰라요",
  objectifs: ["Faire une supposition", "Donner son avis avec douceur", "Exprimer un doute"],
  vocabulaire: [
    { id: "ko.ol-geot-gatayo", en: "올 것 같아요", rom: "ol geot gatayo", fr: "on dirait qu'(il) va pleuvoir, venir", exemple: { en: "비가 올 것 같아요.", rom: "biga ol geot gatayo.", fr: "On dirait qu'il va pleuvoir." } },
    { id: "ko.on-geot-gatayo", en: "온 것 같아요", rom: "on geot gatayo", fr: "on dirait qu'(il) est venu", exemple: { en: "누가 온 것 같아요.", rom: "nuga on geot gatayo.", fr: "On dirait que quelqu'un est arrivé." } },
    { id: "ko.joeun-geot-gatayo", en: "좋은 것 같아요", rom: "joeun geot gatayo", fr: "je trouve ça bien", exemple: { en: "이 식당이 더 좋은 것 같아요.", rom: "i sikdangi deo joeun geot gatayo.", fr: "Je trouve ce restaurant mieux." } },
    { id: "ko.neujeuljido-mollayo", en: "늦을지도 몰라요", rom: "neujeuljido mollayo", fr: "(il) sera peut-être en retard", exemple: { en: "길이 막혀서 늦을지도 몰라요.", rom: "giri makyeoseo neujeuljido mollayo.", fr: "Il y a des bouchons, je serai peut-être en retard." } },
    { id: "ko.pigonhagesseoyo", en: "피곤하겠어요", rom: "pigonhagesseoyo", fr: "(vous) devez être fatigué", exemple: { en: "일이 많아서 피곤하겠어요.", rom: "iri manaseo pigonhagesseoyo.", fr: "Avec tout ce travail, vous devez être fatigué." } },
    { id: "ko.ama", en: "아마", rom: "ama", fr: "sans doute", exemple: { en: "아마 집에 있을 거예요.", rom: "ama jibe isseul geoyeyo.", fr: "Il est sans doute chez lui." } },
  ],
  grammaire: `## -것 같다 : il me semble que
| Temps | Verbe (가다) | Adjectif (좋다) |
|---|---|---|
| passé | *간 것 같아요* | *좋았던 것 같아요* |
| présent | *가는 것 같아요* | *좋은 것 같아요* |
| futur | *갈 것 같아요* | *좋을 것 같아요* |

C'est aussi la façon **douce** de donner son avis : *맛있는 것 같아요* plutôt que *맛있어요*.

## Du plus sûr au moins sûr
1. *올 **거예요*** — il viendra (sans doute)
2. *오**겠**어요* — ça va venir, je le vois
3. *올 **것 같아요*** — on dirait qu'il viendra
4. *올**지도 몰라요*** — il viendra peut-être
5. *올**지 안 올지 모르겠어요*** — je ne sais pas s'il viendra ou non

## -겠- : se mettre à la place de l'autre
*맛있**겠**다!* (masitgetda) — Ça a l'air bon ! *힘들**겠**어요.* (himdeulgesseoyo) — Ça doit être dur.

## Je ne sais pas si…
*어디 있**는지** 몰라요.* (eodi inneunji mollayo) — Je ne sais pas où c'est. *갈 수 있**을지** 모르겠어요.* (gal su isseulji moreugesseoyo) — Je ne sais pas si je pourrai y aller.`,
  romanisation: {"같아요":"gatayo","몰라요":"mollayo","모르겠어요":"moreugesseoyo","맛있겠다!":"masitgetda!","맛있었다!":"masisseotda!","맛있을지도 몰라!":"masisseuljido molla!","누가 온 것 같아요.":"nuga on geot gatayo.","누군가 온 것 같아요.":"nugunga on geot gatayo.","어디 있는지 몰라요.":"eodi inneunji mollayo.","어디 있어서 몰라요.":"eodi isseoseo mollayo.","어디 있으면 몰라요.":"eodi isseumyeon mollayo."},
  exercices: [
    { type: "trous", question: "비가 올 것 ___.", indice: "on dirait", reponses: ["같아요"] },
    { type: "paires", paires: [["올 것 같아요", "on dirait qu'(il) va pleuvoir, venir"], ["온 것 같아요", "on dirait qu'(il) est venu"], ["좋은 것 같아요", "je trouve ça bien"], ["늦을지도 몰라요", "(il) sera peut-être en retard"], ["피곤하겠어요", "(vous) devez être fatigué"]] },
    { type: "trous", question: "늦을지도 ___.", indice: "peut-être", reponses: ["몰라요 / 모르겠어요"] },
    { type: "ordre", question: "On dirait qu'il va pleuvoir.", mots: ["비가", "올", "것", "같아요."], reponses: ["비가 올 것 같아요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous voyez un plat appétissant :", options: ["맛있겠다!", "맛있었다!", "맛있을지도 몰라!"], reponse: "맛있겠다!" },
    { type: "dictee", audio: "누가 온 것 같아요.", traduction: "On dirait que quelqu'un est arrivé.", reponses: ["누가 온 것 같아요."] },
    { type: "traduction", sens: "fr-en", question: "On dirait que quelqu'un est arrivé.", reponses: ["누가 온 것 같아요. / 누군가 온 것 같아요."] },
    { type: "ecoute", audio: "이 식당이 더 좋은 것 같아요.", traduction: "Je trouve ce restaurant mieux.", options: ["이 식당이 더 좋은 것 같아요.", "길이 막혀서 늦을지도 몰라요.", "일이 많아서 피곤하겠어요."], reponse: "이 식당이 더 좋은 것 같아요." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne sais pas où c'est. »", options: ["어디 있는지 몰라요.", "어디 있어서 몰라요.", "어디 있으면 몰라요."], reponse: "어디 있는지 몰라요." },
    { type: "ordre", question: "Il est sans doute chez lui.", mots: ["아마", "집에", "있을", "거예요."], reponses: ["아마 집에 있을 거예요."] },
    { type: "dictee", audio: "일이 많아서 피곤하겠어요.", traduction: "Avec tout ce travail, vous devez être fatigué.", reponses: ["일이 많아서 피곤하겠어요."] },
  ],
});
