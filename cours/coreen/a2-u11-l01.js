Cours.lecon("coreen", {
  id: "a2-u11-l01",
  titre: "제, 내, 거 : à qui est-ce ?",
  objectifs: ["Dire mon, ton, son", "Dire « le mien, le tien »", "Demander à qui c'est"],
  vocabulaire: [
    { id: "ko.je", en: "제", rom: "je", fr: "mon, ma, mes (poli)", exemple: { en: "이건 제 가방이에요.", rom: "igeon je gabangieyo.", fr: "C'est mon sac." } },
    { id: "ko.nae", en: "내", rom: "nae", fr: "mon, ma, mes (familier)", exemple: { en: "내 친구를 소개할게.", rom: "nae chingureul sogaehalge.", fr: "Je te présente mon ami." } },
    { id: "ko.je-geo", en: "제 거", rom: "je geo", fr: "le mien (poli)", exemple: { en: "저 우산은 제 거예요.", rom: "jeo usaneun je geoyeyo.", fr: "Ce parapluie là-bas est à moi." } },
    { id: "ko.nugu-geo", en: "누구 거", rom: "nugu geo", fr: "à qui", exemple: { en: "이 안경은 누구 거예요?", rom: "i angyeongeun nugu geoyeyo?", fr: "À qui sont ces lunettes ?" } },
    { id: "ko.uri-a2-u11-l01", en: "우리", rom: "uri", fr: "notre / mon (famille, maison)", exemple: { en: "우리 엄마는 요리를 잘해요.", rom: "uri eommaneun yorireul jalhaeyo.", fr: "Ma mère cuisine bien." } },
    { id: "ko.ui", en: "의", rom: "ui", fr: "de (écrit)", note: "Se prononce souvent « e ».", exemple: { en: "한국의 가을은 아름다워요.", rom: "hangugui gaeureun areumdawoyo.", fr: "L'automne de la Corée est beau." } },
  ],
  grammaire: `## Mon, ton, son
| Français | Poli | Familier |
|---|---|---|
| mon | *제* | *내* |
| ton | (nom +) *씨* | *네* (dit *니* ni) |
| son | *그 사람* geu saram | *걔* gyae |
| notre | *저희* jeohui | *우리* |

Pas de « votre » simple : on dit le nom ou le titre — *선생님 책* (seonsaengnim chaek) votre livre, professeur.

## Un nom devant un autre, et c'est tout
*민수 가방* (minsu gabang) — le sac de Minsu. *의* reste à l'écrit.

## Le mien : 거
*제 **거*** le mien, *민수 **거*** celui de Minsu, *누구 **거**?* à qui ?

## « Notre » mère
Pour la famille, la maison, l'école, le pays, on dit *우리* même quand on est seul : ***우리** 집* (uri jip) chez moi.`,
  romanisation: {"제":"je","누구":"nugu","민수 가방":"minsu gabang","가방 민수":"gabang minsu","가방의 민수":"gabangui minsu","저 우산은 제 거예요.":"jeo usaneun je geoyeyo.","저 우산은 내 거예요.":"jeo usaneun nae geoyeyo.","저 우산은 제 것이에요.":"jeo usaneun je geosieyo."},
  exercices: [
    { type: "trous", question: "이건 ___ 가방이에요.", indice: "mon (poli)", reponses: ["제"] },
    { type: "paires", paires: [["제", "mon, ma, mes (poli)"], ["내", "mon, ma, mes (familier)"], ["제 거", "le mien (poli)"], ["누구 거", "à qui"], ["우리", "notre / mon (famille, maison)"]] },
    { type: "trous", question: "이 안경은 ___ 거예요?", indice: "à qui", reponses: ["누구"] },
    { type: "ordre", question: "C'est mon sac.", mots: ["이건", "제", "가방이에요."], reponses: ["이건 제 가방이에요."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 우리 집 », dit par quelqu'un qui vit seul", options: ["chez moi", "votre maison", "la maison d'à côté"], reponse: "chez moi" },
    { type: "dictee", audio: "내 친구를 소개할게.", traduction: "Je te présente mon ami.", reponses: ["내 친구를 소개할게."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le sac de Minsu »", options: ["민수 가방", "가방 민수", "가방의 민수"], reponse: "민수 가방" },
    { type: "ecoute", audio: "저 우산은 제 거예요.", traduction: "Ce parapluie là-bas est à moi.", options: ["저 우산은 제 거예요.", "이 안경은 누구 거예요?", "우리 엄마는 요리를 잘해요."], reponse: "저 우산은 제 거예요." },
    { type: "traduction", sens: "fr-en", question: "Ce parapluie là-bas est à moi.", reponses: ["저 우산은 제 거예요. / 저 우산은 내 거예요. / 저 우산은 제 것이에요."] },
    { type: "ordre", question: "L'automne de la Corée est beau.", mots: ["한국의", "가을은", "아름다워요."], reponses: ["한국의 가을은 아름다워요."] },
    { type: "dictee", audio: "우리 엄마는 요리를 잘해요.", traduction: "Ma mère cuisine bien.", reponses: ["우리 엄마는 요리를 잘해요."] },
  ],
});
