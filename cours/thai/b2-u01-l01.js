Cours.lecon("thai", {
  id: "b2-u01-l01",
  titre: "Presse et écrit",
  objectifs: ["Lire un titre de presse", "Connaître les verbes de l'information", "Reconnaître le style écrit"],
  vocabulaire: [
    { id: "th.khaao-b2-u01-l01", en: "ข่าว", rom: "khàao", fr: "nouvelle / information", exemple: { en: "วันนี้มีข่าวดี", rom: "wan-níi mii khàao dii", fr: "Il y a une bonne nouvelle aujourd'hui." } },
    { id: "th.rat-tha-baan", en: "รัฐบาล", rom: "rát-thà-baan", fr: "gouvernement", exemple: { en: "รัฐบาลประกาศมาตรการใหม่", rom: "rát-thà-baan prà-kàat mâat-trà-kaan mài", fr: "Le gouvernement annonce de nouvelles mesures." } },
    { id: "th.naa-yok", en: "นายก", rom: "naa-yók", fr: "Premier ministre (abrégé)", exemple: { en: "นายกเดินทางไปญี่ปุ่น", rom: "naa-yók dooen-thaang pai yîi-pùn", fr: "Le Premier ministre se rend au Japon." } },
    { id: "th.nueang-jaak", en: "เนื่องจาก", rom: "nûeang-jàak", fr: "en raison de", exemple: { en: "ปิดถนนเนื่องจากน้ำท่วม", rom: "pìt thà-nǒn nûeang-jàak náam thûam", fr: "Route fermée en raison des inondations." } },
    { id: "th.dang-nan", en: "ดังนั้น", rom: "dang-nán", fr: "par conséquent", exemple: { en: "ดังนั้นเราต้องช่วยกัน", rom: "dang-nán rao tâawng chûai kan", fr: "Par conséquent, nous devons nous entraider." } },
    { id: "th.seet-tha-git", en: "เศรษฐกิจ", rom: "sèet-thà-kìt", fr: "économie", exemple: { en: "เศรษฐกิจไทยฟื้นตัวช้า", rom: "sèet-thà-kìt thai fúuen tua cháa", fr: "L'économie thaïlandaise se redresse lentement." } },
  ],
  grammaire: `## Parlé → écrit
| Parlé | Écrit |
|---|---|
| *กิน* | *รับประทาน* ráp-prà-thaan |
| *บ้าน* | *ที่พักอาศัย* |
| *หมา* | *สุนัข* sù-nák |
| *เพราะ* | *เนื่องจาก* |
| *ก็เลย* | *ดังนั้น, จึง* jueng |
| *ยังไง* | *อย่างไร* yàang-rai |
| *ถ้า* | *หาก* hàak |

## Transformer un verbe en nom
| Préfixe | Exemple |
|---|---|
| *การ* kaan (action) | ***การ**เรียน* les études |
| *ความ* khwaam (idée, état) | ***ความ**รัก* l'amour, ***ความ**สุข* le bonheur |

## Les titres
- sujet et mots de liaison supprimés
- abréviations : *ตร.* police (tam-rùat), *รบ.* gouvernement, *กทม.* Bangkok
- **surnoms** des personnalités, mots choc : *โหด* (hòot, cruel), *ด่วน* (dùan, urgent), *รวบ* (rûap, arrêté)

## Selon
*ตามรายงาน* (taam raai-ngaan) selon les informations, *กล่าวว่า* (klàao wâa) a déclaré que`,
  romanisation: {"สุนัข":"sù-nák","แมว":"maaew","สัตว์":"sàt","ดังนั้น":"dang-nán","วันนี้มีข่าวดี":"wan-níi mii khàao dii","วันนี้มีข่าวดีครับ":"wan-níi mii khàao dii khráp","วันนี้มีข่าวดีค่ะ":"wan-níi mii khàao dii khâ"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "mot écrit pour « หมา »", options: ["สุนัข", "แมว", "สัตว์"], reponse: "สุนัข" },
    { type: "paires", paires: [["ข่าว", "nouvelle / information"], ["รัฐบาล", "gouvernement"], ["นายก", "Premier ministre (abrégé)"], ["เนื่องจาก", "en raison de"], ["ดังนั้น", "par conséquent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ความรัก »", options: ["l'amour", "aimer", "aimable"], reponse: "l'amour" },
    { type: "ordre", question: "Il y a une bonne nouvelle aujourd'hui.", mots: ["วันนี้", "มี", "ข่าว", "ดี"], reponses: ["วันนี้ มี ข่าว ดี"] },
    { type: "trous", question: "___เราต้องช่วยกัน", indice: "par conséquent", reponses: ["ดังนั้น"] },
    { type: "dictee", audio: "รัฐบาลประกาศมาตรการใหม่", traduction: "Le gouvernement annonce de nouvelles mesures.", reponses: ["รัฐบาลประกาศมาตรการใหม่"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ข่าวด่วน »", options: ["dernière minute", "bonne nouvelle", "vieille histoire"], reponse: "dernière minute" },
    { type: "ecoute", audio: "นายกเดินทางไปญี่ปุ่น", traduction: "Le Premier ministre se rend au Japon.", options: ["นายกเดินทางไปญี่ปุ่น", "ปิดถนนเนื่องจากน้ำท่วม", "ดังนั้นเราต้องช่วยกัน"], reponse: "นายกเดินทางไปญี่ปุ่น" },
    { type: "traduction", sens: "fr-en", question: "Il y a une bonne nouvelle aujourd'hui.", reponses: ["วันนี้มีข่าวดี / วันนี้มีข่าวดีครับ / วันนี้มีข่าวดีค่ะ"] },
    { type: "ordre", question: "L'économie thaïlandaise se redresse lentement.", mots: ["เศรษฐกิจ", "ไทย", "ฟื้น", "ตัว", "ช้า"], reponses: ["เศรษฐกิจ ไทย ฟื้น ตัว ช้า"] },
    { type: "dictee", audio: "ดังนั้นเราต้องช่วยกัน", traduction: "Par conséquent, nous devons nous entraider.", reponses: ["ดังนั้นเราต้องช่วยกัน"] },
  ],
});
