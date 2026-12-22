Cours.lecon("anglais", {
  id: "b2-u03-l01",
  titre: "You should have told me : les modaux au passé",
  objectifs: ["Reprocher et regretter", "Déduire ce qui s'est passé", "Dire que ce n'était pas la peine"],
  vocabulaire: [
    { id: "en.should-have", en: "should have", fr: "aurais dû", exemple: { en: "You should have told me.", fr: "Tu aurais dû me le dire." } },
    { id: "en.shouldn-t-have", en: "shouldn't have", fr: "n'aurais pas dû", exemple: { en: "I shouldn't have eaten so much.", fr: "Je n'aurais pas dû manger autant." } },
    { id: "en.must-have", en: "must have", fr: "a dû (déduction)", exemple: { en: "She must have forgotten.", fr: "Elle a dû oublier." } },
    { id: "en.can-t-have", en: "can't have", fr: "n'a pas pu", exemple: { en: "He can't have done that.", fr: "Il n'a pas pu faire ça." } },
    { id: "en.might-have-b2-u03-l01", en: "might have", fr: "a peut-être", exemple: { en: "They might have got lost.", fr: "Ils se sont peut-être perdus." } },
    { id: "en.needn-t-have", en: "needn't have", fr: "ce n'était pas la peine de", exemple: { en: "You needn't have brought a gift.", fr: "Ce n'était pas la peine d'apporter un cadeau." } },
    { id: "en.blame", en: "blame", fr: "reprocher / en vouloir à", exemple: { en: "Don't blame me for this.", fr: "Ne me le reproche pas." } },
    { id: "en.warn-b2-u03-l01", en: "warn", fr: "prévenir", exemple: { en: "You should have warned us.", fr: "Tu aurais dû nous prévenir." } },
  ],
  grammaire: `## Modal + have + participe passé
| Forme | Sens |
|---|---|
| *should have done* | aurait dû faire (reproche) |
| *could have done* | aurait pu faire (possibilité manquée) |
| *must have done* | a sûrement fait (déduction) |
| *might have done* | a peut-être fait |
| *can't have done* | n'a pas pu faire (impossible) |
| *needn't have done* | a fait pour rien |

## « A dû » : deux sens
- déduction : *He **must have left**.* — Il a dû partir (sûrement).
- obligation : *He **had to leave**.* — Il a dû partir (obligé).

## Needn't have ou didn't need to
- *You **needn't have cooked**.* — Tu as cuisiné, pour rien.
- *I **didn't need to cook**.* — Ce n'était pas nécessaire (donc sans doute pas fait).

## À l'oral
*should've*, *must've*, *could've* : écoutez bien le petit « v ».`,
  exercices: [
    { type: "trous", question: "You ___ have told me! (reproche)", indice: "aurais dû", reponses: ["should"] },
    { type: "paires", paires: [["should have", "aurais dû"], ["shouldn't have", "n'aurais pas dû"], ["must have", "a dû (déduction)"], ["can't have", "n'a pas pu"], ["might have", "a peut-être"]] },
    { type: "trous", question: "She isn't here. She ___ have forgotten. (presque sûr)", indice: "a dû", reponses: ["must"] },
    { type: "ordre", question: "Tu aurais dû me le dire.", mots: ["You", "should", "have", "told", "me."], reponses: ["You should have told me."] },
    { type: "trous", question: "They might have ___ (get) lost.", indice: "se perdre", reponses: ["got / gotten"] },
    { type: "dictee", audio: "I shouldn't have eaten so much.", traduction: "Je n'aurais pas dû manger autant.", reponses: ["I shouldn't have eaten so much. / I should not have eaten so much."] },
    { type: "traduction", sens: "fr-en", question: "Je n'aurais pas dû dire ça.", reponses: ["I shouldn't have said that. / I should not have said that."] },
    { type: "ecoute", audio: "She must have forgotten.", traduction: "Elle a dû oublier.", options: ["She must have forgotten.", "He can't have done that.", "They might have got lost."], reponse: "She must have forgotten." },
    { type: "traduction", sens: "fr-en", question: "Elle a dû oublier. (déduction)", reponses: ["She must have forgotten."] },
    { type: "ordre", question: "Tu aurais dû nous prévenir.", mots: ["You", "should", "have", "warned", "us."], reponses: ["You should have warned us."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il a dû partir, on l'a obligé. »", options: ["He had to leave.", "He must have left.", "He should have left."], reponse: "He had to leave." },
    { type: "dictee", audio: "Don't blame me for this.", traduction: "Ne me le reproche pas.", reponses: ["Don't blame me for this. / Do not blame me for this."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Tu es venu, mais ce n’était pas la peine :", options: ["You needn't have come.", "You didn't come.", "You can't have come."], reponse: "You needn't have come." },
  ],
});
