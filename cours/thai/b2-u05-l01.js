Cours.lecon("thai", {
  id: "b2-u05-l01",
  titre: "เนื่องจาก ดังนั้น ในขณะที่",
  objectifs: ["Exprimer cause et conséquence", "Opposer deux idées", "Structurer un exposé"],
  vocabulaire: [
    { id: "th.nuueang-jaak", en: "เนื่องจาก", rom: "nûueang-jàak", fr: "étant donné que, en raison de", exemple: { en: "เนื่องจากฝนตกงานจึงเลื่อน", rom: "nûueang-jàak fǒn tòk ngaan jueng lûuean", fr: "En raison de la pluie, l'événement est reporté." } },
    { id: "th.dang-nan", en: "ดังนั้น", rom: "dang-nán", fr: "par conséquent", exemple: { en: "เขาป่วยดังนั้นจึงไม่มา", rom: "khǎo pùai dang-nán jueng mâi maa", fr: "Il est malade ; par conséquent, il ne vient pas." } },
    { id: "th.phuuea", en: "เพื่อ", rom: "phûuea", fr: "pour, afin de", exemple: { en: "เขาออมเงินเพื่อซื้อบ้าน", rom: "khǎo aawm ngooen phûuea súue bâan", fr: "Il économise pour acheter une maison." } },
    { id: "th.nai-kha-na-thii", en: "ในขณะที่", rom: "nai khà-nà thîi", fr: "tandis que", exemple: { en: "พี่ชอบทะเลในขณะที่น้องชอบภูเขา", rom: "phîi châwp thá-lee nai khà-nà thîi náawng châwp phuu-khǎo", fr: "L'aîné aime la mer, tandis que le cadet aime la montagne." } },
    { id: "th.naawk-jaak-nii", en: "นอกจากนี้", rom: "nâawk-jàak níi", fr: "en outre", exemple: { en: "นอกจากนี้เรายังมีปัญหาอื่น", rom: "nâawk-jàak níi rao yang mii pan-hǎa ùuen", fr: "En outre, nous avons d'autres problèmes." } },
    { id: "th.yaang-rai-kaaw-taam", en: "อย่างไรก็ตาม", rom: "yàang-rai kâaw taam", fr: "cependant", exemple: { en: "อย่างไรก็ตามเราต้องลองก่อน", rom: "yàang-rai kâaw taam rao tâwng laawng kàawn", fr: "Cependant, nous devons d'abord essayer." } },
  ],
  grammaire: `## Du parlé à l'écrit
| Sens | Oral | Écrit |
|---|---|---|
| parce que | *เพราะ* | *เนื่องจาก* |
| donc | *ก็เลย* (kâaw looei) | *จึง, ดังนั้น* |
| pour | *จะได้* (jà dâi) | *เพื่อ* |
| mais | *แต่* | *แต่ทว่า, อย่างไรก็ตาม* |
| aussi | *แล้วก็* | *นอกจากนี้, อีกทั้ง* |
| si | *ถ้า* | *หาก* (hàak) |

## La place de จึง et de เลย
Ils se mettent **après le sujet**, avant le verbe : *รถติด เขา**เลย**มาสาย* (rót tìt khǎo looei maa sǎai) — Il y avait des bouchons, donc il est arrivé en retard.

## Structurer
1. *ประการแรก* (prà-kaan râaek) — premièrement
2. *ประการที่สอง* — deuxièmement
3. *ยกตัวอย่างเช่น* (yók tua-yàang chên) — par exemple
4. *กล่าวคือ* (klàao khuue) — c'est-à-dire
5. *สรุปแล้ว* (sà-rùp láaeo) — en conclusion`,
  romanisation: {"เนื่องจาก":"nûueang-jàak","ก็เลย":"kâaw looei","เพื่อ":"phûuea","เลย":"looei","เขาป่วย ดังนั้นจึงไม่มา":"khǎo pùai dang-nán jueng mâi maa","เขาป่วยจึงไม่มา":"khǎo pùai jueng mâi maa"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Version écrite de « เพราะ » :", options: ["เนื่องจาก", "ก็เลย", "เพื่อ"], reponse: "เนื่องจาก" },
    { type: "paires", paires: [["เนื่องจาก", "étant donné que, en raison de"], ["ดังนั้น", "par conséquent"], ["เพื่อ", "pour, afin de"], ["ในขณะที่", "tandis que"], ["นอกจากนี้", "en outre"]] },
    { type: "trous", question: "รถติด เขา___มาสาย", indice: "donc (oral)", reponses: ["เลย / ก็เลย"] },
    { type: "ordre", question: "En raison de la pluie, l'événement est reporté.", mots: ["เนื่องจาก", "ฝน", "ตก", "งาน", "จึง", "เลื่อน"], reponses: ["เนื่องจาก ฝน ตก งาน จึง เลื่อน"] },
    { type: "trous", question: "เขาออมเงิน___ซื้อบ้าน", indice: "afin de", reponses: ["เพื่อ"] },
    { type: "dictee", audio: "เขาป่วยดังนั้นจึงไม่มา", traduction: "Il est malade ; par conséquent, il ne vient pas.", reponses: ["เขาป่วยดังนั้นจึงไม่มา"] },
    { type: "traduction", sens: "fr-en", question: "Il est malade ; par conséquent, il ne vient pas.", reponses: ["เขาป่วย ดังนั้นจึงไม่มา / เขาป่วยจึงไม่มา"] },
    { type: "ecoute", audio: "เขาออมเงินเพื่อซื้อบ้าน", traduction: "Il économise pour acheter une maison.", options: ["เขาออมเงินเพื่อซื้อบ้าน", "พี่ชอบทะเลในขณะที่น้องชอบภูเขา", "นอกจากนี้เรายังมีปัญหาอื่น"], reponse: "เขาออมเงินเพื่อซื้อบ้าน" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ยกตัวอย่างเช่น » introduit", options: ["un exemple", "une conclusion", "une opposition"], reponse: "un exemple" },
    { type: "ordre", question: "Cependant, nous devons d'abord essayer.", mots: ["อย่างไรก็ตาม", "เรา", "ต้อง", "ลอง", "ก่อน"], reponses: ["อย่างไรก็ตาม เรา ต้อง ลอง ก่อน"] },
    { type: "dictee", audio: "นอกจากนี้เรายังมีปัญหาอื่น", traduction: "En outre, nous avons d'autres problèmes.", reponses: ["นอกจากนี้เรายังมีปัญหาอื่น"] },
  ],
});
