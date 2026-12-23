Cours.lecon("coreen", {
  id: "c1-u03-l02",
  titre: "Les expressions du corps",
  objectifs: ["Comprendre les expressions avec 발, 손, 눈, 입", "Décrire un caractère", "Ne plus traduire mot à mot"],
  vocabulaire: [
    { id: "ko.bari-neolda", en: "발이 넓다", rom: "bari neolda", fr: "connaître beaucoup de monde", note: "« avoir le pied large ».", exemple: { en: "그 사람은 발이 넓어요.", rom: "geu sarameun bari neolbeoyo.", fr: "Cette personne connaît du monde." } },
    { id: "ko.soni-keuda", en: "손이 크다", rom: "soni keuda", fr: "voir grand, être généreux (en cuisine)", exemple: { en: "우리 할머니는 손이 크세요.", rom: "uri halmeonineun soni keuseyo.", fr: "Ma grand-mère cuisine toujours pour dix." } },
    { id: "ko.ibi-mugeopda", en: "입이 무겁다", rom: "ibi mugeopda", fr: "savoir garder un secret", exemple: { en: "걱정 마, 나 입이 무거워.", rom: "geokjeong ma, na ibi mugeowo.", fr: "Ne t'inquiète pas, je sais garder un secret." } },
    { id: "ko.nuni-nopda", en: "눈이 높다", rom: "nuni nopda", fr: "être exigeant", exemple: { en: "제 동생은 눈이 너무 높아요.", rom: "je dongsaengeun nuni neomu nopayo.", fr: "Mon petit frère est trop exigeant." } },
    { id: "ko.gwiga-yalda", en: "귀가 얇다", rom: "gwiga yalda", fr: "se laisser influencer", note: "« avoir l'oreille fine ».", exemple: { en: "저는 귀가 얇아서 자꾸 사요.", rom: "jeoneun gwiga yalbaseo jakku sayo.", fr: "Je me laisse influencer, alors j'achète sans arrêt." } },
    { id: "ko.baega-apeuda", en: "배가 아프다", rom: "baega apeuda", fr: "être jaloux (d'un succès)", note: "Au sens propre : avoir mal au ventre.", exemple: { en: "친구가 합격해서 배가 아파요.", rom: "chinguga hapgyeokaeseo baega apayo.", fr: "Mon ami a réussi et ça me rend jaloux." } },
  ],
  grammaire: `## Du pied à la tête
| Expression | Mot à mot | Sens |
|---|---|---|
| *발이 넓다* | le pied est large | avoir des relations |
| *손이 크다* | la main est grande | être généreux |
| *손이 빠르다* | la main est rapide | travailler vite |
| *입이 무겁다* | la bouche est lourde | être discret |
| *입이 가볍다* | la bouche est légère | tout répéter |
| *눈이 높다* | l'œil est haut | être exigeant |
| *귀가 얇다* | l'oreille est fine | être influençable |
| *간이 크다* | le foie est gros | avoir du cran |

## Toujours : partie du corps + 이 / 가 + adjectif
L'adjectif se conjugue normalement : *발이 넓**은** 사람* (bari neolbeun saram) — quelqu'un qui connaît du monde.

## Avec un verbe
- *손을 씻다* — se laver les mains, mais aussi **se retirer** d'une affaire louche
- *발을 끊다* (bareul kkeunta) — ne plus mettre les pieds quelque part
- *눈을 감아 주다* (nuneul gama juda) — fermer les yeux sur une faute`,
  romanisation: {"간이 크다":"gani keuda","손이 빠르다":"soni ppareuda","눈이 높다":"nuni nopda","발":"bal","제 동생은 눈이 너무 높아요.":"je dongsaengeun nuni neomu nopayo.","내 동생은 눈이 너무 높아요.":"nae dongsaengeun nuni neomu nopayo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 입이 무겁다 »", options: ["savoir garder un secret", "trop manger", "parler lentement"], reponse: "savoir garder un secret" },
    { type: "paires", paires: [["발이 넓다", "connaître beaucoup de monde"], ["손이 크다", "voir grand, être généreux (en cuisine)"], ["입이 무겁다", "savoir garder un secret"], ["눈이 높다", "être exigeant"], ["귀가 얇다", "se laisser influencer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 귀가 얇다 »", options: ["se laisser influencer", "avoir l'ouïe fine", "avoir froid"], reponse: "se laisser influencer" },
    { type: "ordre", question: "Cette personne connaît du monde.", mots: ["그", "사람은", "발이", "넓어요."], reponses: ["그 사람은 발이 넓어요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelqu'un qui a du cran :", options: ["간이 크다", "손이 빠르다", "눈이 높다"], reponse: "간이 크다" },
    { type: "dictee", audio: "우리 할머니는 손이 크세요.", traduction: "Ma grand-mère cuisine toujours pour dix.", reponses: ["우리 할머니는 손이 크세요."] },
    { type: "trous", question: "그 사람은 ___이 넓어요.", indice: "(connaît du monde)", reponses: ["발"] },
    { type: "ecoute", audio: "걱정 마, 나 입이 무거워.", traduction: "Ne t'inquiète pas, je sais garder un secret.", options: ["걱정 마, 나 입이 무거워.", "제 동생은 눈이 너무 높아요.", "저는 귀가 얇아서 자꾸 사요."], reponse: "걱정 마, 나 입이 무거워." },
    { type: "traduction", sens: "fr-en", question: "Mon petit frère est trop exigeant.", reponses: ["제 동생은 눈이 너무 높아요. / 내 동생은 눈이 너무 높아요."] },
    { type: "ordre", question: "Mon ami a réussi et ça me rend jaloux.", mots: ["친구가", "합격해서", "배가", "아파요."], reponses: ["친구가 합격해서 배가 아파요."] },
    { type: "dictee", audio: "저는 귀가 얇아서 자꾸 사요.", traduction: "Je me laisse influencer, alors j'achète sans arrêt.", reponses: ["저는 귀가 얇아서 자꾸 사요."] },
  ],
});
