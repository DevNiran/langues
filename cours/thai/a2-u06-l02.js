Cours.lecon("thai", {
  id: "a2-u06-l02",
  titre: "Chez le médecin",
  objectifs: ["Dire où l'on a mal", "Décrire ses symptômes", "Acheter un médicament"],
  vocabulaire: [
    { id: "th.puat-hua", en: "ปวดหัว", rom: "pùat hǔa", fr: "avoir mal à la tête", exemple: { en: "ผมปวดหัวมาก", rom: "phǒm pùat hǔa mâak", fr: "J'ai très mal à la tête." } },
    { id: "th.mai-sa-baai", en: "ไม่สบาย", rom: "mâi sà-baai", fr: "être malade", exemple: { en: "วันนี้ฉันไม่สบาย", rom: "wan-níi chǎn mâi sà-baai", fr: "Je suis malade aujourd'hui." } },
    { id: "th.pen-khai", en: "เป็นไข้", rom: "pen khâi", fr: "avoir de la fièvre", exemple: { en: "ลูกเป็นไข้สองวันแล้ว", rom: "lûuk pen khâi sǎawng wan láew", fr: "Mon enfant a de la fièvre depuis deux jours." } },
    { id: "th.yaa", en: "ยา", rom: "yaa", fr: "médicament", exemple: { en: "กินยาหลังอาหาร", rom: "kin yaa lǎng aa-hǎan", fr: "Prenez le médicament après le repas." } },
    { id: "th.thaawng-sia", en: "ท้องเสีย", rom: "tháawng sǐa", fr: "avoir la diarrhée", exemple: { en: "ผมท้องเสียตั้งแต่เช้า", rom: "phǒm tháawng sǐa tâng-tàae cháao", fr: "J'ai la diarrhée depuis ce matin." } },
    { id: "th.chuai-duai", en: "ช่วยด้วย", rom: "chûai dûai", fr: "au secours", exemple: { en: "ช่วยด้วยโทรเรียกรถพยาบาล", rom: "chûai dûai thoo rîak rót-phá-yaa-baan", fr: "Au secours, appelez une ambulance !" } },
  ],
  grammaire: `## Avoir mal : ปวด ou เจ็บ ?
| *ปวด* pùat | *เจ็บ* jèp |
|---|---|
| douleur **intérieure**, sourde | douleur **vive**, blessure |
| *ปวดหัว* tête | *เจ็บคอ* gorge (jèp khaaw) |
| *ปวดท้อง* ventre (tháawng) | *เจ็บแผล* plaie (phlǎae) |
| *ปวดฟัน* dents (fan) | *เจ็บขา* jambe |

## Être malade
| | |
|---|---|
| *เป็นหวัด* pen wàt | avoir un rhume |
| *ไอ* ai | tousser |
| *คลื่นไส้* khlûuen-sâi | avoir la nausée |
| *แพ้…* pháae | être allergique à |

*เป็น* sert à **avoir une maladie**.

## Les médicaments : on les « mange »
*กินยา**วันละสามครั้ง*** (wan lá sǎam khráng) — trois fois par jour ; *ก่อนอาหาร* avant le repas ; *ก่อนนอน* au coucher

## Les pharmacies
*ร้านขายยา* (ráan khǎai yaa) : le pharmacien conseille et parle souvent anglais. Ambulance : **1669**.

*หายไวๆ นะ* (hǎai wai wai ná) — Remets-toi vite !`,
  romanisation: {"ปวด":"pùat","เจ็บคอ":"jèp khaaw","ปวดท้อง":"pùat tháawng","เป็นไข้":"pen khâi","ช่วยด้วย":"chûai dûai","ช่วยด้วยครับ":"chûai dûai khráp","ช่วยด้วยค่ะ":"chûai dûai khâ","ผมปวดท้อง":"phǒm pùat tháawng","ฉันปวดท้อง":"chǎn pùat tháawng"},
  exercices: [
    { type: "trous", question: "ผม___หัวมาก", indice: "ai mal", reponses: ["ปวด"] },
    { type: "paires", paires: [["ปวดหัว", "avoir mal à la tête"], ["ไม่สบาย", "être malade"], ["เป็นไข้", "avoir de la fièvre"], ["ยา", "médicament"], ["ท้องเสีย", "avoir la diarrhée"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Mal de gorge", options: ["เจ็บคอ", "ปวดท้อง", "เป็นไข้"], reponse: "เจ็บคอ" },
    { type: "ordre", question: "J'ai très mal à la tête.", mots: ["ผม", "ปวดหัว", "มาก"], reponses: ["ผม ปวดหัว มาก"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« วันละสามครั้ง »", options: ["trois fois par jour", "tous les trois jours", "pendant trois jours"], reponse: "trois fois par jour" },
    { type: "dictee", audio: "วันนี้ฉันไม่สบาย", traduction: "Je suis malade aujourd'hui.", reponses: ["วันนี้ฉันไม่สบาย"] },
    { type: "traduction", sens: "fr-en", question: "Au secours !", reponses: ["ช่วยด้วย / ช่วยด้วยครับ / ช่วยด้วยค่ะ"] },
    { type: "ecoute", audio: "ลูกเป็นไข้สองวันแล้ว", traduction: "Mon enfant a de la fièvre depuis deux jours.", options: ["ลูกเป็นไข้สองวันแล้ว", "กินยาหลังอาหาร", "ผมท้องเสียตั้งแต่เช้า"], reponse: "ลูกเป็นไข้สองวันแล้ว" },
    { type: "traduction", sens: "fr-en", question: "J'ai mal au ventre.", reponses: ["ปวดท้อง / ผมปวดท้อง / ฉันปวดท้อง"] },
    { type: "ordre", question: "Au secours, appelez une ambulance !", mots: ["ช่วยด้วย", "โทร", "เรียก", "รถพยาบาล"], reponses: ["ช่วยด้วย โทร เรียก รถพยาบาล"] },
    { type: "dictee", audio: "ผมท้องเสียตั้งแต่เช้า", traduction: "J'ai la diarrhée depuis ce matin.", reponses: ["ผมท้องเสียตั้งแต่เช้า"] },
  ],
});
