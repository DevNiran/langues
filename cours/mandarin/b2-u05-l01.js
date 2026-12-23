Cours.lecon("mandarin", {
  id: "b2-u05-l01",
  titre: "尽管, 因此, 与其, 不但",
  objectifs: ["Concéder et opposer", "Exprimer cause et conséquence", "Construire un paragraphe"],
  vocabulaire: [
    { id: "zh.budan-erqie", en: "不但…而且", rom: "búdàn érqiě", fr: "non seulement… mais aussi", exemple: { en: "他不但会说，而且会写。", rom: "tā búdàn huì shuō, érqiě huì xiě.", fr: "Non seulement il sait parler, mais il sait aussi écrire." } },
    { id: "zh.jinguan", en: "尽管", rom: "jǐnguǎn", fr: "bien que", exemple: { en: "尽管很累，他还是来了。", rom: "jǐnguǎn hěn lèi, tā háishi lái le.", fr: "Bien que fatigué, il est quand même venu." } },
    { id: "zh.yinci", en: "因此", rom: "yīncǐ", fr: "c'est pourquoi", exemple: { en: "因此，我们决定推迟会议。", rom: "yīncǐ, wǒmen juédìng tuīchí huìyì.", fr: "C'est pourquoi nous avons décidé de reporter la réunion." } },
    { id: "zh.youyu", en: "由于", rom: "yóuyú", fr: "en raison de", exemple: { en: "由于天气原因，航班取消了。", rom: "yóuyú tiānqì yuányīn, hángbān qǔxiāo le.", fr: "En raison de la météo, le vol a été annulé." } },
    { id: "zh.yuqi-buru", en: "与其…不如", rom: "yǔqí bùrú", fr: "plutôt que… mieux vaut", exemple: { en: "与其等他，不如先走。", rom: "yǔqí děng tā, bùrú xiān zǒu.", fr: "Plutôt que de l'attendre, mieux vaut partir d'abord." } },
    { id: "zh.shenzhi", en: "甚至", rom: "shènzhì", fr: "et même", exemple: { en: "他忙得甚至没时间吃饭。", rom: "tā máng de shènzhì méi shíjiān chīfàn.", fr: "Il est si occupé qu'il n'a même pas le temps de manger." } },
  ],
  grammaire: `## Ajouter
| Oral | Écrit |
|---|---|
| *不但…还* | *不仅…而且* (bùjǐn … érqiě) |
| *还有* | *此外* (cǐwài), *另外* (lìngwài) |

## Cause et conséquence
| Oral | Écrit |
|---|---|
| *因为…所以* | *由于…因此* |
| *怪不得* (guàibude) pas étonnant que | *之所以…是因为* si…, c'est parce que |

*他**之所以**成功，**是因为**努力。* (tā zhī suǒyǐ chénggōng, shì yīnwèi nǔlì) — S'il a réussi, c'est par ses efforts.

## Concéder, opposer
- *尽管 / 虽然 … 但是 / 还是*
- *然而* (rán'ér) — cependant (écrit)
- *反而* (fǎn'ér) — au contraire de ce qu'on attend : *吃了药，**反而**更疼了。* (chī le yào, fǎn'ér gèng téng le)
- *而* (ér) — tandis que : *南方人吃米饭，**而**北方人吃面。*

## Choisir
*与其 A，不如 B* — mieux vaut B ; *宁可 A，也不 B* (nìngkě … yě bù) — plutôt A que B`,
  romanisation: {"而且":"érqiě","还":"hái","也":"yě","由于":"yóuyú","因为":"yīnwèi","与其等他，不如先走。":"yǔqí děng tā, bùrú xiān zǒu.","不但等他，而且先走。":"búdàn děng tā, érqiě xiān zǒu.","尽管等他，还是先走。":"jǐnguǎn děng tā, háishi xiān zǒu.","反而":"fǎn'ér","因此":"yīncǐ","此外":"cǐwài","尽管很累，他还是来了。":"jǐnguǎn hěn lèi, tā háishi lái le.","虽然很累，他还是来了。":"suīrán hěn lèi, tā háishi lái le.","虽然很累，但是他还是来了。":"suīrán hěn lèi, dànshì tā háishi lái le."},
  exercices: [
    { type: "trous", question: "他不但会说，___会写。", indice: "mais aussi", reponses: ["而且 / 还 / 也"] },
    { type: "paires", paires: [["不但…而且", "non seulement… mais aussi"], ["尽管", "bien que"], ["因此", "c'est pourquoi"], ["由于", "en raison de"], ["与其…不如", "plutôt que… mieux vaut"]] },
    { type: "trous", question: "___天气原因，航班取消了。", indice: "en raison de", reponses: ["由于 / 因为"] },
    { type: "ordre", question: "Non seulement il sait parler, mais il sait aussi écrire.", mots: ["他", "不但", "会", "说，", "而且", "会", "写。"], reponses: ["他 不但 会 说， 而且 会 写。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Plutôt que de l'attendre, mieux vaut partir. »", options: ["与其等他，不如先走。", "不但等他，而且先走。", "尽管等他，还是先走。"], reponse: "与其等他，不如先走。" },
    { type: "dictee", audio: "尽管很累，他还是来了。", traduction: "Bien que fatigué, il est quand même venu.", reponses: ["尽管很累，他还是来了。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "吃了药，___更疼了。", options: ["反而", "因此", "此外"], reponse: "反而" },
    { type: "ecoute", audio: "因此，我们决定推迟会议。", traduction: "C'est pourquoi nous avons décidé de reporter la réunion.", options: ["因此，我们决定推迟会议。", "由于天气原因，航班取消了。", "与其等他，不如先走。"], reponse: "因此，我们决定推迟会议。" },
    { type: "traduction", sens: "fr-en", question: "Bien que fatigué, il est quand même venu.", reponses: ["尽管很累，他还是来了。 / 虽然很累，他还是来了。 / 虽然很累，但是他还是来了。"] },
    { type: "ordre", question: "Il est si occupé qu'il n'a même pas le temps de manger.", mots: ["他", "忙", "得", "甚至", "没", "时间", "吃饭。"], reponses: ["他 忙 得 甚至 没 时间 吃饭。"] },
    { type: "dictee", audio: "与其等他，不如先走。", traduction: "Plutôt que de l'attendre, mieux vaut partir d'abord.", reponses: ["与其等他，不如先走。"] },
  ],
});
