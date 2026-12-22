Cours.lecon("mandarin", {
  id: "a2-u07-l02",
  titre: "Chez le médecin",
  objectifs: ["Dire où l'on a mal", "Décrire ses symptômes", "Comprendre une ordonnance"],
  vocabulaire: [
    { id: "zh.teng", en: "疼", rom: "téng", fr: "avoir mal", note: "Au Sud : 痛 (tòng).", exemple: { en: "我肚子疼。", rom: "wǒ dùzi téng.", fr: "J'ai mal au ventre." } },
    { id: "zh.fashao", en: "发烧", rom: "fāshāo", fr: "avoir de la fièvre", exemple: { en: "他发烧了，三十九度。", rom: "tā fāshāo le, sānshíjiǔ dù.", fr: "Il a de la fièvre, 39." } },
    { id: "zh.ganmao", en: "感冒", rom: "gǎnmào", fr: "être enrhumé", exemple: { en: "我好像感冒了。", rom: "wǒ hǎoxiàng gǎnmào le.", fr: "Je crois que j'ai un rhume." } },
    { id: "zh.yao-a2-u07-l02", en: "药", rom: "yào", fr: "médicament", note: "On « mange » (吃) un médicament.", exemple: { en: "这个药一天吃三次。", rom: "zhège yào yì tiān chī sān cì.", fr: "Ce médicament se prend trois fois par jour." } },
    { id: "zh.yiyuan", en: "医院", rom: "yīyuàn", fr: "hôpital", exemple: { en: "我要去医院。", rom: "wǒ yào qù yīyuàn.", fr: "Je dois aller à l'hôpital." } },
    { id: "zh.shufu", en: "舒服", rom: "shūfu", fr: "à l'aise / bien", exemple: { en: "我不舒服，想休息。", rom: "wǒ bù shūfu, xiǎng xiūxi.", fr: "Je ne me sens pas bien, je voudrais me reposer." } },
  ],
  grammaire: `## J'ai mal à… : partie + 疼
| | |
|---|---|
| *头* tóu | tête |
| *肚子* dùzi | ventre |
| *牙* yá | dent |
| *嗓子* sǎngzi | gorge |
| *腿* tuǐ | jambe |
| *背* bèi | dos |

*我**头疼**。* (wǒ tóu téng)

## Symptômes
*咳嗽* (késou) tousser, *拉肚子* (lā dùzi) diarrhée, *头晕* (tóuyūn) vertige, *过敏* (guòmǐn) allergie

## Combien de fois ? après le verbe
*一天吃**三次*** (sān cì) — trois fois par jour ; *每次**两片*** (měi cì liǎng piàn) — deux comprimés à chaque fois ; *饭后* (fàn hòu) — après le repas

## Souhaiter
*多喝热水。* (duō hē rè shuǐ) — « Bois beaucoup d'eau chaude » : le conseil universel ! *早日康复！* (zǎorì kāngfù) — Bon rétablissement !

Ambulance : **120**.`,
  romanisation: {"疼":"téng","痛":"tòng","吃药":"chī yào","喝药片":"hē yàopiàn","做药":"zuò yào","我不舒服。":"wǒ bù shūfu","我有点儿不舒服。":"wǒ yǒudiǎnr bù shūfu","我觉得不舒服。":"wǒ juéde bù shūfu","我要去医院。":"wǒ yào qù yīyuàn","我得去医院。":"wǒ děi qù yīyuàn"},
  exercices: [
    { type: "trous", question: "我头___。", indice: "mal", reponses: ["疼 / 痛"] },
    { type: "paires", paires: [["疼", "avoir mal"], ["发烧", "avoir de la fièvre"], ["感冒", "être enrhumé"], ["药", "médicament"], ["医院", "hôpital"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« prendre un médicament »", options: ["吃药", "喝药片", "做药"], reponse: "吃药" },
    { type: "ordre", question: "J'ai mal au ventre.", mots: ["我", "肚子", "疼。"], reponses: ["我 肚子 疼。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 一天三次 »", options: ["trois fois par jour", "un jour sur trois", "pendant trois jours"], reponse: "trois fois par jour" },
    { type: "dictee", audio: "他发烧了，三十九度。", traduction: "Il a de la fièvre, 39.", reponses: ["他发烧了，三十九度。"] },
    { type: "traduction", sens: "fr-en", question: "Je ne me sens pas bien.", reponses: ["我不舒服。 / 我有点儿不舒服。 / 我觉得不舒服。"] },
    { type: "ecoute", audio: "我好像感冒了。", traduction: "Je crois que j'ai un rhume.", options: ["我好像感冒了。", "这个药一天吃三次。", "我要去医院。"], reponse: "我好像感冒了。" },
    { type: "traduction", sens: "fr-en", question: "Je dois aller à l'hôpital.", reponses: ["我要去医院。 / 我得去医院。"] },
    { type: "ordre", question: "Je ne me sens pas bien, je voudrais me reposer.", mots: ["我", "不舒服，", "想", "休息。"], reponses: ["我 不舒服， 想 休息。"] },
    { type: "dictee", audio: "我要去医院。", traduction: "Je dois aller à l'hôpital.", reponses: ["我要去医院。"] },
  ],
});
