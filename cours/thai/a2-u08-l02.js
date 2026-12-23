Cours.lecon("thai", {
  id: "a2-u08-l02",
  titre: "ขอ, ช่วย, อย่า : demander et interdire",
  objectifs: ["Demander un objet", "Demander un service", "Dire de ne pas faire"],
  vocabulaire: [
    { id: "th.khaaw-a2-u08-l02", en: "ขอ", rom: "khǎaw", fr: "je voudrais / donnez-moi", exemple: { en: "ขอน้ำเย็นหน่อยครับ", rom: "khǎaw náam yen nòi khráp", fr: "De l'eau fraîche, s'il vous plaît." } },
    { id: "th.chuai-noi", en: "ช่วย…หน่อย", rom: "chûai… nòi", fr: "pourriez-vous…", exemple: { en: "ช่วยพูดช้าๆหน่อยค่ะ", rom: "chûai phûut cháa cháa nòi khâ", fr: "Parlez lentement, s'il vous plaît." } },
    { id: "th.yaa-a2-u08-l02", en: "อย่า", rom: "yàa", fr: "ne… pas (ordre)", exemple: { en: "อย่าลืมเอาร่มไป", rom: "yàa luuem ao rôm pai", fr: "N'oublie pas de prendre un parapluie." } },
    { id: "th.haam", en: "ห้าม", rom: "hâam", fr: "interdit de", exemple: { en: "ห้ามถ่ายรูปที่นี่", rom: "hâam thàai rûup thîi-nîi", fr: "Il est interdit de prendre des photos ici." } },
    { id: "th.mai-taawng", en: "ไม่ต้อง", rom: "mâi tâawng", fr: "pas besoin de", exemple: { en: "ไม่ต้องรีบนะ", rom: "mâi tâawng rîip ná", fr: "Pas besoin de se presser." } },
    { id: "th.chooen", en: "เชิญ", rom: "chooen", fr: "je vous en prie (inviter)", exemple: { en: "เชิญนั่งครับ", rom: "chooen nâng khráp", fr: "Asseyez-vous, je vous en prie." } },
  ],
  grammaire: `## Demander un objet ou un service ?
| On veut… | Mot | Exemple |
|---|---|---|
| un objet | ***ขอ*** | ***ขอ**เมนูหน่อย* khǎaw mee-nuu nòi |
| faire soi-même | ***ขอ*** + verbe | ***ขอ**ดูหน่อย* khǎaw duu nòi (je peux voir ?) |
| que l'autre fasse | ***ช่วย*** + verbe | ***ช่วย**เปิดประตูหน่อย* chûai pòoet prà-tuu nòi |

*หน่อย* et *ครับ / ค่ะ* rendent la demande polie.

## Trois « ne pas »
| Thaï | Sens |
|---|---|
| *อย่า* | ne fais pas (à quelqu'un) |
| *ห้าม* | c'est interdit (règle) |
| *ไม่ต้อง* | ce n'est pas la peine |

Plus doux : ***อย่า**ไป**เลยนะ*** (yàa pai looei ná) — N'y va pas, allez.

## « Pouvez-vous… ? »
*…**ได้ไหม*** en fin de phrase : *ช่วยผม**ได้ไหม**ครับ* (chûai phǒm dâi mái khráp)`,
  romanisation: {"ขอ":"khǎaw","อย่า":"yàa","ห้ามสูบบุหรี่":"hâam sùup bù-rìi","ไม่ต้องสูบบุหรี่":"mâi tâawng sùup bù-rìi","ขอสูบบุหรี่":"khǎaw sùup bù-rìi","ช่วยพูดช้าๆหน่อยค่ะ":"chûai phûut cháa cháa nòi khâ","ช่วยพูดช้าๆหน่อยครับ":"chûai phûut cháa cháa nòi khráp","พูดช้าๆหน่อยครับ":"phûut cháa cháa nòi khráp","พูดช้าๆหน่อยค่ะ":"phûut cháa cháa nòi khâ"},
  exercices: [
    { type: "trous", question: "___น้ำเย็นหน่อยครับ", indice: "je voudrais", reponses: ["ขอ"] },
    { type: "paires", paires: [["ขอ", "je voudrais / donnez-moi"], ["ช่วย…หน่อย", "pourriez-vous…"], ["อย่า", "ne… pas (ordre)"], ["ห้าม", "interdit de"], ["ไม่ต้อง", "pas besoin de"]] },
    { type: "trous", question: "___ลืมเอาร่มไป", indice: "ne… pas", reponses: ["อย่า"] },
    { type: "ordre", question: "De l'eau fraîche, s'il vous plaît.", mots: ["ขอ", "น้ำ", "เย็น", "หน่อย", "ครับ"], reponses: ["ขอ น้ำ เย็น หน่อย ครับ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un panneau « interdit de fumer »", options: ["ห้ามสูบบุหรี่", "ไม่ต้องสูบบุหรี่", "ขอสูบบุหรี่"], reponse: "ห้ามสูบบุหรี่" },
    { type: "dictee", audio: "ช่วยพูดช้าๆหน่อยค่ะ", traduction: "Parlez lentement, s'il vous plaît.", reponses: ["ช่วยพูดช้าๆหน่อยค่ะ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ไม่ต้องรีบ »", options: ["pas besoin de se presser", "dépêche-toi", "il est interdit de courir"], reponse: "pas besoin de se presser" },
    { type: "ecoute", audio: "อย่าลืมเอาร่มไป", traduction: "N'oublie pas de prendre un parapluie.", options: ["อย่าลืมเอาร่มไป", "ห้ามถ่ายรูปที่นี่", "ไม่ต้องรีบนะ"], reponse: "อย่าลืมเอาร่มไป" },
    { type: "traduction", sens: "fr-en", question: "Parlez lentement, s'il vous plaît.", reponses: ["ช่วยพูดช้าๆหน่อยค่ะ / ช่วยพูดช้าๆหน่อยครับ / พูดช้าๆหน่อยครับ / พูดช้าๆหน่อยค่ะ / ช่วยพูดช้าๆ หน่อยค่ะ / ช่วยพูดช้าๆ หน่อยครับ"] },
    { type: "ordre", question: "Asseyez-vous, je vous en prie.", mots: ["เชิญ", "นั่ง", "ครับ"], reponses: ["เชิญ นั่ง ครับ"] },
    { type: "dictee", audio: "ไม่ต้องรีบนะ", traduction: "Pas besoin de se presser.", reponses: ["ไม่ต้องรีบนะ"] },
  ],
});
