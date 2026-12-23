Cours.lecon("japonais", {
  id: "c1-u06-l01",
  titre: "Rédiger un essai (小論文)",
  objectifs: ["Structurer une argumentation", "Nuancer sans s'affaiblir", "Choisir le mot écrit"],
  vocabulaire: [
    { id: "ja.tashika-ni", en: "確かに", rom: "tashika ni", fr: "certes", exemple: { en: "確かに便利だが、危険もある。", rom: "tashika ni benri da ga, kiken mo aru.", fr: "Certes, c'est pratique, mais il y a aussi des dangers." } },
    { id: "ja.eikyo-o-ataeru", en: "影響を与える", rom: "eikyō o ataeru", fr: "influencer", exemple: { en: "親は子に影響を与える。", rom: "oya wa ko ni eikyō o ataeru.", fr: "Les parents influencent leurs enfants." } },
    { id: "ja.to-kangaerareru", en: "と考えられる", rom: "to kangaerareru", fr: "on peut penser que", exemple: { en: "原因は三つあると考えられる。", rom: "gen'in wa mittsu aru to kangaerareru.", fr: "On peut penser qu'il y a trois causes." } },
    { id: "ja.to-wa-kagiranai", en: "とは限らない", rom: "to wa kagiranai", fr: "pas forcément", exemple: { en: "高いものがいいとは限らない。", rom: "takai mono ga ii to wa kagiranai.", fr: "Ce qui est cher n'est pas forcément bon." } },
    { id: "ja.ijo-no-koto-kara", en: "以上のことから", rom: "ijō no koto kara", fr: "de ce qui précède", exemple: { en: "以上のことから賛成である。", rom: "ijō no koto kara sansei de aru.", fr: "Au vu de ce qui précède, je suis favorable." } },
    { id: "ja.noberu", en: "述べる", rom: "noberu", fr: "exposer, énoncer", exemple: { en: "以下に理由を述べる。", rom: "ika ni riyū o noberu.", fr: "J'expose mes raisons ci-dessous." } },
  ],
  grammaire: `## Le plan
1. **序論** (joron) : *近年、〜が問題となっている。* (kinnen … ga mondai to natte iru) — Ces dernières années, … pose problème.
2. **本論** (honron) : *第一に* (dai-ichi ni)…, *第二に*…
3. **譲歩** (jōho) concession : *確かに〜。しかし〜。*
4. **結論** (ketsuron) : *以上のことから、〜と考える。*

## Nuancer
| Forme | Sens |
|---|---|
| *〜と言えるだろう* (to ieru darō) | on peut sans doute dire que |
| *〜とは限らない* | pas forcément |
| *〜わけではない* | cela ne veut pas dire que |
| *〜ざるを得ない* (zaru o enai) | on est obligé de |
| *〜にほかならない* (ni hoka naranai) | n'est rien d'autre que |

## Le mot écrit
| Oral | Écrit |
|---|---|
| *とても, すごく* | *非常に* (hijō ni), *極めて* (kiwamete) |
| *だんだん* | *次第に* (shidai ni) |
| *いっぱい* | *多数* (tasū) |
| *やっぱり* | *やはり* |
| *〜じゃない* | *〜ではない* |
| *〜てる* | *〜ている* |
| *食べて、飲んで* | *食**べ**、飲**み*** (sans て) |

On écrit en **である** ou en **だ**, sans jamais mélanger avec *です・ます*.`,
  romanisation: {"確かに":"tashika ni","第一に":"dai-ichi ni","以上のことから":"ijō no koto kara","限らない":"kagiranai","非常に":"hijō ni","いっぱい":"ippai","やっぱり":"yappari","親は子に影響を与える。":"oya wa ko ni eikyō o ataeru.","親は子供に影響を与える。":"oya wa kodomo ni eikyō o ataeru.","親は子供に影響を与えます。":"oya wa kodomo ni eikyō o ataemasu."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour concéder un point :", options: ["確かに", "第一に", "以上のことから"], reponse: "確かに" },
    { type: "paires", paires: [["確かに", "certes"], ["影響を与える", "influencer"], ["と考えられる", "on peut penser que"], ["とは限らない", "pas forcément"], ["以上のことから", "de ce qui précède"]] },
    { type: "trous", question: "高いものがいいとは___。", indice: "pas forcément", reponses: ["限らない"] },
    { type: "ordre", question: "Certes, c'est pratique, mais il y a aussi des dangers.", mots: ["確かに", "便利", "だ", "が、", "危険", "も", "ある。"], reponses: ["確かに 便利 だ が、 危険 も ある。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Version écrite de すごく :", options: ["非常に", "いっぱい", "やっぱり"], reponse: "非常に" },
    { type: "dictee", audio: "親は子に影響を与える。", traduction: "Les parents influencent leurs enfants.", reponses: ["親は子に影響を与える。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 認めざるを得ない »", options: ["On est obligé de l'admettre.", "On ne peut pas l'admettre.", "On n'a pas voulu l'admettre."], reponse: "On est obligé de l'admettre." },
    { type: "ecoute", audio: "原因は三つあると考えられる。", traduction: "On peut penser qu'il y a trois causes.", options: ["原因は三つあると考えられる。", "高いものがいいとは限らない。", "以上のことから賛成である。"], reponse: "原因は三つあると考えられる。" },
    { type: "traduction", sens: "fr-en", question: "Les parents influencent leurs enfants.", reponses: ["親は子に影響を与える。 / 親は子供に影響を与える。 / 親は子供に影響を与えます。"] },
    { type: "ordre", question: "J'expose mes raisons ci-dessous.", mots: ["以下", "に", "理由", "を", "述べる。"], reponses: ["以下 に 理由 を 述べる。"] },
    { type: "dictee", audio: "以上のことから賛成である。", traduction: "Au vu de ce qui précède, je suis favorable.", reponses: ["以上のことから賛成である。"] },
  ],
});
