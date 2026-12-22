Cours.lecon("thai", {
  id: "a1-u09-l01",
  titre: "Demander son chemin",
  objectifs: ["Demander son chemin", "Comprendre gauche et droite", "Prendre un taxi"],
  vocabulaire: [
    { id: "th.pai-thaang-nai", en: "ไปทางไหน", rom: "pai thaang nǎi", fr: "par où va-t-on", exemple: { en: "สถานีรถไฟไปทางไหน", rom: "sà-thǎa-nii rót-fai pai thaang nǎi", fr: "Par où va-t-on à la gare ?" } },
    { id: "th.liao-saai", en: "เลี้ยวซ้าย", rom: "líao sáai", fr: "tourner à gauche", exemple: { en: "เลี้ยวซ้ายที่ไฟแดง", rom: "líao sáai thîi fai-daaeng", fr: "Tournez à gauche au feu rouge." } },
    { id: "th.liao-khwaa", en: "เลี้ยวขวา", rom: "líao khwǎa", fr: "tourner à droite", exemple: { en: "แล้วเลี้ยวขวานะครับ", rom: "láew líao khwǎa ná khráp", fr: "Puis tournez à droite." } },
    { id: "th.trong-pai", en: "ตรงไป", rom: "trong pai", fr: "tout droit", exemple: { en: "เดินตรงไปสองร้อยเมตร", rom: "dooen trong pai sǎawng ráauy méet", fr: "Marchez tout droit sur deux cents mètres." } },
    { id: "th.glai", en: "ใกล้", rom: "glâi", fr: "près", note: "Attention : ไกล (glai), ton moyen, veut dire « loin » !", exemple: { en: "โรงแรมอยู่ใกล้ทะเล", rom: "roong-raaem yùu glâi thá-lee", fr: "L'hôtel est près de la mer." } },
    { id: "th.jaawt-thii-nii", en: "จอดที่นี่", rom: "jàawt thîi-nîi", fr: "arrêtez-vous ici", exemple: { en: "จอดที่นี่ได้เลยครับ", rom: "jàawt thîi-nîi dâi looei khráp", fr: "Vous pouvez vous arrêter ici." } },
  ],
  grammaire: `## Près ou loin ? Tout est dans le ton
| | Ton | Sens |
|---|---|---|
| *ใกล้* **glâi** | descendant | **près** |
| *ไกล* **glai** | moyen | **loin** |

## Se déplacer
| Thaï | Français |
|---|---|
| *ไป…* pai | aller à (sans préposition !) |
| *ไป…ยังไง* yang-ngai | comment aller à… ? |
| *ใช้เวลานานไหม* chái wee-laa naan mái | c'est long ? |
| *ข้ามถนน* khâam thà-nǒn | traverser la rue |

## Où ? position + nom
*หน้า* (nâa) devant, *หลัง* (lǎng) derrière, *ข้าง* (khâang) à côté de, *ใน* (nai) dans, *บน* (bon) sur, *ใต้* (tâai) sous

## En taxi, en tuk-tuk
- *ไปสนามบินครับ* (pai sà-nǎam-bin khráp) — À l'aéroport.
- *เปิดมิเตอร์ด้วย* (pòoet mí-tôoe dûai) — Mettez le compteur.
- Pour un tuk-tuk ou un moto-taxi, fixez le prix **avant**.

## En : นั่ง
***นั่ง**รถไฟไป* (nâng rót-fai pai) — y aller en train (« assis »)`,
  romanisation: {"เลี้ยวขวา":"líao khwǎa","เลี้ยวซ้าย":"líao sáai","ตรงไป":"trong pai","ไปสนามบินครับ":"pai sà-nǎam-bin khráp","ไปสนามบินค่ะ":"pai sà-nǎam-bin khâ","ไปสนามบิน":"pai sà-nǎam-bin","โรงแรมอยู่ใกล้ทะเล":"roong-raaem yùu glâi thá-lee"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ใกล้ » (glâi)", options: ["près", "loin", "à gauche"], reponse: "près" },
    { type: "paires", paires: [["ไปทางไหน", "par où va-t-on"], ["เลี้ยวซ้าย", "tourner à gauche"], ["เลี้ยวขวา", "tourner à droite"], ["ตรงไป", "tout droit"], ["ใกล้", "près"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« tournez à droite »", options: ["เลี้ยวขวา", "เลี้ยวซ้าย", "ตรงไป"], reponse: "เลี้ยวขวา" },
    { type: "ordre", question: "Par où va-t-on à la gare ?", mots: ["สถานี", "รถไฟ", "ไปทางไหน"], reponses: ["สถานี รถไฟ ไปทางไหน"] },
    { type: "trous", question: "เดิน___สองร้อยเมตร", indice: "tout droit", reponses: ["ตรงไป"] },
    { type: "dictee", audio: "เลี้ยวซ้ายที่ไฟแดง", traduction: "Tournez à gauche au feu rouge.", reponses: ["เลี้ยวซ้ายที่ไฟแดง"] },
    { type: "traduction", sens: "fr-en", question: "À l'aéroport, s'il vous plaît.", reponses: ["ไปสนามบินครับ / ไปสนามบินค่ะ / ไปสนามบิน"] },
    { type: "ecoute", audio: "แล้วเลี้ยวขวานะครับ", traduction: "Puis tournez à droite.", options: ["แล้วเลี้ยวขวานะครับ", "เดินตรงไปสองร้อยเมตร", "โรงแรมอยู่ใกล้ทะเล"], reponse: "แล้วเลี้ยวขวานะครับ" },
    { type: "traduction", sens: "fr-en", question: "L'hôtel est près de la mer.", reponses: ["โรงแรมอยู่ใกล้ทะเล"] },
    { type: "ordre", question: "Vous pouvez vous arrêter ici.", mots: ["จอดที่นี่", "ได้", "เลย", "ครับ"], reponses: ["จอดที่นี่ ได้ เลย ครับ"] },
    { type: "dictee", audio: "โรงแรมอยู่ใกล้ทะเล", traduction: "L'hôtel est près de la mer.", reponses: ["โรงแรมอยู่ใกล้ทะเล"] },
  ],
});
