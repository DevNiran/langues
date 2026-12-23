Cours.lecon("thai", {
  id: "a2-u06-l01",
  titre: "À l'hôtel",
  objectifs: ["Réserver une chambre", "Demander le prix et les services", "Signaler un problème"],
  vocabulaire: [
    { id: "th.haawng-waang", en: "ห้องว่าง", rom: "hâawng wâang", fr: "chambre libre", exemple: { en: "คืนนี้มีห้องว่างไหม", rom: "khuuen níi mii hâawng wâang mái", fr: "Avez-vous une chambre libre pour ce soir ?" } },
    { id: "th.jaawng", en: "จอง", rom: "jaawng", fr: "réserver", exemple: { en: "ผมจองห้องไว้แล้ว", rom: "phǒm jaawng hâawng wái láew", fr: "J'ai réservé une chambre." } },
    { id: "th.sia", en: "เสีย", rom: "sǐa", fr: "en panne / cassé", exemple: { en: "แอร์เสียครับ", rom: "aae sǐa khráp", fr: "La climatisation est en panne." } },
    { id: "th.nang-sue-dooen-thaang", en: "หนังสือเดินทาง", rom: "nǎng-sǔe dooen-thaang", fr: "passeport", exemple: { en: "ขอดูหนังสือเดินทางครับ", rom: "khǎaw duu nǎng-sǔe dooen-thaang khráp", fr: "Votre passeport, s'il vous plaît." } },
    { id: "th.kun-jaae", en: "กุญแจ", rom: "kun-jaae", fr: "clé", exemple: { en: "กุญแจห้องอยู่ไหนคะ", rom: "kun-jaae hâawng yùu nǎi khá", fr: "Où est la clé de la chambre ?" } },
    { id: "th.phaa-chet-tua", en: "ผ้าเช็ดตัว", rom: "phâa chét tua", fr: "serviette de bain", exemple: { en: "ขอผ้าเช็ดตัวอีกผืนครับ", rom: "khǎaw phâa chét tua ìik phǔuen khráp", fr: "Une autre serviette, s'il vous plaît." } },
  ],
  grammaire: `## À la réception
| Thaï | Français |
|---|---|
| *คืนละเท่าไร* khuuen lá thâo-rai | combien la nuit ? |
| *ห้องเดี่ยว / ห้องคู่* dìao / khûu | chambre simple / double |
| *รวมอาหารเช้าไหม* ruam aa-hǎan cháao mái | petit-déjeuner compris ? |
| *รหัสไวไฟอะไร* rá-hàt wai-fai à-rai | le code du wifi ? |

## Le mot ละ : par
*วัน**ละ**ร้อยบาท* (wan lá ráauy bàat) — cent bahts **par** jour

## Signaler un problème : chose + problème
| | |
|---|---|
| *…เสีย* sǐa | en panne |
| *…หาย* hǎai | perdu : *กุญแจหาย* |
| *…ไม่ไหล* mâi lǎi | ne coule pas : *น้ำไม่ไหล* |
| *…เสียงดัง* sǐang dang | bruyant : *ห้องข้างๆเสียงดัง* |

## Demander un service
***ช่วย**…**หน่อย*** : *ช่วยเรียกแท็กซี่หน่อย* (chûai rîak tháek-sîi nòi) — Pouvez-vous appeler un taxi ?`,
  romanisation: {"เสีย":"sǐa","จอง":"jaawng","มีห้องว่างไหม":"mii hâawng wâang mái","มีห้องว่างไหมครับ":"mii hâawng wâang mái khráp","มีห้องว่างไหมคะ":"mii hâawng wâang mái khá"},
  exercices: [
    { type: "trous", question: "แอร์___ครับ", indice: "en panne", reponses: ["เสีย"] },
    { type: "paires", paires: [["ห้องว่าง", "chambre libre"], ["จอง", "réserver"], ["เสีย", "en panne / cassé"], ["หนังสือเดินทาง", "passeport"], ["กุญแจ", "clé"]] },
    { type: "trous", question: "ผม___ห้องไว้แล้ว", indice: "ai réservé", reponses: ["จอง"] },
    { type: "ordre", question: "Avez-vous une chambre libre pour ce soir ?", mots: ["คืนนี้", "มี", "ห้องว่าง", "ไหม"], reponses: ["คืนนี้ มี ห้องว่าง ไหม"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« คืนละเท่าไร »", options: ["combien la nuit ?", "combien de nuits ?", "quelle nuit ?"], reponse: "combien la nuit ?" },
    { type: "dictee", audio: "ผมจองห้องไว้แล้ว", traduction: "J'ai réservé une chambre.", reponses: ["ผมจองห้องไว้แล้ว"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« กุญแจหาย »", options: ["la clé est perdue", "la clé est cassée", "la clé est ici"], reponse: "la clé est perdue" },
    { type: "ecoute", audio: "แอร์เสียครับ", traduction: "La climatisation est en panne.", options: ["แอร์เสียครับ", "ขอดูหนังสือเดินทางครับ", "กุญแจห้องอยู่ไหนคะ"], reponse: "แอร์เสียครับ" },
    { type: "traduction", sens: "fr-en", question: "Avez-vous une chambre libre ?", reponses: ["มีห้องว่างไหม / มีห้องว่างไหมครับ / มีห้องว่างไหมคะ"] },
    { type: "ordre", question: "Une autre serviette, s'il vous plaît.", mots: ["ขอ", "ผ้าเช็ดตัว", "อีก", "ผืน", "ครับ"], reponses: ["ขอ ผ้าเช็ดตัว อีก ผืน ครับ"] },
    { type: "dictee", audio: "กุญแจห้องอยู่ไหนคะ", traduction: "Où est la clé de la chambre ?", reponses: ["กุญแจห้องอยู่ไหนคะ"] },
  ],
});
