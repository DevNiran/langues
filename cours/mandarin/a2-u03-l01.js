Cours.lecon("mandarin", {
  id: "a2-u03-l01",
  titre: "说得很好",
  objectifs: ["Dire comment on fait une chose", "Placer l'objet", "Poser la question"],
  vocabulaire: [
    { id: "zh.de-a2-u03-l01", en: "得", rom: "de", fr: "(relie le verbe à sa manière)", exemple: { en: "他跑得很快。", rom: "tā pǎo de hěn kuài.", fr: "Il court vite." } },
    { id: "zh.shuo-de-hen-hao", en: "说得很好", rom: "shuō de hěn hǎo", fr: "parler très bien", exemple: { en: "你中文说得很好！", rom: "nǐ Zhōngwén shuō de hěn hǎo!", fr: "Tu parles très bien chinois !" } },
    { id: "zh.shuijiao", en: "睡觉", rom: "shuìjiào", fr: "dormir", exemple: { en: "我昨晚睡得不好。", rom: "wǒ zuówǎn shuì de bù hǎo.", fr: "J'ai mal dormi cette nuit." } },
    { id: "zh.zao", en: "早", rom: "zǎo", fr: "tôt", exemple: { en: "你今天来得真早。", rom: "nǐ jīntiān lái de zhēn zǎo.", fr: "Tu es venu vraiment tôt aujourd'hui." } },
    { id: "zh.changge", en: "唱歌", rom: "chànggē", fr: "chanter", exemple: { en: "她唱歌唱得怎么样？", rom: "tā chànggē chàng de zěnmeyàng?", fr: "Elle chante comment ?" } },
    { id: "zh.nali-nali", en: "哪里哪里", rom: "nǎlǐ nǎlǐ", fr: "mais non, mais non (modestie)", exemple: { en: "哪里哪里，还差得远呢。", rom: "nǎlǐ nǎlǐ, hái chà de yuǎn ne.", fr: "Mais non, j'en suis encore loin." } },
  ],
  grammaire: `## Verbe + 得 + comment
*他说**得**很快。* (tā shuō de hěn kuài) — Il parle vite.

| | |
|---|---|
| affirmatif | *说得**很**好* |
| négatif | *说得**不**好* |
| question | *说得**好不好**？ / 说得**怎么样**？* |

## Avec un objet : deux solutions
1. répéter le verbe : *他**说**中文**说**得很好。*
2. avancer l'objet : *他**中文**说得很好。*

*说中文得很好* ✘

## Trois « de », une seule prononciation
| | Rôle | Exemple |
|---|---|---|
| *的* | devant un **nom** | *我**的**书* |
| *得* | **après** un verbe | *跑**得**快* |
| *地* | **devant** un verbe | *慢慢**地**走* marcher lentement |

## Répondre à un compliment
La modestie : *哪里哪里*, ou plus moderne : *谢谢，过奖了。* (guòjiǎng le)`,
  romanisation: {"得":"de","不":"bù","你中文说得很好。":"nǐ Zhōngwén shuō de hěn hǎo","你说中文得很好。":"nǐ shuō Zhōngwén de hěn hǎo","你说很好中文。":"nǐ shuō hěn hǎo Zhōngwén","他跑得很快。":"tā pǎo de hěn kuài","他跑得快。":"tā pǎo de kuài"},
  exercices: [
    { type: "trous", question: "他跑___很快。", indice: "(manière)", reponses: ["得"] },
    { type: "paires", paires: [["得", "(relie le verbe à sa manière)"], ["说得很好", "parler très bien"], ["睡觉", "dormir"], ["早", "tôt"], ["唱歌", "chanter"]] },
    { type: "trous", question: "我睡得___好。", indice: "pas", reponses: ["不"] },
    { type: "ordre", question: "Il court vite.", mots: ["他", "跑得", "很快。"], reponses: ["他 跑得 很快。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu parles bien chinois. »", options: ["你中文说得很好。", "你说中文得很好。", "你说很好中文。"], reponse: "你中文说得很好。" },
    { type: "dictee", audio: "你中文说得很好！", traduction: "Tu parles très bien chinois !", reponses: ["你中文说得很好！"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le « de » de « 我的书 »", options: ["的", "得", "地"], reponse: "的" },
    { type: "ecoute", audio: "我昨晚睡得不好。", traduction: "J'ai mal dormi cette nuit.", options: ["我昨晚睡得不好。", "你今天来得真早。", "她唱歌唱得怎么样？"], reponse: "我昨晚睡得不好。" },
    { type: "traduction", sens: "fr-en", question: "Il court vite.", reponses: ["他跑得很快。 / 他跑得快。"] },
    { type: "ordre", question: "Mais non, j'en suis encore loin.", mots: ["哪里哪里，", "还", "差得远呢。"], reponses: ["哪里哪里， 还 差得远呢。"] },
    { type: "dictee", audio: "她唱歌唱得怎么样？", traduction: "Elle chante comment ?", reponses: ["她唱歌唱得怎么样？"] },
  ],
});
