Cours.lecon("thai", {
  id: "a1-u08-l01",
  titre: "Au restaurant",
  objectifs: ["Commander un plat", "Régler le piment", "Demander l'addition"],
  vocabulaire: [
    { id: "th.ao", en: "เอา", rom: "ao", fr: "prendre / vouloir", exemple: { en: "เอาผัดไทยหนึ่งจาน", rom: "ao phàt-thai nùeng jaan", fr: "Je prends un pad thaï." } },
    { id: "th.mai-phet", en: "ไม่เผ็ด", rom: "mâi phèt", fr: "pas épicé", exemple: { en: "ขอไม่เผ็ดนะคะ", rom: "khǎaw mâi phèt ná khá", fr: "Pas épicé, s'il vous plaît." } },
    { id: "th.a-raauy", en: "อร่อย", rom: "à-ràauy", fr: "délicieux", exemple: { en: "ก๋วยเตี๋ยวนี้อร่อยมาก", rom: "gǔai-tǐao níi à-ràauy mâak", fr: "Cette soupe de nouilles est délicieuse." } },
    { id: "th.khaao-phat", en: "ข้าวผัด", rom: "khâao phàt", fr: "riz sauté", exemple: { en: "ขอข้าวผัดไก่ครับ", rom: "khǎaw khâao phàt gài khráp", fr: "Un riz sauté au poulet, s'il vous plaît." } },
    { id: "th.chek-bin", en: "เช็คบิล", rom: "chék bin", fr: "l'addition", note: "Au petit restaurant : เก็บตังค์ (gèp tang).", exemple: { en: "เช็คบิลด้วยครับ", rom: "chék bin dûai khráp", fr: "L'addition, s'il vous plaît." } },
    { id: "th.naam-plao", en: "น้ำเปล่า", rom: "náam plào", fr: "eau plate", exemple: { en: "ขอน้ำเปล่าไม่ใส่น้ำแข็ง", rom: "khǎaw náam plào mâi sài náam-khǎaeng", fr: "De l'eau plate sans glaçons, s'il vous plaît." } },
  ],
  grammaire: `## Commander : ขอ ou เอา
| | |
|---|---|
| *ขอ…* khǎaw | je demande (poli) |
| *เอา…* ao | je prends (courant) |

*เอาอันนี้* (ao an níi) — Je prends celui-ci (en montrant).

## Régler le piment
| Thaï | Français |
|---|---|
| *ไม่เผ็ดเลย* mâi phèt looei | pas du tout épicé |
| *เผ็ดน้อย* phèt náauy | peu épicé |
| *เผ็ดกลาง* phèt glaang | moyen |
| *เผ็ดมาก* | très épicé (courage !) |

## Sans : ไม่ใส่
*ไม่ใส่**ผักชี*** (phàk-chii) sans coriandre, *ไม่ใส่**น้ำตาล*** (náam-taan) sans sucre, *ไม่ใส่**หมู*** (mǔu) sans porc

## Végétarien
*ผมกินเจ* (gin jee, végétalien strict), *กินมังสวิรัติ* (mang-sà-wí-rát). Allergie : *แพ้ถั่ว* (pháae thùa) — allergique aux arachides.

## À table
On mange à la **cuillère**, la fourchette pousse. Les baguettes servent aux nouilles.`,
  romanisation: {"เผ็ด":"phèt","เอา":"ao","ขอ":"khǎaw","อร่อย":"à-ràauy","อร่อยมาก":"à-ràauy mâak","อร่อยครับ":"à-ràauy khráp","อร่อยค่ะ":"à-ràauy khâ","อร่อยมากครับ":"à-ràauy mâak khráp","อร่อยมากค่ะ":"à-ràauy mâak khâ","เช็คบิลด้วยครับ":"chék bin dûai khráp","เช็คบิลด้วยค่ะ":"chék bin dûai khâ","เช็คบิลครับ":"chék bin khráp","เช็คบิลค่ะ":"chék bin khâ","เช็คบิล":"chék bin","เก็บเงินด้วยครับ":"gèp ngooen dûai khráp"},
  exercices: [
    { type: "trous", question: "ขอไม่___นะคะ", indice: "épicé", reponses: ["เผ็ด"] },
    { type: "paires", paires: [["เอา", "prendre / vouloir"], ["ไม่เผ็ด", "pas épicé"], ["อร่อย", "délicieux"], ["ข้าวผัด", "riz sauté"], ["เช็คบิล", "l'addition"]] },
    { type: "trous", question: "___ผัดไทยหนึ่งจาน", indice: "je prends", reponses: ["เอา / ขอ"] },
    { type: "ordre", question: "Je prends un pad thaï.", mots: ["เอา", "ผัดไทย", "หนึ่ง", "จาน"], reponses: ["เอา ผัดไทย หนึ่ง จาน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ไม่ใส่น้ำแข็ง »", options: ["sans glaçons", "avec glaçons", "sans sucre"], reponse: "sans glaçons" },
    { type: "dictee", audio: "ขอไม่เผ็ดนะคะ", traduction: "Pas épicé, s'il vous plaît.", reponses: ["ขอไม่เผ็ดนะคะ"] },
    { type: "traduction", sens: "fr-en", question: "C'est délicieux.", reponses: ["อร่อย / อร่อยมาก / อร่อยครับ / อร่อยค่ะ / อร่อยมากครับ / อร่อยมากค่ะ"] },
    { type: "ecoute", audio: "ก๋วยเตี๋ยวนี้อร่อยมาก", traduction: "Cette soupe de nouilles est délicieuse.", options: ["ก๋วยเตี๋ยวนี้อร่อยมาก", "ขอข้าวผัดไก่ครับ", "เช็คบิลด้วยครับ"], reponse: "ก๋วยเตี๋ยวนี้อร่อยมาก" },
    { type: "traduction", sens: "fr-en", question: "L'addition, s'il vous plaît.", reponses: ["เช็คบิลด้วยครับ / เช็คบิลด้วยค่ะ / เช็คบิลครับ / เช็คบิลค่ะ / เช็คบิล / เก็บเงินด้วยครับ"] },
    { type: "ordre", question: "De l'eau plate sans glaçons, s'il vous plaît.", mots: ["ขอ", "น้ำเปล่า", "ไม่", "ใส่", "น้ำแข็ง"], reponses: ["ขอ น้ำเปล่า ไม่ ใส่ น้ำแข็ง"] },
    { type: "dictee", audio: "เช็คบิลด้วยครับ", traduction: "L'addition, s'il vous plaît.", reponses: ["เช็คบิลด้วยครับ"] },
  ],
});
