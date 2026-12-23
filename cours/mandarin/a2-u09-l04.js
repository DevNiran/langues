Cours.lecon("mandarin", {
  id: "a2-u09-l04",
  titre: "请, 帮, 别 : demander et interdire",
  objectifs: ["Demander un service", "Interdire ou déconseiller", "Répondre à une demande"],
  vocabulaire: [
    { id: "zh.qing-a2-u09-l04", en: "请", rom: "qǐng", fr: "s'il vous plaît / prier de", exemple: { en: "请坐，请喝茶。", rom: "qǐng zuò, qǐng hē chá.", fr: "Asseyez-vous, prenez du thé." } },
    { id: "zh.bang", en: "帮", rom: "bāng", fr: "aider", exemple: { en: "你能帮我一下吗？", rom: "nǐ néng bāng wǒ yíxià ma?", fr: "Peux-tu m'aider un instant ?" } },
    { id: "zh.bie", en: "别", rom: "bié", fr: "ne… pas (ordre)", exemple: { en: "别忘了带钥匙。", rom: "bié wàng le dài yàoshi.", fr: "N'oublie pas de prendre les clés." } },
    { id: "zh.buxu", en: "不许", rom: "bùxǔ", fr: "interdit de", exemple: { en: "这里不许停车。", rom: "zhèlǐ bùxǔ tíngchē.", fr: "Il est interdit de se garer ici." } },
    { id: "zh.buyong-a2-u09-l04", en: "不用", rom: "búyòng", fr: "pas besoin de", exemple: { en: "不用谢，不用客气。", rom: "búyòng xiè, búyòng kèqi.", fr: "De rien, pas de manières." } },
    { id: "zh.mafan-ni", en: "麻烦你", rom: "máfan nǐ", fr: "excusez-moi de vous déranger", exemple: { en: "麻烦你开一下门。", rom: "máfan nǐ kāi yíxià mén.", fr: "Pourriez-vous ouvrir la porte ?" } },
  ],
  grammaire: `## Demander un service
| Forme | Ton |
|---|---|
| *帮我开门。* bāng wǒ kāi mén | direct, entre proches |
| *请帮我开门。* | poli |
| *你能帮我开门**吗**？* | poli, en question |
| ***麻烦你**帮我开一下门。* | très poli |

## Adoucir : 一下
Après le verbe : *等**一下*** (děng yíxià) attends un peu, *看**一下*** (kàn yíxià) jette un œil. Ou on redouble : *看**看*** (kànkan).

## Quatre « ne pas »
| Chinois | Sens |
|---|---|
| *别 / 不要* | ne fais pas |
| *不许* | c'est interdit |
| *不能* bù néng | on ne peut pas |
| *不用* | pas la peine |

*别走**了**。* (bié zǒu le) — Ne pars pas (reste encore).

## Sur les panneaux
*请勿吸烟* (qǐng wù xīyān) — Prière de ne pas fumer. *勿* est l'écrit de *别*.`,
  romanisation: {"帮":"bāng","别":"bié","不要":"bú yào","麻烦你开一下门。":"máfan nǐ kāi yíxià mén.","开门！":"kāi mén!","帮我开门。":"bāng wǒ kāi mén.","这里不许停车。":"zhèlǐ bùxǔ tíngchē.","这里不能停车。":"zhèlǐ bù néng tíngchē.","这儿不许停车。":"zhèr bùxǔ tíngchē."},
  exercices: [
    { type: "trous", question: "你能___我一下吗？", indice: "aider", reponses: ["帮"] },
    { type: "paires", paires: [["请", "s'il vous plaît / prier de"], ["帮", "aider"], ["别", "ne… pas (ordre)"], ["不许", "interdit de"], ["不用", "pas besoin de"]] },
    { type: "trous", question: "___忘了带钥匙。", indice: "ne… pas", reponses: ["别 / 不要"] },
    { type: "ordre", question: "Asseyez-vous, prenez du thé.", mots: ["请", "坐，", "请", "喝", "茶。"], reponses: ["请 坐， 请 喝 茶。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 不用谢 »", options: ["de rien", "ne remercie jamais", "merci beaucoup"], reponse: "de rien" },
    { type: "dictee", audio: "你能帮我一下吗？", traduction: "Peux-tu m'aider un instant ?", reponses: ["你能帮我一下吗？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus poli :", options: ["麻烦你开一下门。", "开门！", "帮我开门。"], reponse: "麻烦你开一下门。" },
    { type: "ecoute", audio: "别忘了带钥匙。", traduction: "N'oublie pas de prendre les clés.", options: ["别忘了带钥匙。", "这里不许停车。", "不用谢，不用客气。"], reponse: "别忘了带钥匙。" },
    { type: "traduction", sens: "fr-en", question: "Il est interdit de se garer ici.", reponses: ["这里不许停车。 / 这里不能停车。 / 这儿不许停车。"] },
    { type: "ordre", question: "Pourriez-vous ouvrir la porte ?", mots: ["麻烦", "你", "开", "一下", "门。"], reponses: ["麻烦 你 开 一下 门。"] },
    { type: "dictee", audio: "不用谢，不用客气。", traduction: "De rien, pas de manières.", reponses: ["不用谢，不用客气。"] },
  ],
});
