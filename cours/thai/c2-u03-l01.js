Cours.lecon("thai", {
  id: "c2-u03-l01",
  titre: "ราชาศัพท์ : moines et famille royale",
  objectifs: ["Reconnaître le vocabulaire royal", "Parler à un moine", "Éviter les impairs"],
  vocabulaire: [
    { id: "th.phra-c2-u03-l01", en: "พระ", rom: "phrá", fr: "moine, sacré", exemple: { en: "พระบิณฑบาตทุกเช้า", rom: "phrá bin-thá-bàat thúk cháao", fr: "Les moines font l'aumône chaque matin." } },
    { id: "th.chan-c2-u03-l01", en: "ฉัน", rom: "chǎn", fr: "manger (moine)", exemple: { en: "พระฉันอาหารก่อนเที่ยง", rom: "phrá chǎn aa-hǎan kàawn thîang", fr: "Les moines mangent avant midi." } },
    { id: "th.ni-mon", en: "นิมนต์", rom: "ní-mon", fr: "inviter (un moine)", exemple: { en: "เรานิมนต์พระเก้ารูป", rom: "rao ní-mon phrá kâao rûup", fr: "Nous avons invité neuf moines." } },
    { id: "th.sa-det", en: "เสด็จ", rom: "sà-dèt", fr: "aller, venir (roi)", exemple: { en: "ในหลวงเสด็จไปเชียงใหม่", rom: "nai-lǔuang sà-dèt pai chiang-mài", fr: "Sa Majesté se rend à Chiang Mai." } },
    { id: "th.sa-wooei", en: "เสวย", rom: "sà-wǒoei", fr: "manger (roi)", exemple: { en: "พระราชาเสวยพระกระยาหาร", rom: "phrá-raa-chaa sà-wǒoei phrá-krà-yaa-hǎan", fr: "Le roi prend son repas." } },
    { id: "th.tham-bun", en: "ทำบุญ", rom: "tham bun", fr: "faire une offrande, acquérir du mérite", exemple: { en: "วันเกิดเราไปทำบุญที่วัด", rom: "wan kòoet rao pai tham bun thîi wát", fr: "Le jour d'un anniversaire, nous allons faire une offrande au temple." } },
  ],
  grammaire: `## Un même verbe, selon la personne
| | Courant | Moine | Roi |
|---|---|---|---|
| manger | *กิน, ทาน* | *ฉัน* | *เสวย* |
| dormir | *นอน* | *จำวัด* (jam-wát) | *บรรทม* (ban-thom) |
| dire | *พูด* | *เทศน์* prêcher | *ตรัส* (tràt) |
| mourir | *ตาย, เสียชีวิต* | *มรณภาพ* (má-rá-ná-phâap) | *สวรรคต* (sà-wǎn-khót) |
| aller | *ไป* | *ไป* | *เสด็จ* |

*ทรง* (song) devant un nom ou un verbe courant le rend royal : *ทรงดนตรี* jouer de la musique.

## Les préfixes
*พระ-, พระราช-* devant un nom : *พระราชวัง* (phrá-râat-chá-wang) palais. *พระหัตถ์* main, *พระเนตร* œil.

## Parler à un moine
- Classificateur : *รูป* (rûup), pas *คน*.
- On l'appelle *หลวงพ่อ* (lǔuang phâaw, âgé), *หลวงพี่* (jeune).
- Une femme ne touche pas un moine et pose l'objet devant lui.
- On s'assoit plus bas que lui, les pieds repliés.

## Au quotidien
Vous n'aurez pas à **parler** en vocabulaire royal, mais vous l'entendrez chaque soir au journal de vingt heures. On parle du roi avec un grand respect : la loi punit sévèrement les offenses.`,
  romanisation: {"รูป":"rûup","คน":"khon","ตัว":"tua","ฉัน":"chǎn","เรานิมนต์พระเก้ารูป":"rao ní-mon phrá kâao rûup"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On compte les moines avec", options: ["รูป", "คน", "ตัว"], reponse: "รูป" },
    { type: "paires", paires: [["พระ", "moine, sacré"], ["ฉัน", "manger (moine)"], ["นิมนต์", "inviter (un moine)"], ["เสด็จ", "aller, venir (roi)"], ["เสวย", "manger (roi)"]] },
    { type: "trous", question: "พระ___อาหารก่อนเที่ยง", indice: "mangent (moines)", reponses: ["ฉัน"] },
    { type: "ordre", question: "Les moines font l'aumône chaque matin.", mots: ["พระ", "บิณฑบาต", "ทุก", "เช้า"], reponses: ["พระ บิณฑบาต ทุก เช้า"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เสด็จ » se dit pour", options: ["un roi", "un moine", "un enfant"], reponse: "un roi" },
    { type: "dictee", audio: "พระฉันอาหารก่อนเที่ยง", traduction: "Les moines mangent avant midi.", reponses: ["พระฉันอาหารก่อนเที่ยง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ทำบุญ »", options: ["acquérir du mérite par un don", "travailler dur", "faire un compte"], reponse: "acquérir du mérite par un don" },
    { type: "ecoute", audio: "เรานิมนต์พระเก้ารูป", traduction: "Nous avons invité neuf moines.", options: ["เรานิมนต์พระเก้ารูป", "ในหลวงเสด็จไปเชียงใหม่", "พระราชาเสวยพระกระยาหาร"], reponse: "เรานิมนต์พระเก้ารูป" },
    { type: "traduction", sens: "fr-en", question: "Nous avons invité neuf moines.", reponses: ["เรานิมนต์พระเก้ารูป"] },
    { type: "ordre", question: "Le jour d'un anniversaire, nous allons faire une offrande au temple.", mots: ["วันเกิด", "เรา", "ไป", "ทำบุญ", "ที่", "วัด"], reponses: ["วันเกิด เรา ไป ทำบุญ ที่ วัด"] },
    { type: "dictee", audio: "พระราชาเสวยพระกระยาหาร", traduction: "Le roi prend son repas.", reponses: ["พระราชาเสวยพระกระยาหาร"] },
  ],
});
