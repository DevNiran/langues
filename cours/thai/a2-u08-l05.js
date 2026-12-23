Cours.lecon("thai", {
  id: "a2-u08-l05",
  titre: "ฮัลโหล : téléphoner et écrire",
  objectifs: ["Commencer un appel", "Demander quelqu'un", "Laisser un message"],
  vocabulaire: [
    { id: "th.han-loo", en: "ฮัลโหล", rom: "han-lǒo", fr: "allô", exemple: { en: "ฮัลโหลขอสายคุณมานีครับ", rom: "han-lǒo khǎaw sǎai khun maa-nii khráp", fr: "Allô, je voudrais parler à Mani." } },
    { id: "th.thoo", en: "โทร", rom: "thoo", fr: "téléphoner", exemple: { en: "เดี๋ยวโทรกลับนะ", rom: "dǐao thoo klàp ná", fr: "Je te rappelle tout de suite." } },
    { id: "th.rap-saai", en: "รับสาย", rom: "ráp sǎai", fr: "décrocher", exemple: { en: "ทำไมเธอไม่รับสาย", rom: "tham-mai thooe mâi ráp sǎai", fr: "Pourquoi tu ne décroches pas ?" } },
    { id: "th.booe-thoo", en: "เบอร์โทร", rom: "booe thoo", fr: "numéro de téléphone", exemple: { en: "ขอเบอร์โทรหน่อยได้ไหม", rom: "khǎaw booe thoo nòi dâi mái", fr: "Je peux avoir ton numéro ?" } },
    { id: "th.faak-khaaw-khwaam", en: "ฝากข้อความ", rom: "fàak khâaw-khwaam", fr: "laisser un message", exemple: { en: "จะฝากข้อความไหมคะ", rom: "jà fàak khâaw-khwaam mái khá", fr: "Voulez-vous laisser un message ?" } },
    { id: "th.mai-dai-yin", en: "ไม่ได้ยิน", rom: "mâi dâi yin", fr: "ne pas entendre", exemple: { en: "ขอโทษครับผมไม่ได้ยิน", rom: "khǎaw-thôot khráp phǒm mâi dâi yin", fr: "Pardon, je n'entends pas." } },
  ],
  grammaire: `## Un appel, étape par étape
| Étape | Phrase |
|---|---|
| répondre | *ฮัลโหล สวัสดีครับ* |
| demander quelqu'un | *ขอสายคุณ… หน่อยครับ* |
| qui appelle ? | *จากไหนคะ* jàak nǎi khá |
| faire patienter | *รอสักครู่ค่ะ* raaw sàk khrûu khâ |
| finir | *แค่นี้นะครับ* khâae níi ná khráp |

## Problèmes
- *สายหลุด* (sǎai lùt) — ça a coupé
- *สายไม่ว่าง* (sǎai mâi wâang) — c'est occupé
- *แบตหมด* (bàaet mòt) — plus de batterie

## Écrire : LINE plutôt que l'e-mail
En Thaïlande, tout le monde emploie LINE : *ส่ง**ไลน์**มานะ* (sòng lai maa ná) — Envoie-moi un LINE. *ข้อความ* = message ; *อีเมล* (ii-meeo) = e-mail.

## ได้ยิน ou ฟัง ?
*ฟัง* (fang) écouter ; *ได้ยิน* (dâi yin) entendre`,
  romanisation: {"สาย":"sǎai","โทร":"thoo","แค่นี้นะครับ":"khâae níi ná khráp","รอสักครู่ครับ":"raaw sàk khrûu khráp","ขอสายครับ":"khǎaw sǎai khráp","จะฝากข้อความไหมคะ":"jà fàak khâaw-khwaam mái khá","จะฝากข้อความไหมครับ":"jà fàak khâaw-khwaam mái khráp","จะฝากข้อความไหม":"jà fàak khâaw-khwaam mái"},
  exercices: [
    { type: "trous", question: "ฮัลโหล ขอ___คุณมานีครับ", indice: "la ligne (parler à)", reponses: ["สาย"] },
    { type: "paires", paires: [["ฮัลโหล", "allô"], ["โทร", "téléphoner"], ["รับสาย", "décrocher"], ["เบอร์โทร", "numéro de téléphone"], ["ฝากข้อความ", "laisser un message"]] },
    { type: "trous", question: "เดี๋ยว___กลับนะ", indice: "téléphoner", reponses: ["โทร"] },
    { type: "ordre", question: "Allô, je voudrais parler à Mani.", mots: ["ฮัลโหล", "ขอ", "สาย", "คุณ", "มานี", "ครับ"], reponses: ["ฮัลโหล ขอ สาย คุณ มานี ครับ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« สายหลุด »", options: ["ça a coupé", "c'est occupé", "plus de batterie"], reponse: "ça a coupé" },
    { type: "dictee", audio: "เดี๋ยวโทรกลับนะ", traduction: "Je te rappelle tout de suite.", reponses: ["เดี๋ยวโทรกลับนะ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour finir l'appel :", options: ["แค่นี้นะครับ", "รอสักครู่ครับ", "ขอสายครับ"], reponse: "แค่นี้นะครับ" },
    { type: "ecoute", audio: "ทำไมเธอไม่รับสาย", traduction: "Pourquoi tu ne décroches pas ?", options: ["ทำไมเธอไม่รับสาย", "ขอเบอร์โทรหน่อยได้ไหม", "จะฝากข้อความไหมคะ"], reponse: "ทำไมเธอไม่รับสาย" },
    { type: "traduction", sens: "fr-en", question: "Voulez-vous laisser un message ?", reponses: ["จะฝากข้อความไหมคะ / จะฝากข้อความไหมครับ / จะฝากข้อความไหม"] },
    { type: "ordre", question: "Pardon, je n'entends pas.", mots: ["ขอโทษ", "ครับ", "ผม", "ไม่ได้ยิน"], reponses: ["ขอโทษ ครับ ผม ไม่ได้ยิน"] },
    { type: "dictee", audio: "จะฝากข้อความไหมคะ", traduction: "Voulez-vous laisser un message ?", reponses: ["จะฝากข้อความไหมคะ"] },
  ],
});
