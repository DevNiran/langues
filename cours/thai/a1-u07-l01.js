Cours.lecon("thai", {
  id: "a1-u07-l01",
  titre: "Quelle heure est-il ?",
  objectifs: ["Demander l'heure", "Dire l'heure à la thaïe", "Connaître l'heure officielle"],
  vocabulaire: [
    { id: "th.gii-moong", en: "กี่โมง", rom: "kìi moong", fr: "quelle heure", exemple: { en: "ตอนนี้กี่โมงแล้ว", rom: "taawn-níi kìi moong láew", fr: "Quelle heure est-il ?" } },
    { id: "th.moong-chaao", en: "โมงเช้า", rom: "moong cháao", fr: "heure(s) du matin", exemple: { en: "ผมตื่นเจ็ดโมงเช้า", rom: "phǒm tùuen jèt moong cháao", fr: "Je me réveille à sept heures du matin." } },
    { id: "th.thiang", en: "เที่ยง", rom: "thîang", fr: "midi", exemple: { en: "เจอกันตอนเที่ยง", rom: "jooe kan taawn thîang", fr: "On se voit à midi." } },
    { id: "th.baai", en: "บ่าย", rom: "bàai", fr: "après-midi", exemple: { en: "ประชุมบ่ายสองโมง", rom: "prà-chum bàai sǎawng moong", fr: "Réunion à deux heures de l'après-midi." } },
    { id: "th.thum", en: "ทุ่ม", rom: "thûm", fr: "(heures du soir, de 19 h à 23 h)", note: "2 thûm = 20 h.", exemple: { en: "หนังเริ่มสองทุ่ม", rom: "nǎng rôoem sǎawng thûm", fr: "Le film commence à vingt heures." } },
    { id: "th.khrueng", en: "ครึ่ง", rom: "khrûeng", fr: "demie", exemple: { en: "หกโมงครึ่งเจอกัน", rom: "hòk moong khrûeng jooe kan", fr: "On se voit à six heures et demie." } },
  ],
  grammaire: `## La journée en morceaux de six heures
| Moment | Modèle | Exemple |
|---|---|---|
| 1 h – 5 h | *ตี* + nombre | 3 h = *ตีสาม* tii sǎam |
| 6 h – 11 h | nombre + *โมงเช้า* | 8 h = *แปดโมงเช้า* |
| 12 h | *เที่ยง* | |
| 13 h | *บ่ายโมง* | bàai moong |
| 14 h – 15 h | *บ่าย* + nombre + *โมง* | 14 h = *บ่ายสองโมง* |
| 16 h – 18 h | nombre + *โมงเย็น* yen | 17 h = *ห้าโมงเย็น* |
| 19 h – 23 h | nombre + *ทุ่ม* | 20 h = *สองทุ่ม* |
| 0 h | *เที่ยงคืน* | thîang khuuen |

Le soir, on **repart de 1** : 19 h = *หนึ่งทุ่ม*. Autrefois, on frappait un tambour (*ทุ่ม*) la nuit et un gong (*โมง*) le jour.

## L'heure officielle, plus simple
nombre sur 24 + *นาฬิกา* (naa-lí-kaa) : 20 h = *ยี่สิบนาฬิกา* — gares, radio.

## Et les minutes
*สองทุ่ม**ยี่สิบนาที*** (sǎawng thûm yîi-sìp naa-thii) — 20 h 20`,
  romanisation: {"บ่ายสองโมง":"bàai sǎawng moong","สองทุ่ม":"sǎawng thûm","ตีสอง":"tii sǎawng","กี่โมงแล้ว":"kìi moong láew","ตอนนี้กี่โมง":"taawn-níi kìi moong","ตอนนี้กี่โมงแล้ว":"taawn-níi kìi moong láew","กี่โมง":"kìi moong","เที่ยง":"thîang"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« สองทุ่ม »", options: ["20 h", "14 h", "2 h"], reponse: "20 h" },
    { type: "paires", paires: [["กี่โมง", "quelle heure"], ["โมงเช้า", "heure(s) du matin"], ["เที่ยง", "midi"], ["บ่าย", "après-midi"], ["ทุ่ม", "(heures du soir, de 19 h à 23 h)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ตีสาม »", options: ["3 h du matin", "15 h", "21 h"], reponse: "3 h du matin" },
    { type: "ordre", question: "Quelle heure est-il ?", mots: ["ตอนนี้", "กี่โมง", "แล้ว"], reponses: ["ตอนนี้ กี่โมง แล้ว"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "14 h", options: ["บ่ายสองโมง", "สองทุ่ม", "ตีสอง"], reponse: "บ่ายสองโมง" },
    { type: "dictee", audio: "ผมตื่นเจ็ดโมงเช้า", traduction: "Je me réveille à sept heures du matin.", reponses: ["ผมตื่นเจ็ดโมงเช้า"] },
    { type: "traduction", sens: "fr-en", question: "Quelle heure est-il ?", reponses: ["กี่โมงแล้ว / ตอนนี้กี่โมง / ตอนนี้กี่โมงแล้ว / กี่โมง"] },
    { type: "ecoute", audio: "เจอกันตอนเที่ยง", traduction: "On se voit à midi.", options: ["เจอกันตอนเที่ยง", "ประชุมบ่ายสองโมง", "หนังเริ่มสองทุ่ม"], reponse: "เจอกันตอนเที่ยง" },
    { type: "trous", question: "เจอกันตอน___", indice: "midi", reponses: ["เที่ยง"] },
    { type: "ordre", question: "On se voit à six heures et demie.", mots: ["หก", "โมง", "ครึ่ง", "เจอ", "กัน"], reponses: ["หก โมง ครึ่ง เจอ กัน"] },
    { type: "dictee", audio: "หนังเริ่มสองทุ่ม", traduction: "Le film commence à vingt heures.", reponses: ["หนังเริ่มสองทุ่ม"] },
  ],
});
