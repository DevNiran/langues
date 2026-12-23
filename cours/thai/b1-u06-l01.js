Cours.lecon("thai", {
  id: "b1-u06-l01",
  titre: "ถ้า…ก็, ถึง…ก็",
  objectifs: ["Exprimer une condition", "Dire « même si »", "Dire « à moins que »"],
  vocabulaire: [
    { id: "th.thaa", en: "ถ้า", rom: "thâa", fr: "si", exemple: { en: "ถ้าฝนตกเราก็ไม่ไป", rom: "thâa fǒn tòk rao kâaw mâi pai", fr: "S'il pleut, nous n'y allons pas." } },
    { id: "th.kaaw", en: "ก็", rom: "kâaw", fr: "alors, aussi", exemple: { en: "คุณไปผมก็ไป", rom: "khun pai phǒm kâaw pai", fr: "Si vous y allez, j'y vais aussi." } },
    { id: "th.thueng-kaaw", en: "ถึง…ก็", rom: "thǔeng kâaw", fr: "même si", exemple: { en: "ถึงแพงฉันก็จะซื้อ", rom: "thǔeng phaaeng chǎn kâaw jà súue", fr: "Même si c'est cher, je l'achèterai." } },
    { id: "th.maae-waa", en: "แม้ว่า", rom: "máae-wâa", fr: "bien que", exemple: { en: "แม้ว่าเขาเหนื่อยเขายังทำงาน", rom: "máae-wâa khǎo nùeai khǎo yang tham-ngaan", fr: "Bien qu'il soit fatigué, il travaille encore." } },
    { id: "th.naawk-jaak", en: "นอกจาก", rom: "nâawk-jàak", fr: "sauf, à part", exemple: { en: "นอกจากคุณไม่มีใครรู้", rom: "nâawk-jàak khun mâi mii khrai rúu", fr: "À part vous, personne ne le sait." } },
    { id: "th.mai-waa", en: "ไม่ว่า", rom: "mâi-wâa", fr: "peu importe", exemple: { en: "ไม่ว่าจะไปไหนเขาก็มีความสุข", rom: "mâi-wâa jà pai nǎi khǎo kâaw mii khwaam-sùk", fr: "Où qu'il aille, il est heureux." } },
  ],
  grammaire: `## Si : ถ้า … (ก็) …
**ก็** se place après le sujet de la deuxième partie : *ถ้าว่าง ฉัน**ก็**จะไป* (thâa wâang chǎn kâaw jà pai).

À l'oral, ถ้า tombe souvent : *คุณไป ผม**ก็**ไป*.

## Irréel : pas de temps spécial
Le contexte ou *แล้ว, คง* suffisent : *ถ้ารู้ก่อน ผม**คง**ไม่มา**แล้ว*** (thâa rúu kàawn phǒm khong mâi maa láaeo) — Si j'avais su, je ne serais pas venu.

## Concéder
| Oral | Écrit |
|---|---|
| *ถึง … ก็* | *แม้ว่า … แต่ก็* |
| *ทั้งๆ ที่* (tháng tháng thîi) alors que | *อย่างไรก็ตาม* cependant |

## Peu importe : ไม่ว่า … ก็
*ไม่ว่าใคร**ก็**ทำได้* (mâi-wâa khrai kâaw tham dâi) — N'importe qui peut le faire. Plus court : *ใคร**ก็**ทำได้*. De même *อะไรก็ได้* (à-rai kâaw dâi) n'importe quoi, *เมื่อไหร่ก็ได้* n'importe quand.`,
  romanisation: {"ถ้า":"thâa","ก็":"kâaw","อะไรก็ได้":"à-rai kâaw dâi","ไม่อะไรได้":"mâi à-rai dâi","อะไรไม่ได้":"à-rai mâi dâi","ถึงแพงฉันก็จะซื้อ":"thǔeng phaaeng chǎn kâaw jà súue","ถึงแพงผมก็จะซื้อ":"thǔeng phaaeng phǒm kâaw jà súue","ถึงจะแพงฉันก็จะซื้อ":"thǔeng jà phaaeng chǎn kâaw jà súue"},
  exercices: [
    { type: "trous", question: "___ฝนตก เราก็ไม่ไป", indice: "si", reponses: ["ถ้า"] },
    { type: "paires", paires: [["ถ้า", "si"], ["ก็", "alors, aussi"], ["ถึง…ก็", "même si"], ["แม้ว่า", "bien que"], ["นอกจาก", "sauf, à part"]] },
    { type: "trous", question: "คุณไป ผม___ไป", indice: "aussi", reponses: ["ก็"] },
    { type: "ordre", question: "S'il pleut, nous n'y allons pas.", mots: ["ถ้า", "ฝน", "ตก", "เรา", "ก็", "ไม่", "ไป"], reponses: ["ถ้า ฝน ตก เรา ก็ ไม่ ไป"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« N'importe quoi me va. »", options: ["อะไรก็ได้", "ไม่อะไรได้", "อะไรไม่ได้"], reponse: "อะไรก็ได้" },
    { type: "dictee", audio: "คุณไปผมก็ไป", traduction: "Si vous y allez, j'y vais aussi.", reponses: ["คุณไปผมก็ไป"] },
    { type: "traduction", sens: "fr-en", question: "Même si c'est cher, je l'achèterai.", reponses: ["ถึงแพงฉันก็จะซื้อ / ถึงแพงผมก็จะซื้อ / ถึงจะแพงฉันก็จะซื้อ"] },
    { type: "ecoute", audio: "ถึงแพงฉันก็จะซื้อ", traduction: "Même si c'est cher, je l'achèterai.", options: ["ถึงแพงฉันก็จะซื้อ", "แม้ว่าเขาเหนื่อยเขายังทำงาน", "นอกจากคุณไม่มีใครรู้"], reponse: "ถึงแพงฉันก็จะซื้อ" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ถ้ารู้ก่อน ผมคงไม่มาแล้ว »", options: ["Si j'avais su, je ne serais pas venu.", "Je savais, donc je suis venu.", "Si je sais, je viendrai."], reponse: "Si j'avais su, je ne serais pas venu." },
    { type: "ordre", question: "Où qu'il aille, il est heureux.", mots: ["ไม่ว่า", "จะ", "ไป", "ไหน", "เขา", "ก็", "มี", "ความสุข"], reponses: ["ไม่ว่า จะ ไป ไหน เขา ก็ มี ความสุข"] },
    { type: "dictee", audio: "นอกจากคุณไม่มีใครรู้", traduction: "À part vous, personne ne le sait.", reponses: ["นอกจากคุณไม่มีใครรู้"] },
  ],
});
