Cours.lecon("thai", {
  id: "b1-u01-l01",
  titre: "Subir et faire faire : ถูก, โดน, ให้",
  objectifs: ["Former le passif", "Employer ให้", "Distinguer faire et laisser"],
  vocabulaire: [
    { id: "th.thuuk-b1-u01-l01", en: "ถูก", rom: "thùuk", fr: "(passif : être…)", exemple: { en: "กระเป๋าถูกขโมย", rom: "grà-pǎo thùuk khà-mooi", fr: "Le sac a été volé." } },
    { id: "th.doon", en: "โดน", rom: "doon", fr: "se faire (passif oral)", exemple: { en: "ผมโดนยุงกัด", rom: "phǒm doon yung gàt", fr: "Je me suis fait piquer par un moustique." } },
    { id: "th.hai", en: "ให้", rom: "hâi", fr: "donner / faire faire / pour", exemple: { en: "แม่ให้ฉันล้างจาน", rom: "mâae hâi chǎn láang jaan", fr: "Maman me fait faire la vaisselle." } },
    { id: "th.tham-hai", en: "ทำให้", rom: "tham hâi", fr: "rendre / causer", exemple: { en: "เพลงนี้ทำให้ผมคิดถึงบ้าน", rom: "phleeng níi tham hâi phǒm khít-thǔeng bâan", fr: "Cette chanson me donne le mal du pays." } },
    { id: "th.dai-rap", en: "ได้รับ", rom: "dâi-ráp", fr: "recevoir", exemple: { en: "เขาได้รับรางวัล", rom: "khǎo dâi-ráp raang-wan", fr: "Il a reçu un prix." } },
    { id: "th.chuai-hai", en: "ช่วย…ให้", rom: "chûai hâi", fr: "faire (pour quelqu'un)", exemple: { en: "ช่วยเปิดประตูให้หน่อย", rom: "chûai pòoet prà-tuu hâi nòi", fr: "Ouvrez-moi la porte, s'il vous plaît." } },
  ],
  grammaire: `## Le passif : pour ce qu'on subit
**qui subit + ถูก / โดน + (auteur) + verbe**
| | |
|---|---|
| *ถูก* | écrit et oral |
| *โดน* | oral, plus vif |

*เขา**ถูก**ตำรวจจับ* (khǎo thùuk tam-rùat jàp) — Il a été arrêté par la police.

Pour du **positif** : *ได้รับ* + nom. Souvent, la phrase active suffit : *บ้านหลังนี้**สร้าง**ปีที่แล้ว* (sâang) — construite l'an dernier.

## ให้, quatre emplois
| Emploi | Exemple |
|---|---|
| donner | ***ให้**ดอกไม้แม่* offrir des fleurs à maman |
| pour (quelqu'un) | *ทำ**ให้**คุณ* je le fais pour toi |
| faire faire, laisser | *แม่**ให้**ฉันไป* maman me laisse / fait y aller |
| de façon à | *พูด**ให้**ช้าลง* parler plus lentement |

## Interdire, ordonner
*บอก**ให้**รอ* (bàawk hâi raaw) — dire d'attendre ; ***ไม่ให้**ไป* — ne pas laisser partir

## Rendre + adjectif : ทำให้
*ทำให้เสียใจ* rendre triste`,
  romanisation: {"ถูก":"thùuk","โดน":"doon","ให้":"hâi","กระเป๋าถูกขโมย":"grà-pǎo thùuk khà-mooi","กระเป๋าโดนขโมย":"grà-pǎo doon khà-mooi","ได้รับรางวัล":"dâi-ráp raang-wan","โดนรางวัล":"doon raang-wan","ถูกให้":"thùuk hâi"},
  exercices: [
    { type: "trous", question: "กระเป๋า___ขโมย", indice: "a été", reponses: ["ถูก / โดน"] },
    { type: "paires", paires: [["ถูก", "(passif : être…)"], ["โดน", "se faire (passif oral)"], ["ให้", "donner / faire faire / pour"], ["ทำให้", "rendre / causer"], ["ได้รับ", "recevoir"]] },
    { type: "trous", question: "แม่___ฉันล้างจาน", indice: "fait faire", reponses: ["ให้"] },
    { type: "ordre", question: "Le sac a été volé.", mots: ["กระเป๋า", "ถูก", "ขโมย"], reponses: ["กระเป๋า ถูก ขโมย"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เพลงนี้ทำให้ผมคิดถึงบ้าน »", options: ["Cette chanson me donne le mal du pays.", "J'écris une chanson à la maison.", "On chante cette chanson chez moi."], reponse: "Cette chanson me donne le mal du pays." },
    { type: "dictee", audio: "ผมโดนยุงกัด", traduction: "Je me suis fait piquer par un moustique.", reponses: ["ผมโดนยุงกัด"] },
    { type: "traduction", sens: "fr-en", question: "Le sac a été volé.", reponses: ["กระเป๋าถูกขโมย / กระเป๋าโดนขโมย"] },
    { type: "ecoute", audio: "แม่ให้ฉันล้างจาน", traduction: "Maman me fait faire la vaisselle.", options: ["แม่ให้ฉันล้างจาน", "เพลงนี้ทำให้ผมคิดถึงบ้าน", "เขาได้รับรางวัล"], reponse: "แม่ให้ฉันล้างจาน" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour recevoir un prix, on dit", options: ["ได้รับรางวัล", "โดนรางวัล", "ถูกให้"], reponse: "ได้รับรางวัล" },
    { type: "ordre", question: "Ouvrez-moi la porte, s'il vous plaît.", mots: ["ช่วย", "เปิด", "ประตู", "ให้", "หน่อย"], reponses: ["ช่วย เปิด ประตู ให้ หน่อย"] },
    { type: "dictee", audio: "เขาได้รับรางวัล", traduction: "Il a reçu un prix.", reponses: ["เขาได้รับรางวัล"] },
  ],
});
