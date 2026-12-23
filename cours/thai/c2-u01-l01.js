Cours.lecon("thai", {
  id: "c2-u01-l01",
  titre: "L'implicite : lire entre les lignes",
  objectifs: ["Lire un sourire", "Comprendre un refus voilé", "Préserver la face"],
  vocabulaire: [
    { id: "th.yim", en: "ยิ้ม", rom: "yím", fr: "sourire", exemple: { en: "คนไทยยิ้มง่าย", rom: "khon thai yím ngâai", fr: "Les Thaïlandais sourient facilement." } },
    { id: "th.sia-naa", en: "เสียหน้า", rom: "sǐa nâa", fr: "perdre la face", exemple: { en: "อย่าทำให้เขาเสียหน้า", rom: "yàa tham hâi khǎo sǐa nâa", fr: "Ne lui fais pas perdre la face." } },
    { id: "th.wai-khraao-naa", en: "ไว้คราวหน้า", rom: "wái khraao nâa", fr: "une prochaine fois (= non)", note: "Refus poli.", exemple: { en: "ไว้คราวหน้าก็แล้วกัน", rom: "wái khraao nâa kâaw láew kan", fr: "Disons une prochaine fois." } },
    { id: "th.pra-chot", en: "ประชด", rom: "prà-chót", fr: "ironiser", exemple: { en: "เขาพูดประชด", rom: "khǎo phûut prà-chót", fr: "Il parle avec ironie." } },
    { id: "th.rak-saa-naam-jai", en: "รักษาน้ำใจ", rom: "rák-sǎa náam-jai", fr: "ménager les sentiments (de quelqu'un)", exemple: { en: "เขาพูดเพื่อรักษาน้ำใจคุณ", rom: "khǎo phûut phûea rák-sǎa náam-jai khun", fr: "Il a dit cela pour ménager tes sentiments." } },
    { id: "th.phuut-aawm", en: "พูดอ้อม", rom: "phûut âawm", fr: "parler par détours", exemple: { en: "อย่าพูดอ้อมเลย", rom: "yàa phûut âawm looei", fr: "Ne tourne pas autour du pot." } },
  ],
  grammaire: `## Un sourire, plusieurs sens
| | |
|---|---|
| *ยิ้มทัก* yím thák | salutation |
| *ยิ้มแห้ง* yím hâaeng | sourire « sec », gêné |
| *ยิ้มสู้* yím sûu | sourire pour tenir bon |
| *ยิ้มเยาะ* yím yáw | sourire moqueur |

Un sourire après une maladresse veut souvent dire « je suis **désolé** », pas « je me moque ».

## Entre les lignes
| On dit | On veut dire |
|---|---|
| *ไว้คราวหน้านะ* | non |
| *เดี๋ยวดูก่อน* (dǐao duu kàawn) | sans doute non |
| *แล้วแต่* | je ne suis pas d'accord, mais soit |
| *ไม่เป็นไร* | c'est oublié… ou n'insiste pas |

Hausser la voix fait perdre la face **à celui qui crie**. *ใจเย็นๆ !*

## Refuser sans blesser
Remerciez, donnez une raison, laissez une porte ouverte : *ขอบคุณมาก แต่วันนี้ไม่ว่าง ไว้คราวหน้านะ* — Merci beaucoup, mais je suis pris aujourd'hui ; une prochaine fois.`,
  romanisation: {"หน้า":"nâa","เขาพูดประชด":"khǎo phûut prà-chót"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ไว้คราวหน้านะ »", options: ["un refus poli", "un rendez-vous ferme", "une menace"], reponse: "un refus poli" },
    { type: "paires", paires: [["ยิ้ม", "sourire"], ["เสียหน้า", "perdre la face"], ["ไว้คราวหน้า", "une prochaine fois (= non)"], ["ประชด", "ironiser"], ["รักษาน้ำใจ", "ménager les sentiments (de quelqu'un)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un sourire après une bêtise veut souvent dire", options: ["je suis désolé", "je me moque", "je suis fier"], reponse: "je suis désolé" },
    { type: "ordre", question: "Les Thaïlandais sourient facilement.", mots: ["คน", "ไทย", "ยิ้ม", "ง่าย"], reponses: ["คน ไทย ยิ้ม ง่าย"] },
    { type: "trous", question: "อย่าทำให้เขาเสีย___", indice: "la face", reponses: ["หน้า"] },
    { type: "dictee", audio: "อย่าทำให้เขาเสียหน้า", traduction: "Ne lui fais pas perdre la face.", reponses: ["อย่าทำให้เขาเสียหน้า"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ยิ้มแห้ง »", options: ["sourire gêné", "grand sourire joyeux", "sourire moqueur"], reponse: "sourire gêné" },
    { type: "ecoute", audio: "เขาพูดประชด", traduction: "Il parle avec ironie.", options: ["เขาพูดประชด", "เขาพูดเพื่อรักษาน้ำใจคุณ", "อย่าพูดอ้อมเลย"], reponse: "เขาพูดประชด" },
    { type: "traduction", sens: "fr-en", question: "Il parle avec ironie.", reponses: ["เขาพูดประชด"] },
    { type: "ordre", question: "Ne tourne pas autour du pot.", mots: ["อย่า", "พูดอ้อม", "เลย"], reponses: ["อย่า พูดอ้อม เลย"] },
    { type: "dictee", audio: "เขาพูดเพื่อรักษาน้ำใจคุณ", traduction: "Il a dit cela pour ménager tes sentiments.", reponses: ["เขาพูดเพื่อรักษาน้ำใจคุณ"] },
  ],
});
