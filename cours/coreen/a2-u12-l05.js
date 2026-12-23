Cours.lecon("coreen", {
  id: "a2-u12-l05",
  titre: "빨리, 많이, -게 : la manière et le degré",
  objectifs: ["Dire comment on fait", "Former un adverbe en -게", "Dire trop, assez, presque"],
  vocabulaire: [
    { id: "ko.ppalli", en: "빨리", rom: "ppalli", fr: "vite", exemple: { en: "너무 빨리 말하지 마세요.", rom: "neomu ppalli malhaji maseyo.", fr: "Ne parlez pas trop vite." } },
    { id: "ko.mani", en: "많이", rom: "mani", fr: "beaucoup", exemple: { en: "많이 드세요.", rom: "mani deuseyo.", fr: "Mangez bien (beaucoup)." } },
    { id: "ko.jal", en: "잘", rom: "jal", fr: "bien", exemple: { en: "잘 들리지 않아요.", rom: "jal deulliji anayo.", fr: "Je n'entends pas bien." } },
    { id: "ko.masitge", en: "맛있게", rom: "masitge", fr: "de façon savoureuse", exemple: { en: "맛있게 드세요.", rom: "masitge deuseyo.", fr: "Bon appétit." } },
    { id: "ko.neomu", en: "너무", rom: "neomu", fr: "trop / tellement", exemple: { en: "이 옷은 너무 비싸요.", rom: "i oseun neomu bissayo.", fr: "Ce vêtement est trop cher." } },
    { id: "ko.geoui", en: "거의", rom: "geoui", fr: "presque", exemple: { en: "일이 거의 끝났어요.", rom: "iri geoui kkeunnasseoyo.", fr: "Le travail est presque fini." } },
    { id: "ko.chungbunhi", en: "충분히", rom: "chungbunhi", fr: "suffisamment", exemple: { en: "어제 충분히 잤어요.", rom: "eoje chungbunhi jasseoyo.", fr: "J'ai assez dormi hier." } },
  ],
  grammaire: `## Adjectif → adverbe
| Adjectif | Adverbe |
|---|---|
| *크다* grand | *크**게*** keuge (fort, en grand) |
| *쉽다* facile | *쉽**게*** swipge (facilement) |
| *재미있다* amusant | *재미있**게*** jaemiitge |

Radical + ***-게***. Quelques mots ont une forme propre : *빨리, 많이, 천천히, 조용히*.

## Où le placer ?
Juste **avant** le verbe : *한국어를 **잘** 해요.* (hangugeoreul jal haeyo)

## Le degré
| Mot | Sens |
|---|---|
| *조금 / 좀* | un peu |
| *꽤* kkwae | assez, plutôt |
| *아주 / 정말* | très, vraiment |
| *너무* | trop (et « très » à l'oral) |

## Des vœux en -게
*재미있**게** 노세요!* (jaemiitge noseyo) — Amusez-vous bien !`,
  romanisation: {"너무":"neomu","쉽게":"swipge","쉬워요":"swiwoyo","쉬운":"swiun","맛있게 드세요.":"masitge deuseyo.","맛있어요 드세요.":"masisseoyo deuseyo.","많이 노세요.":"mani noseyo.","거의":"geoui","너무 빨리 말하지 마세요.":"neomu ppalli malhaji maseyo."},
  exercices: [
    { type: "trous", question: "이 옷은 ___ 비싸요.", indice: "trop", reponses: ["너무"] },
    { type: "paires", paires: [["빨리", "vite"], ["많이", "beaucoup"], ["잘", "bien"], ["맛있게", "de façon savoureuse"], ["너무", "trop / tellement"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« facilement »", options: ["쉽게", "쉬워요", "쉬운"], reponse: "쉽게" },
    { type: "ordre", question: "Ne parlez pas trop vite.", mots: ["너무", "빨리", "말하지", "마세요."], reponses: ["너무 빨리 말하지 마세요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avant le repas, on dit", options: ["맛있게 드세요.", "맛있어요 드세요.", "많이 노세요."], reponse: "맛있게 드세요." },
    { type: "dictee", audio: "잘 들리지 않아요.", traduction: "Je n'entends pas bien.", reponses: ["잘 들리지 않아요."] },
    { type: "trous", question: "일이 ___ 끝났어요.", indice: "presque", reponses: ["거의"] },
    { type: "ecoute", audio: "이 옷은 너무 비싸요.", traduction: "Ce vêtement est trop cher.", options: ["이 옷은 너무 비싸요.", "일이 거의 끝났어요.", "어제 충분히 잤어요."], reponse: "이 옷은 너무 비싸요." },
    { type: "traduction", sens: "fr-en", question: "Ne parlez pas trop vite.", reponses: ["너무 빨리 말하지 마세요."] },
    { type: "ordre", question: "J'ai assez dormi hier.", mots: ["어제", "충분히", "잤어요."], reponses: ["어제 충분히 잤어요."] },
    { type: "dictee", audio: "일이 거의 끝났어요.", traduction: "Le travail est presque fini.", reponses: ["일이 거의 끝났어요."] },
  ],
});
