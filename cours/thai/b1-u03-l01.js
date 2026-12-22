Cours.lecon("thai", {
  id: "b1-u03-l01",
  titre: "Donner son avis",
  objectifs: ["Dire ce qu'on pense", "Rapporter des paroles", "Être d'accord ou non"],
  vocabulaire: [
    { id: "th.khit-waa", en: "คิดว่า", rom: "khít wâa", fr: "penser que", exemple: { en: "ผมคิดว่าเขาพูดถูก", rom: "phǒm khít wâa khǎo phûut thùuk", fr: "Je pense qu'il a raison." } },
    { id: "th.ruu-suek-waa", en: "รู้สึกว่า", rom: "rúu-sùek wâa", fr: "avoir le sentiment que", exemple: { en: "ฉันรู้สึกว่าเขาไม่สบายใจ", rom: "chǎn rúu-sùek wâa khǎo mâi sà-baai-jai", fr: "J'ai le sentiment qu'il est soucieux." } },
    { id: "th.hen-duai", en: "เห็นด้วย", rom: "hěn dûai", fr: "être d'accord", exemple: { en: "ผมเห็นด้วยกับคุณ", rom: "phǒm hěn dûai gàp khun", fr: "Je suis d'accord avec toi." } },
    { id: "th.baawk-waa", en: "บอกว่า", rom: "bàawk wâa", fr: "dire que", exemple: { en: "เขาบอกว่าจะมาพรุ่งนี้", rom: "khǎo bàawk wâa jà maa phrûng-níi", fr: "Il a dit qu'il viendrait demain." } },
    { id: "th.aat-ja", en: "อาจจะ", rom: "àat jà", fr: "peut-être", exemple: { en: "พรุ่งนี้ฝนอาจจะตก", rom: "phrûng-níi fǒn àat jà tòk", fr: "Il pleuvra peut-être demain." } },
    { id: "th.naa-ja", en: "น่าจะ", rom: "nâa jà", fr: "devrait / probablement", exemple: { en: "เขาน่าจะถึงแล้ว", rom: "khǎo nâa jà thǔeng láew", fr: "Il devrait être arrivé." } },
  ],
  grammaire: `## ว่า = que
| | |
|---|---|
| *คิด**ว่า*** | penser que |
| *รู้**ว่า*** rúu | savoir que |
| *บอก**ว่า*** | dire que |
| *ถาม**ว่า*** thǎam | demander si |
| *หวัง**ว่า*** wǎng | espérer que |
| *แปล**ว่า*** plaae | signifier : *แปลว่าอะไร* que veut dire ? |

Pas de concordance des temps : les mots rapportés **ne changent pas**.

## Je ne pense pas que
*ผม**ไม่คิดว่า**แพง* (phǒm mâi khít wâa phaaeng)

## Certitude
| | |
|---|---|
| *แน่นอน* nâae-naawn | certainement |
| *คง(จะ)* khong | sans doute |
| *น่าจะ* | probablement |
| *อาจจะ* | peut-être |

## Le préfixe น่า : « qui donne envie de »
*น่ากิน* (nâa gin) appétissant, *น่ารัก* (nâa-rák) mignon, *น่ากลัว* (nâa-glua) effrayant, *น่าเบื่อ* (nâa-bùea) ennuyeux

## Désaccord en douceur
*ก็จริง แต่…* (gâaw jing tàae) — C'est vrai, mais… ; *แล้วแต่คุณ* (láew tàae khun) — C'est comme tu veux.`,
  romanisation: {"ว่า":"wâa","ผมเห็นด้วยกับคุณ":"phǒm hěn dûai gàp khun","ผมเห็นด้วย":"phǒm hěn dûai","ผมเห็นด้วยกับคุณครับ":"phǒm hěn dûai gàp khun khráp","คำนี้แปลว่าอะไร":"kham níi plaae wâa à-rai","คำนี้หมายความว่าอะไร":"kham níi mǎai-khwaam wâa à-rai"},
  exercices: [
    { type: "trous", question: "ผมคิด___เขาพูดถูก", indice: "que", reponses: ["ว่า"] },
    { type: "paires", paires: [["คิดว่า", "penser que"], ["รู้สึกว่า", "avoir le sentiment que"], ["เห็นด้วย", "être d'accord"], ["บอกว่า", "dire que"], ["อาจจะ", "peut-être"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« น่ารัก »", options: ["mignon", "effrayant", "ennuyeux"], reponse: "mignon" },
    { type: "ordre", question: "Je pense qu'il a raison.", mots: ["ผม", "คิดว่า", "เขา", "พูด", "ถูก"], reponses: ["ผม คิดว่า เขา พูด ถูก"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เขาน่าจะถึงแล้ว »", options: ["Il devrait être arrivé.", "Il n'est jamais arrivé.", "Il doit partir."], reponse: "Il devrait être arrivé." },
    { type: "dictee", audio: "ฉันรู้สึกว่าเขาไม่สบายใจ", traduction: "J'ai le sentiment qu'il est soucieux.", reponses: ["ฉันรู้สึกว่าเขาไม่สบายใจ"] },
    { type: "traduction", sens: "fr-en", question: "Je suis d'accord avec toi. (homme)", reponses: ["ผมเห็นด้วยกับคุณ / ผมเห็นด้วย / ผมเห็นด้วยกับคุณครับ"] },
    { type: "ecoute", audio: "ผมเห็นด้วยกับคุณ", traduction: "Je suis d'accord avec toi.", options: ["ผมเห็นด้วยกับคุณ", "เขาบอกว่าจะมาพรุ่งนี้", "พรุ่งนี้ฝนอาจจะตก"], reponse: "ผมเห็นด้วยกับคุณ" },
    { type: "traduction", sens: "fr-en", question: "Que veut dire ce mot ? (คำนี้…)", reponses: ["คำนี้แปลว่าอะไร / คำนี้หมายความว่าอะไร"] },
    { type: "ordre", question: "Il devrait être arrivé.", mots: ["เขา", "น่าจะ", "ถึง", "แล้ว"], reponses: ["เขา น่าจะ ถึง แล้ว"] },
    { type: "dictee", audio: "พรุ่งนี้ฝนอาจจะตก", traduction: "Il pleuvra peut-être demain.", reponses: ["พรุ่งนี้ฝนอาจจะตก"] },
  ],
});
