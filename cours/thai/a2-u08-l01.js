Cours.lecon("thai", {
  id: "a2-u08-l01",
  titre: "ก่อน, หลังจาก, ตอนที่ : situer dans le temps",
  objectifs: ["Dire avant et après", "Dire quand et pendant", "Dire depuis et pendant combien de temps"],
  vocabulaire: [
    { id: "th.kaawn", en: "ก่อน", rom: "kàawn", fr: "avant (de)", exemple: { en: "ล้างมือก่อนกินข้าว", rom: "láang muue kàawn kin khâao", fr: "Lave-toi les mains avant de manger." } },
    { id: "th.lang-jaak", en: "หลังจาก", rom: "lǎng jàak", fr: "après (que)", exemple: { en: "หลังจากเลิกงานเราไปตลาด", rom: "lǎng jàak lôoek ngaan rao pai tà-làat", fr: "Après le travail, nous allons au marché." } },
    { id: "th.taawn-thii", en: "ตอนที่", rom: "taawn thîi", fr: "quand / au moment où", exemple: { en: "ตอนที่ผมโทรเขานอนอยู่", rom: "taawn thîi phǒm thoo khǎo naawn yùu", fr: "Quand j'ai téléphoné, il dormait." } },
    { id: "th.tang-taae", en: "ตั้งแต่", rom: "tâng-tàae", fr: "depuis", exemple: { en: "เขาป่วยตั้งแต่วันจันทร์", rom: "khǎo pùai tâng-tàae wan-jan", fr: "Il est malade depuis lundi." } },
    { id: "th.maa-laew-a2-u08-l01", en: "มา…แล้ว", rom: "maa… láew", fr: "cela fait… que", exemple: { en: "ผมเรียนภาษาไทยมาสองปีแล้ว", rom: "phǒm rian phaa-sǎa-thai maa sǎawng pii láew", fr: "Cela fait deux ans que j'apprends le thaï." } },
    { id: "th.jon-thueng", en: "จนถึง", rom: "jon thǔeng", fr: "jusqu'à", exemple: { en: "ร้านเปิดจนถึงสี่ทุ่ม", rom: "ráan pòoet jon thǔeng sìi thûm", fr: "Le magasin est ouvert jusqu'à vingt-deux heures." } },
  ],
  grammaire: `## Avant, après, quand
| Thaï | Français |
|---|---|
| *ก่อน* + verbe | avant de |
| *หลังจาก* + verbe | après avoir |
| *ตอนที่* + phrase | quand (un moment) |
| *ระหว่างที่* rá-wàang thîi + phrase | pendant que |

*ก่อน* en **fin** de phrase veut dire « d'abord » : *กินข้าว**ก่อน*** (kin khâao kàawn) — Mangeons d'abord.

## Trois façons de compter le temps
| Français | Thaï |
|---|---|
| depuis lundi | ***ตั้งแต่**วันจันทร์* |
| depuis deux ans | ***มา**สองปี**แล้ว*** |
| il y a deux ans | *สองปี**ที่แล้ว*** sǎawng pii thîi-láew |
| dans deux ans | ***อีก**สองปี* ìik sǎawng pii |

## De… à
***ตั้งแต่**เช้า**จนถึง**เย็น* (tâng-tàae cháao jon thǔeng yen) — du matin au soir`,
  romanisation: {"ก่อน":"kàawn","ตั้งแต่":"tâng-tàae","สองปีที่แล้ว":"sǎawng pii thîi-láew","อีกสองปี":"ìik sǎawng pii","มาสองปีแล้ว":"maa sǎawng pii láew","ผมเรียนภาษาไทยมาสองปีแล้ว":"phǒm rian phaa-sǎa-thai maa sǎawng pii láew","ฉันเรียนภาษาไทยมาสองปีแล้ว":"chǎn rian phaa-sǎa-thai maa sǎawng pii láew"},
  exercices: [
    { type: "trous", question: "ล้างมือ___กินข้าว", indice: "avant de", reponses: ["ก่อน"] },
    { type: "paires", paires: [["ก่อน", "avant (de)"], ["หลังจาก", "après (que)"], ["ตอนที่", "quand / au moment où"], ["ตั้งแต่", "depuis"], ["มา…แล้ว", "cela fait… que"]] },
    { type: "trous", question: "เขาป่วย___วันจันทร์", indice: "depuis", reponses: ["ตั้งแต่"] },
    { type: "ordre", question: "Lave-toi les mains avant de manger.", mots: ["ล้าง", "มือ", "ก่อน", "กิน", "ข้าว"], reponses: ["ล้าง มือ ก่อน กิน ข้าว"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« il y a deux ans »", options: ["สองปีที่แล้ว", "อีกสองปี", "มาสองปีแล้ว"], reponse: "สองปีที่แล้ว" },
    { type: "dictee", audio: "หลังจากเลิกงานเราไปตลาด", traduction: "Après le travail, nous allons au marché.", reponses: ["หลังจากเลิกงานเราไปตลาด"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« กินข้าวก่อน »", options: ["Mangeons d'abord.", "avant de manger", "J'ai déjà mangé."], reponse: "Mangeons d'abord." },
    { type: "ecoute", audio: "ตอนที่ผมโทรเขานอนอยู่", traduction: "Quand j'ai téléphoné, il dormait.", options: ["ตอนที่ผมโทรเขานอนอยู่", "เขาป่วยตั้งแต่วันจันทร์", "ผมเรียนภาษาไทยมาสองปีแล้ว"], reponse: "ตอนที่ผมโทรเขานอนอยู่" },
    { type: "traduction", sens: "fr-en", question: "Cela fait deux ans que j'apprends le thaï.", reponses: ["ผมเรียนภาษาไทยมาสองปีแล้ว / ฉันเรียนภาษาไทยมาสองปีแล้ว"] },
    { type: "ordre", question: "Le magasin est ouvert jusqu'à vingt-deux heures.", mots: ["ร้าน", "เปิด", "จนถึง", "สี่", "ทุ่ม"], reponses: ["ร้าน เปิด จนถึง สี่ ทุ่ม"] },
    { type: "dictee", audio: "ผมเรียนภาษาไทยมาสองปีแล้ว", traduction: "Cela fait deux ans que j'apprends le thaï.", reponses: ["ผมเรียนภาษาไทยมาสองปีแล้ว"] },
  ],
});
