Cours.lecon("thai", {
  id: "a1-u02-l01",
  titre: "Syllabes vivantes et mortes",
  objectifs: ["Reconnaître une syllabe vivante ou morte", "Trouver le ton sans accent écrit", "Employer les marques de ton"],
  vocabulaire: [
    { id: "th.maa", en: "มา", rom: "maa", fr: "venir", note: "Syllabe vivante, ton moyen.", exemple: { en: "คุณมากับใคร", rom: "khun maa kàp khrai", fr: "Avec qui viens-tu ?" } },
    { id: "th.rak", en: "รัก", rom: "rák", fr: "aimer", note: "Syllabe morte, voyelle courte : ton haut.", exemple: { en: "ผมรักคุณ", rom: "phǒm rák khun", fr: "Je t'aime." } },
    { id: "th.maak", en: "มาก", rom: "mâak", fr: "beaucoup / très", note: "Syllabe morte, voyelle longue : ton descendant.", exemple: { en: "วันนี้ร้อนมาก", rom: "wan-níi ráawn mâak", fr: "Il fait très chaud aujourd'hui." } },
    { id: "th.paak", en: "ปาก", rom: "pàak", fr: "bouche", note: "Classe moyenne + morte : ton bas.", exemple: { en: "อ้าปากหน่อยครับ", rom: "âa pàak nòi khráp", fr: "Ouvrez un peu la bouche." } },
    { id: "th.hok", en: "หก", rom: "hòk", fr: "six", note: "Classe haute + morte : ton bas.", exemple: { en: "บ้านผมมีหกคน", rom: "bâan phǒm mii hòk khon", fr: "Nous sommes six à la maison." } },
    { id: "th.mai-a1-u02-l01", en: "ไม้", rom: "mái", fr: "bois", note: "Marque ้ sur une classe basse : ton haut.", exemple: { en: "บ้านหลังนี้ทำจากไม้", rom: "bâan lǎng níi tham jàak mái", fr: "Cette maison est en bois." } },
  ],
  grammaire: `## Vivante ou morte ?
| Vivante (on peut la chanter) | Morte (elle s'arrête net) |
|---|---|
| finit par une voyelle **longue** | finit par une voyelle **courte** |
| ou par **m, n, ng, y, w** | ou par **p, t, k** |
| *มา* maa, *กิน* kin | *รัก* rák, *มาก* mâak |

## Le ton **sans** marque
| Classe | Vivante | Morte |
|---|---|---|
| moyenne (*ก ด ต บ ป อ จ*) | moyen | bas |
| haute (*ข ฉ ถ ผ ฝ ส ห*) | **montant** | bas |
| basse (les autres) | moyen | voyelle courte : **haut** ; longue : **descendant** |

## Avec une marque
| Marque | Moyenne, haute | Basse |
|---|---|---|
| *่* mái èek | bas | **descendant** |
| *้* mái thoo | descendant | **haut** |

*๊* (haut) et *๋* (montant) ne vont que sur la classe **moyenne**.

## Un mot sur la romanisation
Il n'existe pas d'orthographe unique. Ce site écrit toujours *ก* avec **k** et le « o ouvert » long avec **aaw** ; ailleurs, vous verrez aussi **g** et **o**. Vos réponses sont acceptées des deux façons.`,
  romanisation: {"ผมรักคุณ":"phǒm rák khun","ผมรักคุณครับ":"phǒm rák khun khráp","มาก":"mâak"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« รัก » est une syllabe", options: ["morte", "vivante", "muette"], reponse: "morte" },
    { type: "paires", paires: [["มา", "venir"], ["รัก", "aimer"], ["มาก", "beaucoup / très"], ["ปาก", "bouche"], ["หก", "six"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une syllabe vivante de classe haute, sans marque, a le ton", options: ["montant", "moyen", "bas"], reponse: "montant" },
    { type: "ordre", question: "Avec qui viens-tu ?", mots: ["คุณ", "มา", "กับ", "ใคร"], reponses: ["คุณ มา กับ ใคร"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« มาก » a le ton", options: ["descendant", "haut", "montant"], reponse: "descendant" },
    { type: "dictee", audio: "ผมรักคุณ", traduction: "Je t'aime.", reponses: ["ผมรักคุณ"] },
    { type: "traduction", sens: "fr-en", question: "Je t'aime. (un homme parle)", reponses: ["ผมรักคุณ / ผมรักคุณครับ"] },
    { type: "ecoute", audio: "วันนี้ร้อนมาก", traduction: "Il fait très chaud aujourd'hui.", options: ["วันนี้ร้อนมาก", "อ้าปากหน่อยครับ", "บ้านผมมีหกคน"], reponse: "วันนี้ร้อนมาก" },
    { type: "trous", question: "วันนี้ร้อน___", indice: "très", reponses: ["มาก"] },
    { type: "ordre", question: "Cette maison est en bois.", mots: ["บ้าน", "หลังนี้", "ทำ", "จาก", "ไม้"], reponses: ["บ้าน หลังนี้ ทำ จาก ไม้"] },
    { type: "dictee", audio: "บ้านผมมีหกคน", traduction: "Nous sommes six à la maison.", reponses: ["บ้านผมมีหกคน"] },
  ],
});
