Cours.lecon("thai", {
  id: "a2-u02-l01",
  titre: "Les modaux",
  objectifs: ["Dire ce qu'on veut faire", "Dire ce qu'on peut faire", "Dire ce qu'on doit faire"],
  vocabulaire: [
    { id: "th.yaak", en: "อยาก", rom: "yàak", fr: "avoir envie de", exemple: { en: "ผมอยากพักผ่อน", rom: "phǒm yàak phák phàawn", fr: "J'ai envie de me reposer." } },
    { id: "th.dai", en: "ได้", rom: "dâi", fr: "pouvoir (après le verbe)", exemple: { en: "คุณว่ายน้ำได้ไหม", rom: "khun wâai náam dâi mái", fr: "Peux-tu nager ?" } },
    { id: "th.taawng", en: "ต้อง", rom: "tâawng", fr: "devoir", exemple: { en: "ผมต้องไปแล้ว", rom: "phǒm tâawng pai láew", fr: "Je dois y aller." } },
    { id: "th.pen-a2-u02-l01", en: "เป็น", rom: "pen", fr: "savoir (faire, après le verbe)", exemple: { en: "ฉันขับรถไม่เป็น", rom: "chǎn khàp rót mâi pen", fr: "Je ne sais pas conduire." } },
    { id: "th.khuan", en: "ควร", rom: "khuan", fr: "devoir (il vaudrait mieux)", exemple: { en: "คุณควรไปหาหมอ", rom: "khun khuan pai hǎa mǎaw", fr: "Tu devrais voir un médecin." } },
    { id: "th.haam", en: "ห้าม", rom: "hâam", fr: "interdit de", exemple: { en: "ห้ามสูบบุหรี่", rom: "hâam sùup bù-rìi", fr: "Interdit de fumer." } },
  ],
  grammaire: `## Avant ou après le verbe ?
| Avant | Après |
|---|---|
| *อยาก* envie | *ได้* pouvoir |
| *ต้อง* devoir | *เป็น* savoir faire (appris) |
| *ควร* devrait | *ไหว* (wǎi) avoir la force |

*ผม**ต้อง**ทำ* / *ผมทำ**ได้***

## La négation
| | |
|---|---|
| ***ไม่**อยากไป* | je n'ai pas envie d'y aller |
| *ไป**ไม่ได้*** | je ne peux pas y aller |
| ***ไม่ต้อง**ไป* | ce n'est **pas la peine** d'y aller |
| *พูด**ไม่เป็น*** | je ne sais pas parler |

## Attention à ได้
- *ไม่ได้ + verbe* : je n'**ai** pas fait
- *verbe + ไม่ได้* : je ne **peux** pas faire

## Vouloir une chose : อยากได้
*อยาก**ได้**รถใหม่* (yàak dâi rót mài) — Je veux une nouvelle voiture.

## Demander la permission
*ถ่ายรูป**ได้ไหม*** (thàai rûup dâi mái) — Puis-je prendre une photo ? — *ได้ !*`,
  romanisation: {"ต้อง":"tâawng","ได้":"dâi","เป็น":"pen","ถ่ายรูปได้ไหม":"thàai rûup dâi mái","ถ่ายรูปได้ไหมครับ":"thàai rûup dâi mái khráp","ถ่ายรูปได้ไหมคะ":"thàai rûup dâi mái khá"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ผมไปไม่ได้ »", options: ["je ne peux pas y aller", "je n'y suis pas allé", "je n'ai pas besoin d'y aller"], reponse: "je ne peux pas y aller" },
    { type: "paires", paires: [["อยาก", "avoir envie de"], ["ได้", "pouvoir (après le verbe)"], ["ต้อง", "devoir"], ["เป็น", "savoir (faire, après le verbe)"], ["ควร", "devoir (il vaudrait mieux)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ไม่ต้อง »", options: ["pas la peine", "interdit", "il faut"], reponse: "pas la peine" },
    { type: "ordre", question: "J'ai envie de me reposer.", mots: ["ผม", "อยาก", "พัก", "ผ่อน"], reponses: ["ผม อยาก พัก ผ่อน"] },
    { type: "trous", question: "ผม___ไปแล้ว", indice: "dois", reponses: ["ต้อง"] },
    { type: "dictee", audio: "คุณว่ายน้ำได้ไหม", traduction: "Peux-tu nager ?", reponses: ["คุณว่ายน้ำได้ไหม"] },
    { type: "trous", question: "คุณว่ายน้ำ___ไหม", indice: "peux", reponses: ["ได้ / เป็น"] },
    { type: "ecoute", audio: "ผมต้องไปแล้ว", traduction: "Je dois y aller.", options: ["ผมต้องไปแล้ว", "ฉันขับรถไม่เป็น", "คุณควรไปหาหมอ"], reponse: "ผมต้องไปแล้ว" },
    { type: "traduction", sens: "fr-en", question: "Puis-je prendre une photo ?", reponses: ["ถ่ายรูปได้ไหม / ถ่ายรูปได้ไหมครับ / ถ่ายรูปได้ไหมคะ"] },
    { type: "ordre", question: "Interdit de fumer.", mots: ["ห้าม", "สูบ", "บุหรี่"], reponses: ["ห้าม สูบ บุหรี่"] },
    { type: "dictee", audio: "คุณควรไปหาหมอ", traduction: "Tu devrais voir un médecin.", reponses: ["คุณควรไปหาหมอ"] },
  ],
});
