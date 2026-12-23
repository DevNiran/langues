Cours.lecon("thai", {
  id: "a2-u03-l01",
  titre: "Enchaîner les verbes",
  objectifs: ["Enchaîner deux verbes", "Exprimer la direction", "Exprimer un moyen ou un résultat"],
  vocabulaire: [
    { id: "th.pai-suue", en: "ไปซื้อ", rom: "pai súue", fr: "aller acheter", exemple: { en: "แม่ไปซื้อของที่ตลาด", rom: "mâae pai súue khǎawng thîi tà-làat", fr: "Maman est allée faire des achats au marché." } },
    { id: "th.dooen-maa", en: "เดินมา", rom: "dooen maa", fr: "venir à pied", exemple: { en: "เขาเดินมาโรงเรียน", rom: "khǎo dooen maa roong-rian", fr: "Il vient à l'école à pied." } },
    { id: "th.ao-maa", en: "เอามา", rom: "ao maa", fr: "apporter", exemple: { en: "เอาน้ำมาให้หน่อย", rom: "ao náam maa hâi nòi", fr: "Apporte-moi de l'eau." } },
    { id: "th.glap-baan", en: "กลับบ้าน", rom: "klàp bâan", fr: "rentrer à la maison", exemple: { en: "ผมนั่งแท็กซี่กลับบ้าน", rom: "phǒm nâng tháek-sîi klàp bâan", fr: "Je rentre en taxi." } },
    { id: "th.haa-jooe", en: "หาเจอ", rom: "hǎa jooe", fr: "trouver (à force de chercher)", exemple: { en: "ฉันหากุญแจไม่เจอ", rom: "chǎn hǎa kun-jaae mâi jooe", fr: "Je ne trouve pas mes clés." } },
    { id: "th.chai-a2-u03-l01", en: "ใช้", rom: "chái", fr: "utiliser / avec", exemple: { en: "ใช้ช้อนกินข้าว", rom: "chái cháawn kin khâao", fr: "On mange le riz à la cuillère." } },
  ],
  grammaire: `## Pas de « pour », pas de « et »
Les verbes se **suivent**, dans l'ordre des actions :
*ผม**ไปซื้อ**ข้าว**มากิน*** (phǒm pai súue khâao maa kin) — Je vais acheter du riz pour le manger. (« aller acheter riz venir manger »)

## La direction : ไป ou มา à la fin
| Loin de moi | Vers moi |
|---|---|
| *เดิน**ไป*** aller à pied | *เดิน**มา*** venir à pied |
| *ส่ง**ไป*** (sòng) envoyer | *ส่ง**มา*** m'envoyer |
| *เอา**ไป*** emporter | *เอา**มา*** apporter |

## Encore plus précis
*ขึ้น* (khûen) monter, *ลง* (long) descendre, *เข้า* (khâo) entrer, *ออก* (àawk) sortir :
*เดิน**เข้ามา*** — entrer (vers moi), *วิ่ง**ออกไป*** — sortir en courant

## Le résultat
| | |
|---|---|
| *มอง**เห็น*** maawng hěn | voir |
| *ได้**ยิน*** dâi-yin | entendre |
| *นอน**หลับ*** naawn làp | s'endormir |
| *หา**เจอ*** | trouver |

Négation **devant le dernier** : *นอน**ไม่**หลับ* — ne pas arriver à dormir`,
  romanisation: {"เอามา":"ao maa","เอาไป":"ao pai","เอาลง":"ao long","ไป":"pai","เขาเดินมาโรงเรียน":"khǎo dooen maa roong-rian","ฉันหากุญแจไม่เจอ":"chǎn hǎa kun-jaae mâi jooe","ฉันหากุญแจไม่เจอค่ะ":"chǎn hǎa kun-jaae mâi jooe khâ"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« apporter »", options: ["เอามา", "เอาไป", "เอาลง"], reponse: "เอามา" },
    { type: "paires", paires: [["ไปซื้อ", "aller acheter"], ["เดินมา", "venir à pied"], ["เอามา", "apporter"], ["กลับบ้าน", "rentrer à la maison"], ["หาเจอ", "trouver (à force de chercher)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« นอนไม่หลับ »", options: ["ne pas arriver à dormir", "ne pas vouloir dormir", "dormir longtemps"], reponse: "ne pas arriver à dormir" },
    { type: "ordre", question: "Maman est allée faire des achats au marché.", mots: ["แม่", "ไปซื้อ", "ของ", "ที่", "ตลาด"], reponses: ["แม่ ไปซื้อ ของ ที่ ตลาด"] },
    { type: "trous", question: "แม่___ซื้อของที่ตลาด", indice: "est allée", reponses: ["ไป"] },
    { type: "dictee", audio: "เขาเดินมาโรงเรียน", traduction: "Il vient à l'école à pied.", reponses: ["เขาเดินมาโรงเรียน"] },
    { type: "traduction", sens: "fr-en", question: "Il vient à l'école à pied.", reponses: ["เขาเดินมาโรงเรียน"] },
    { type: "ecoute", audio: "เอาน้ำมาให้หน่อย", traduction: "Apporte-moi de l'eau.", options: ["เอาน้ำมาให้หน่อย", "ผมนั่งแท็กซี่กลับบ้าน", "ฉันหากุญแจไม่เจอ"], reponse: "เอาน้ำมาให้หน่อย" },
    { type: "traduction", sens: "fr-en", question: "Je ne trouve pas mes clés. (femme)", reponses: ["ฉันหากุญแจไม่เจอ / ฉันหากุญแจไม่เจอค่ะ"] },
    { type: "ordre", question: "On mange le riz à la cuillère.", mots: ["ใช้", "ช้อน", "กิน", "ข้าว"], reponses: ["ใช้ ช้อน กิน ข้าว"] },
    { type: "dictee", audio: "ฉันหากุญแจไม่เจอ", traduction: "Je ne trouve pas mes clés.", reponses: ["ฉันหากุญแจไม่เจอ"] },
  ],
});
