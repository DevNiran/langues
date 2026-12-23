Cours.lecon("thai", {
  id: "a2-u08-l04",
  titre: "เร็วๆ, เกินไป, พอ : la manière et le degré",
  objectifs: ["Dire comment on fait", "Dire trop et assez", "Employer le signe ๆ"],
  vocabulaire: [
    { id: "th.chaa-chaa", en: "ช้าๆ", rom: "cháa cháa", fr: "lentement", exemple: { en: "คุณยายเดินช้าๆ", rom: "khun yaai dooen cháa cháa", fr: "Grand-mère marche lentement." } },
    { id: "th.kooen-pai", en: "เกินไป", rom: "kooen pai", fr: "trop", exemple: { en: "เพลงนี้ดังเกินไป", rom: "phleeng níi dang kooen pai", fr: "Cette musique est trop forte." } },
    { id: "th.phaaw-a2-u08-l04", en: "พอ", rom: "phaaw", fr: "assez / suffire", exemple: { en: "เรามีเงินพอไหม", rom: "rao mii ngooen phaaw mái", fr: "Avons-nous assez d'argent ?" } },
    { id: "th.yaang-dii", en: "อย่างดี", rom: "yàang dii", fr: "bien / avec soin", exemple: { en: "เขาทำงานอย่างดี", rom: "khǎo tham ngaan yàang dii", fr: "Il fait bien son travail." } },
    { id: "th.nit-noi", en: "นิดหน่อย", rom: "nít nòi", fr: "un petit peu", exemple: { en: "ผมพูดไทยได้นิดหน่อย", rom: "phǒm phûut thai dâai nít nòi", fr: "Je parle un petit peu thaï." } },
    { id: "th.kueap", en: "เกือบ", rom: "kùeap", fr: "presque", exemple: { en: "ข้าวเกือบสุกแล้ว", rom: "khâao kùeap sùk láew", fr: "Le riz est presque cuit." } },
  ],
  grammaire: `## Le signe ๆ répète le mot
*ช้า**ๆ*** se lit *cháa cháa*. Il transforme un adjectif en manière : *เร็ว* rapide → *เร็ว**ๆ*** vite !

## Verbe + adjectif
*พูด**เก่ง*** (phûut kèng) parler bien ; *ขับรถ**เร็ว*** (khàp rót reo) conduire vite. Plus soigné, avec *อย่าง* : *พูด**อย่างชัดเจน*** (phûut yàang chát-jeen) parler clairement.

## Le degré
| Thaï | Sens |
|---|---|
| *น้อยเกินไป* náauy kooen pai | trop peu |
| *นิดหน่อย* | un petit peu |
| *พอ* | assez |
| *มาก* | très, beaucoup |
| *มากเกินไป* mâak kooen pai | beaucoup trop |

À l'oral, *เกินไป* devient souvent *ไป* : *แพง**ไป*** (phaaeng pai) — trop cher.

## Plusieurs personnes
*ๆ* marque aussi le pluriel : *เด็ก**ๆ*** (dèk dèk) les enfants, *เพื่อน**ๆ*** (phûean phûean) les amis`,
  romanisation: {"เกินไป":"kooen pai","ไป":"pai","พอ":"phaaw","ผมพูดไทยได้นิดหน่อย":"phǒm phûut thai dâai nít nòi","ฉันพูดไทยได้นิดหน่อย":"chǎn phûut thai dâai nít nòi","ผมพูดภาษาไทยได้นิดหน่อย":"phǒm phûut phaa-sǎa-thai dâai nít nòi","ฉันพูดภาษาไทยได้นิดหน่อย":"chǎn phûut phaa-sǎa-thai dâai nít nòi"},
  exercices: [
    { type: "trous", question: "เพลงนี้ดัง___", indice: "trop", reponses: ["เกินไป / ไป"] },
    { type: "paires", paires: [["ช้าๆ", "lentement"], ["เกินไป", "trop"], ["พอ", "assez / suffire"], ["อย่างดี", "bien / avec soin"], ["นิดหน่อย", "un petit peu"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เร็วๆ » se lit", options: ["reo reo", "reo", "reo sǎawng"], reponse: "reo reo" },
    { type: "ordre", question: "Grand-mère marche lentement.", mots: ["คุณยาย", "เดิน", "ช้าๆ"], reponses: ["คุณยาย เดิน ช้าๆ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« แพงไป »", options: ["trop cher", "pas cher", "aller cher"], reponse: "trop cher" },
    { type: "dictee", audio: "เพลงนี้ดังเกินไป", traduction: "Cette musique est trop forte.", reponses: ["เพลงนี้ดังเกินไป"] },
    { type: "trous", question: "เรามีเงิน___ไหม", indice: "assez", reponses: ["พอ"] },
    { type: "ecoute", audio: "เรามีเงินพอไหม", traduction: "Avons-nous assez d'argent ?", options: ["เรามีเงินพอไหม", "เขาทำงานอย่างดี", "ผมพูดไทยได้นิดหน่อย"], reponse: "เรามีเงินพอไหม" },
    { type: "traduction", sens: "fr-en", question: "Je parle un petit peu thaï.", reponses: ["ผมพูดไทยได้นิดหน่อย / ฉันพูดไทยได้นิดหน่อย / ผมพูดภาษาไทยได้นิดหน่อย / ฉันพูดภาษาไทยได้นิดหน่อย"] },
    { type: "ordre", question: "Le riz est presque cuit.", mots: ["ข้าว", "เกือบ", "สุก", "แล้ว"], reponses: ["ข้าว เกือบ สุก แล้ว"] },
    { type: "dictee", audio: "ผมพูดไทยได้นิดหน่อย", traduction: "Je parle un petit peu thaï.", reponses: ["ผมพูดไทยได้นิดหน่อย"] },
  ],
});
