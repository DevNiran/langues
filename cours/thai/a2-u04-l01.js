Cours.lecon("thai", {
  id: "a2-u04-l01",
  titre: "Les connecteurs",
  objectifs: ["Donner une raison", "Opposer deux idées", "Poser une condition"],
  vocabulaire: [
    { id: "th.phraw", en: "เพราะ", rom: "phráw", fr: "parce que", exemple: { en: "ฉันไม่ไปเพราะฝนตก", rom: "chǎn mâi pai phráw fǒn tòk", fr: "Je n'y vais pas parce qu'il pleut." } },
    { id: "th.taae", en: "แต่", rom: "tàae", fr: "mais", exemple: { en: "แพงแต่อร่อย", rom: "phaaeng tàae à-ràauy", fr: "C'est cher, mais c'est bon." } },
    { id: "th.thaa", en: "ถ้า", rom: "thâa", fr: "si", exemple: { en: "ถ้าว่างมาหาผมนะ", rom: "thâa wâang maa hǎa phǒm ná", fr: "Si tu es libre, viens me voir." } },
    { id: "th.gaaw-looei", en: "ก็เลย", rom: "gâaw looei", fr: "du coup / alors", exemple: { en: "รถติดก็เลยมาสาย", rom: "rót tìt gâaw looei maa sǎai", fr: "Il y avait des bouchons, du coup je suis en retard." } },
    { id: "th.ruue", en: "หรือ", rom: "rǔue", fr: "ou", exemple: { en: "ชาหรือกาแฟคะ", rom: "chaa rǔue gaa-faae khá", fr: "Thé ou café ?" } },
    { id: "th.gap", en: "กับ", rom: "gàp", fr: "avec / et", exemple: { en: "ไปเที่ยวกับเพื่อน", rom: "pai thîao gàp phûean", fr: "Sortir avec des amis." } },
  ],
  grammaire: `## Relier
| Sens | Mot |
|---|---|
| et (noms) | *กับ* gàp, *และ* láe (écrit) |
| et puis | *แล้วก็* |
| ou | *หรือ* |
| mais | *แต่* |
| parce que | *เพราะ(ว่า)* |
| du coup | *ก็เลย* |
| si | *ถ้า* |
| pour que | *เพื่อ* phûea |
| bien que | *ถึงแม้* thǔeng-máae |

## ก็ : le petit mot invisible
Dans la seconde partie, **avant le verbe**, après le sujet :
*ถ้าฝนตก ผม**ก็**ไม่ไป* (thâa fǒn tòk phǒm gâaw mâi pai) — S'il pleut, (alors) je n'y vais pas.

Il veut aussi dire « aussi » : *ผม**ก็**ชอบ* — Moi **aussi**, j'aime.

## Quand
| | |
|---|---|
| *เมื่อ* mûea | quand (passé, écrit) |
| *ตอน* taawn | au moment où |
| *เวลา* wee-laa | chaque fois que |

***ตอน**เด็ก* (taawn dèk) — quand j'étais enfant`,
  romanisation: {"เพราะ":"phráw","เพราะว่า":"phráw-wâa","แต่":"tàae","ก็":"gâaw","ชาหรือกาแฟ":"chaa rǔue gaa-faae","ชาหรือกาแฟคะ":"chaa rǔue gaa-faae khá","ชาหรือกาแฟครับ":"chaa rǔue gaa-faae khráp"},
  exercices: [
    { type: "trous", question: "ฉันไม่ไป___ฝนตก", indice: "parce que", reponses: ["เพราะ / เพราะว่า"] },
    { type: "paires", paires: [["เพราะ", "parce que"], ["แต่", "mais"], ["ถ้า", "si"], ["ก็เลย", "du coup / alors"], ["หรือ", "ou"]] },
    { type: "trous", question: "แพง___อร่อย", indice: "mais", reponses: ["แต่"] },
    { type: "ordre", question: "Je n'y vais pas parce qu'il pleut.", mots: ["ฉัน", "ไม่", "ไป", "เพราะ", "ฝน", "ตก"], reponses: ["ฉัน ไม่ ไป เพราะ ฝน ตก"] },
    { type: "trous", question: "ผม___ชอบ", indice: "aussi", reponses: ["ก็"] },
    { type: "dictee", audio: "แพงแต่อร่อย", traduction: "C'est cher, mais c'est bon.", reponses: ["แพงแต่อร่อย"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« รถติดก็เลยมาสาย »", options: ["les bouchons m'ont mis en retard", "je suis venu tôt malgré les bouchons", "ma voiture est garée"], reponse: "les bouchons m'ont mis en retard" },
    { type: "ecoute", audio: "ถ้าว่างมาหาผมนะ", traduction: "Si tu es libre, viens me voir.", options: ["ถ้าว่างมาหาผมนะ", "รถติดก็เลยมาสาย", "ชาหรือกาแฟคะ"], reponse: "ถ้าว่างมาหาผมนะ" },
    { type: "traduction", sens: "fr-en", question: "Thé ou café ?", reponses: ["ชาหรือกาแฟ / ชาหรือกาแฟคะ / ชาหรือกาแฟครับ"] },
    { type: "ordre", question: "Sortir avec des amis.", mots: ["ไป", "เที่ยว", "กับ", "เพื่อน"], reponses: ["ไป เที่ยว กับ เพื่อน"] },
    { type: "dictee", audio: "ชาหรือกาแฟคะ", traduction: "Thé ou café ?", reponses: ["ชาหรือกาแฟคะ"] },
  ],
});
