Cours.lecon("mandarin", {
  id: "a1-u05-l01",
  titre: "Ma famille",
  objectifs: ["Nommer sa famille", "Présenter ses proches", "Distinguer aînés et cadets"],
  vocabulaire: [
    { id: "zh.jia", en: "家", rom: "jiā", fr: "famille / maison", exemple: { en: "你家有几口人？", rom: "nǐ jiā yǒu jǐ kǒu rén?", fr: "Combien êtes-vous dans ta famille ?" } },
    { id: "zh.baba", en: "爸爸", rom: "bàba", fr: "papa", exemple: { en: "我爸爸是医生。", rom: "wǒ bàba shì yīshēng.", fr: "Mon père est médecin." } },
    { id: "zh.gege", en: "哥哥", rom: "gēge", fr: "grand frère", exemple: { en: "我哥哥比我高。", rom: "wǒ gēge bǐ wǒ gāo.", fr: "Mon grand frère est plus grand que moi." } },
    { id: "zh.meimei", en: "妹妹", rom: "mèimei", fr: "petite sœur", exemple: { en: "我妹妹八岁。", rom: "wǒ mèimei bā suì.", fr: "Ma petite sœur a huit ans." } },
    { id: "zh.haizi", en: "孩子", rom: "háizi", fr: "enfant", exemple: { en: "他们没有孩子。", rom: "tāmen méiyǒu háizi.", fr: "Ils n'ont pas d'enfant." } },
    { id: "zh.jiehun", en: "结婚", rom: "jiéhūn", fr: "se marier", exemple: { en: "你结婚了吗？", rom: "nǐ jiéhūn le ma?", fr: "Es-tu marié(e) ?" } },
  ],
  grammaire: `## Aîné ou cadet ? Le mot change
| | plus âgé | plus jeune |
|---|---|---|
| frère | *哥哥* gēge | *弟弟* dìdi |
| sœur | *姐姐* jiějie | *妹妹* mèimei |

## Père ou mère ?
| | côté du père | côté de la mère |
|---|---|---|
| grand-père | *爷爷* yéye | *外公 / 姥爷* wàigōng / lǎoye |
| grand-mère | *奶奶* nǎinai | *外婆 / 姥姥* wàipó / lǎolao |

## Mari et femme
*丈夫* (zhàngfu) mari, *妻子* (qīzi) épouse. À l'oral : *老公* (lǎogōng), *老婆* (lǎopo).

## On omet 的 avec les proches
*我**爸爸*** plutôt que *我的爸爸*.

## Appeler les gens
*叔叔* (shūshu, oncle) et *阿姨* (āyí, tante) s'emploient pour tout adulte de l'âge des parents.`,
  romanisation: {"弟弟":"dìdi","哥哥":"gēge","妹妹":"mèimei","外婆":"wàipó","奶奶":"nǎinai","阿姨":"āyí","口":"kǒu","我爸爸是医生。":"wǒ bàba shì yīshēng","我的爸爸是医生。":"wǒ de bàba shì yīshēng","你结婚了吗？":"nǐ jiéhūn le ma"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« petit frère »", options: ["弟弟", "哥哥", "妹妹"], reponse: "弟弟" },
    { type: "paires", paires: [["家", "famille / maison"], ["爸爸", "papa"], ["哥哥", "grand frère"], ["妹妹", "petite sœur"], ["孩子", "enfant"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "mère de la mère", options: ["外婆", "奶奶", "阿姨"], reponse: "外婆" },
    { type: "ordre", question: "Combien êtes-vous dans ta famille ?", mots: ["你家", "有", "几口人？"], reponses: ["你家 有 几口人？"] },
    { type: "trous", question: "你家有几___人？", indice: "(personnes de la famille)", reponses: ["口"] },
    { type: "dictee", audio: "我爸爸是医生。", traduction: "Mon père est médecin.", reponses: ["我爸爸是医生。"] },
    { type: "traduction", sens: "fr-en", question: "Mon père est médecin.", reponses: ["我爸爸是医生。 / 我的爸爸是医生。"] },
    { type: "ecoute", audio: "我哥哥比我高。", traduction: "Mon grand frère est plus grand que moi.", options: ["我哥哥比我高。", "我妹妹八岁。", "他们没有孩子。"], reponse: "我哥哥比我高。" },
    { type: "traduction", sens: "en-fr", question: "你结婚了吗？", reponses: ["Es-tu marié ? / Es-tu mariée ? / Tu es marié ?"] },
    { type: "ordre", question: "Ils n'ont pas d'enfant.", mots: ["他们", "没有", "孩子。"], reponses: ["他们 没有 孩子。"] },
    { type: "dictee", audio: "我妹妹八岁。", traduction: "Ma petite sœur a huit ans.", reponses: ["我妹妹八岁。"] },
  ],
});
