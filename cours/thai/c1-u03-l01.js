Cours.lecon("thai", {
  id: "c1-u03-l01",
  titre: "Isan et Nord",
  objectifs: ["Reconnaître l'isan", "Reconnaître le parler du Nord", "Comprendre les mots courants"],
  vocabulaire: [
    { id: "th.saaep", en: "แซ่บ", rom: "sâaep", fr: "délicieux (isan)", note: "Standard : อร่อยมาก. Connu dans tout le pays.", exemple: { en: "ส้มตำแซ่บหลาย", rom: "sôm-tam sâaep lǎai", fr: "La salade de papaye est délicieuse." } },
    { id: "th.baaw", en: "บ่", rom: "bàaw", fr: "ne… pas (isan, Nord)", note: "Standard : ไม่เป็นไร.", exemple: { en: "บ่เป็นหยัง", rom: "bàaw pen yǎng", fr: "Ce n'est rien." } },
    { id: "th.wao", en: "เว้า", rom: "wâo", fr: "parler (isan)", note: "Standard : พูดอีสานได้ไหม.", exemple: { en: "เว้าอีสานได้บ่", rom: "wâo ii-sǎan dâi bàaw", fr: "Sais-tu parler isan ?" } },
    { id: "th.lam", en: "ลำ", rom: "lam", fr: "délicieux (Nord)", note: "Standard : อร่อยจริงๆ.", exemple: { en: "ข้าวซอยลำแต๊ๆ", rom: "khâao-saauy lam táae-táae", fr: "Le khao soi est vraiment délicieux." } },
    { id: "th.jao", en: "เจ้า", rom: "jâo", fr: "(politesse, femme, Nord)", note: "Standard : สวัสดีค่ะ.", exemple: { en: "สวัสดีเจ้า", rom: "sà-wàt-dii jâo", fr: "Bonjour." } },
    { id: "th.phaa-saa-thin", en: "ภาษาถิ่น", rom: "phaa-sǎa thìn", fr: "dialecte / parler local", exemple: { en: "ภาษาถิ่นน่าสนใจมาก", rom: "phaa-sǎa thìn nâa sǒn-jai mâak", fr: "Les parlers locaux sont très intéressants." } },
  ],
  grammaire: `## Quatre grandes régions
| Région | Parler | Trait |
|---|---|---|
| Centre | standard | base de l'école et de la télévision |
| Nord-Est | **isan** | très proche du **lao** ; le plus parlé des parlers régionaux |
| Nord | **kham mueang** (*คำเมือง*) | ancien royaume de Lanna, chantant |
| Sud | **pak tai** (*ปักษ์ใต้*) | très rapide, mots raccourcis |

## Du standard à l'isan
| Standard | Isan | |
|---|---|---|
| *ไม่* | *บ่* | ne… pas |
| *อะไร* | *หยัง* yǎng | quoi |
| *มาก* | *หลาย* lǎai | beaucoup |
| *พูด* | *เว้า* | parler |
| *ที่ไหน* | *ไส* sǎi | où |
| *ร* r | *ฮ* h | *รัก* → *ฮัก* hák, aimer |
| *ช* ch | *ซ* s | *ช้าง* → *ซ้าง* éléphant |

## Du standard au Nord
| Standard | Nord | |
|---|---|---|
| *อร่อย* | *ลำ* | bon |
| *จริงๆ* | *แต๊ๆ* | vraiment |
| *ค่ะ* | *เจ้า* | politesse |
| *ร* | *ฮ* | *เรา* → *เฮา* hao |

## Où les entendre
Les chansons *หมอลำ* (mǎaw-lam) et *ลูกทุ่ง* (lûuk-thûng) sont pleines d'isan. Un seul *แซ่บ* au marché vous vaudra un grand sourire.`,
  romanisation: {"ไม่":"mâi","มาก":"mâak","ไหม":"mái","ค่ะ":"khâ","ครับ":"khráp","หลาย":"lǎai","บ่เป็นหยัง":"bàaw pen yǎng"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« แซ่บ »", options: ["délicieux", "épicé", "parler"], reponse: "délicieux" },
    { type: "paires", paires: [["แซ่บ", "délicieux (isan)"], ["บ่", "ne… pas (isan, Nord)"], ["เว้า", "parler (isan)"], ["ลำ", "délicieux (Nord)"], ["เจ้า", "(politesse, femme, Nord)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« บ่ » en standard", options: ["ไม่", "มาก", "ไหม"], reponse: "ไม่" },
    { type: "ordre", question: "La salade de papaye est délicieuse.", mots: ["ส้มตำ", "แซ่บ", "หลาย"], reponses: ["ส้มตำ แซ่บ หลาย"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "L'isan est très proche du", options: ["lao", "birman", "malais"], reponse: "lao" },
    { type: "dictee", audio: "บ่เป็นหยัง", traduction: "Ce n'est rien.", reponses: ["บ่เป็นหยัง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เจ้า » dans le Nord équivaut à", options: ["ค่ะ", "ครับ", "ไหม"], reponse: "ค่ะ" },
    { type: "ecoute", audio: "เว้าอีสานได้บ่", traduction: "Sais-tu parler isan ?", options: ["เว้าอีสานได้บ่", "ข้าวซอยลำแต๊ๆ", "ภาษาถิ่นน่าสนใจมาก"], reponse: "เว้าอีสานได้บ่" },
    { type: "trous", question: "ส้มตำแซ่บ___", indice: "très (isan)", reponses: ["หลาย"] },
    { type: "ordre", question: "Les parlers locaux sont très intéressants.", mots: ["ภาษาถิ่น", "น่า", "สนใจ", "มาก"], reponses: ["ภาษาถิ่น น่า สนใจ มาก"] },
    { type: "traduction", sens: "fr-en", question: "Ce n'est rien. (en isan)", reponses: ["บ่เป็นหยัง"] },
    { type: "dictee", audio: "ข้าวซอยลำแต๊ๆ", traduction: "Le khao soi est vraiment délicieux.", reponses: ["ข้าวซอยลำแต๊ๆ"] },
  ],
});
