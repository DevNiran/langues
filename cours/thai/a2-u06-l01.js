Cours.lecon("thai", {
  id: "a2-u06-l01",
  titre: "En voyage",
  objectifs: ["Réserver un hôtel", "Acheter un billet", "Signaler un problème"],
  vocabulaire: [
    { id: "th.haawng-waang", en: "ห้องว่าง", rom: "hâawng wâang", fr: "chambre libre", exemple: { en: "คืนนี้มีห้องว่างไหม", rom: "khuuen níi mii hâawng wâang mái", fr: "Avez-vous une chambre libre pour ce soir ?" } },
    { id: "th.jaawng", en: "จอง", rom: "jaawng", fr: "réserver", exemple: { en: "ผมจองห้องไว้แล้ว", rom: "phǒm jaawng hâawng wái láew", fr: "J'ai réservé une chambre." } },
    { id: "th.tua-a2-u06-l01", en: "ตั๋ว", rom: "tǔa", fr: "billet", exemple: { en: "ตั๋วไปอยุธยาสองใบ", rom: "tǔa pai à-yút-thá-yaa sǎawng bai", fr: "Deux billets pour Ayutthaya." } },
    { id: "th.sia", en: "เสีย", rom: "sǐa", fr: "en panne / cassé", exemple: { en: "แอร์เสียครับ", rom: "aae sǐa khráp", fr: "La climatisation est en panne." } },
    { id: "th.nang-sue-dooen-thaang", en: "หนังสือเดินทาง", rom: "nǎng-sǔe dooen-thaang", fr: "passeport", exemple: { en: "ขอดูหนังสือเดินทางครับ", rom: "khǎaw duu nǎng-sǔe dooen-thaang khráp", fr: "Votre passeport, s'il vous plaît." } },
    { id: "th.thiao", en: "เที่ยว", rom: "thîao", fr: "se promener / visiter", exemple: { en: "วันนี้ไปเที่ยวไหนดี", rom: "wan-níi pai thîao nǎi dii", fr: "Où va-t-on se promener aujourd'hui ?" } },
  ],
  grammaire: `## À l'hôtel
| Thaï | Français |
|---|---|
| *คืนละเท่าไร* khuuen lá thâo-rai | combien la nuit ? |
| *ห้องเดี่ยว / ห้องคู่* dìao / khûu | chambre simple / double |
| *รวมอาหารเช้าไหม* ruam aa-hǎan cháao mái | petit-déjeuner compris ? |
| *รหัสไวไฟอะไร* rá-hàt wai-fai à-rai | le code du wifi ? |

## Le mot ละ : par
*วัน**ละ**ร้อยบาท* (wan lá ráauy bàat) — cent bahts **par** jour

## Transports
*รถไฟ* train, *รถทัวร์* (rót-thua) car longue distance, *เรือ* (ruea) bateau, *สองแถว* (sǎawng-thǎaew) camionnette à deux bancs
- *ออกกี่โมง* (àawk gìi moong) — Départ à quelle heure ?
- *ถึงกี่โมง* (thǔeng gìi moong) — Arrivée ?

## Au temple
Épaules et genoux **couverts**, chaussures **enlevées**, ne pointez pas les pieds vers le Bouddha. Une femme ne touche pas un moine.

## Problèmes
*…หาย* (hǎai) perdu : *กระเป๋าหาย* ; *…เสีย* en panne. Police touristique : **1155**.`,
  romanisation: {"เสีย":"sǐa","จอง":"jaawng","มีห้องว่างไหม":"mii hâawng wâang mái","มีห้องว่างไหมครับ":"mii hâawng wâang mái khráp","มีห้องว่างไหมคะ":"mii hâawng wâang mái khá"},
  exercices: [
    { type: "trous", question: "แอร์___ครับ", indice: "en panne", reponses: ["เสีย"] },
    { type: "paires", paires: [["ห้องว่าง", "chambre libre"], ["จอง", "réserver"], ["ตั๋ว", "billet"], ["เสีย", "en panne / cassé"], ["หนังสือเดินทาง", "passeport"]] },
    { type: "trous", question: "ผม___ห้องไว้แล้ว", indice: "ai réservé", reponses: ["จอง"] },
    { type: "ordre", question: "Avez-vous une chambre libre pour ce soir ?", mots: ["คืนนี้", "มี", "ห้องว่าง", "ไหม"], reponses: ["คืนนี้ มี ห้องว่าง ไหม"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« คืนละเท่าไร »", options: ["combien la nuit ?", "combien de nuits ?", "quelle nuit ?"], reponse: "combien la nuit ?" },
    { type: "dictee", audio: "ผมจองห้องไว้แล้ว", traduction: "J'ai réservé une chambre.", reponses: ["ผมจองห้องไว้แล้ว"] },
    { type: "traduction", sens: "fr-en", question: "Avez-vous une chambre libre ?", reponses: ["มีห้องว่างไหม / มีห้องว่างไหมครับ / มีห้องว่างไหมคะ"] },
    { type: "ecoute", audio: "ตั๋วไปอยุธยาสองใบ", traduction: "Deux billets pour Ayutthaya.", options: ["ตั๋วไปอยุธยาสองใบ", "แอร์เสียครับ", "ขอดูหนังสือเดินทางครับ"], reponse: "ตั๋วไปอยุธยาสองใบ" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Au temple, il faut", options: ["se déchausser", "garder son chapeau", "parler fort"], reponse: "se déchausser" },
    { type: "ordre", question: "Où va-t-on se promener aujourd'hui ?", mots: ["วันนี้", "ไป", "เที่ยว", "ไหน", "ดี"], reponses: ["วันนี้ ไป เที่ยว ไหน ดี"] },
    { type: "dictee", audio: "ขอดูหนังสือเดินทางครับ", traduction: "Votre passeport, s'il vous plaît.", reponses: ["ขอดูหนังสือเดินทางครับ"] },
  ],
});
