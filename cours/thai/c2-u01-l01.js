Cours.lecon("thai", {
  id: "c2-u01-l01",
  titre: "L'implicite et les jeux de sons",
  objectifs: ["Lire un sourire", "Comprendre un refus voilé", "Goûter les jeux de mots"],
  vocabulaire: [
    { id: "th.yim", en: "ยิ้ม", rom: "yím", fr: "sourire", exemple: { en: "คนไทยยิ้มง่าย", rom: "khon thai yím ngâai", fr: "Les Thaïlandais sourient facilement." } },
    { id: "th.sia-naa", en: "เสียหน้า", rom: "sǐa nâa", fr: "perdre la face", exemple: { en: "อย่าทำให้เขาเสียหน้า", rom: "yàa tham hâi khǎo sǐa nâa", fr: "Ne lui fais pas perdre la face." } },
    { id: "th.wai-khraao-naa", en: "ไว้คราวหน้า", rom: "wái khraao nâa", fr: "une prochaine fois (= non)", note: "Refus poli.", exemple: { en: "ไว้คราวหน้าก็แล้วกัน", rom: "wái khraao nâa gâaw láew gan", fr: "Disons une prochaine fois." } },
    { id: "th.kham-phuan", en: "คำผวน", rom: "kham phǔan", fr: "contrepèterie", exemple: { en: "คนไทยชอบเล่นคำผวน", rom: "khon thai châawp lên kham phǔan", fr: "Les Thaïlandais aiment les contrepèteries." } },
    { id: "th.sa-nuk", en: "สนุก", rom: "sà-nùk", fr: "amusant", exemple: { en: "ทำงานให้สนุกนะ", rom: "tham-ngaan hâi sà-nùk ná", fr: "Travaille en t'amusant." } },
    { id: "th.pra-chot", en: "ประชด", rom: "prà-chót", fr: "ironiser", exemple: { en: "เขาพูดประชด", rom: "khǎo phûut prà-chót", fr: "Il parle avec ironie." } },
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
| *เดี๋ยวดูก่อน* (dǐao duu gàawn) | sans doute non |
| *แล้วแต่* | je ne suis pas d'accord, mais soit |
| *ไม่เป็นไร* | c'est oublié… ou n'insiste pas |

Hausser la voix fait perdre la face **à celui qui crie**. *ใจเย็นๆ !*

## Jouer avec les sons
**คำผวน** : on échange les rimes de deux syllabes ; le résultat est souvent grivois.

Le virelangue des tons : *ใครขายไข่ไก่* (khrai khǎai khài gài) — « Qui vend des œufs de poule ? »

*ไม้ใหม่ไม่ไหม้* (mái mài mâi mâi) — « Le bois neuf ne brûle pas » : quatre fois « mai », trois tons.`,
  romanisation: {"หน้า":"nâa","เขาพูดประชด":"khǎo phûut prà-chót"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ไว้คราวหน้านะ »", options: ["un refus poli", "un rendez-vous ferme", "une menace"], reponse: "un refus poli" },
    { type: "paires", paires: [["ยิ้ม", "sourire"], ["เสียหน้า", "perdre la face"], ["ไว้คราวหน้า", "une prochaine fois (= non)"], ["คำผวน", "contrepèterie"], ["สนุก", "amusant"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un sourire après une bêtise veut souvent dire", options: ["je suis désolé", "je me moque", "je suis fier"], reponse: "je suis désolé" },
    { type: "ordre", question: "Les Thaïlandais sourient facilement.", mots: ["คน", "ไทย", "ยิ้ม", "ง่าย"], reponses: ["คน ไทย ยิ้ม ง่าย"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ใครขายไข่ไก่ »", options: ["Qui vend des œufs de poule ?", "Qui a perdu son coq ?", "Qui mange du poulet ?"], reponse: "Qui vend des œufs de poule ?" },
    { type: "dictee", audio: "อย่าทำให้เขาเสียหน้า", traduction: "Ne lui fais pas perdre la face.", reponses: ["อย่าทำให้เขาเสียหน้า"] },
    { type: "trous", question: "อย่าทำให้เขาเสีย___", indice: "la face", reponses: ["หน้า"] },
    { type: "ecoute", audio: "ไว้คราวหน้าก็แล้วกัน", traduction: "Disons une prochaine fois.", options: ["ไว้คราวหน้าก็แล้วกัน", "คนไทยชอบเล่นคำผวน", "ทำงานให้สนุกนะ"], reponse: "ไว้คราวหน้าก็แล้วกัน" },
    { type: "traduction", sens: "fr-en", question: "Il parle avec ironie.", reponses: ["เขาพูดประชด"] },
    { type: "ordre", question: "Il parle avec ironie.", mots: ["เขา", "พูด", "ประชด"], reponses: ["เขา พูด ประชด"] },
    { type: "dictee", audio: "ทำงานให้สนุกนะ", traduction: "Travaille en t'amusant.", reponses: ["ทำงานให้สนุกนะ"] },
  ],
});
