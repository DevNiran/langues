Cours.lecon("thai", {
  id: "b1-u08-l01",
  titre: "บอกว่า ถามว่า",
  objectifs: ["Rapporter une phrase", "Rapporter une question", "Transmettre un ordre"],
  vocabulaire: [
    { id: "th.baawk-waa", en: "บอกว่า", rom: "bàawk wâa", fr: "dire que", exemple: { en: "เขาบอกว่าจะมาพรุ่งนี้", rom: "khǎo bàawk wâa jà maa phrûng-níi", fr: "Il a dit qu'il viendrait demain." } },
    { id: "th.thaam-waa", en: "ถามว่า", rom: "thǎam wâa", fr: "demander si, demander", exemple: { en: "เธอถามว่าผมชื่ออะไร", rom: "thooe thǎam wâa phǒm chûue à-rai", fr: "Elle a demandé comment je m'appelais." } },
    { id: "th.khit-waa", en: "คิดว่า", rom: "khít wâa", fr: "penser que", exemple: { en: "ผมคิดว่าเขาพูดถูก", rom: "phǒm khít wâa khǎo phûut thùuk", fr: "Je pense qu'il a raison." } },
    { id: "th.dai-yin-waa", en: "ได้ยินว่า", rom: "dâi-yin wâa", fr: "entendre dire que", exemple: { en: "ฉันได้ยินว่าร้านนี้อร่อย", rom: "chǎn dâi-yin wâa ráan níi à-ràwy", fr: "J'ai entendu dire que ce restaurant est bon." } },
    { id: "th.song-sai-waa", en: "สงสัยว่า", rom: "sǒng-sǎi wâa", fr: "se demander, soupçonner que", exemple: { en: "สงสัยว่าเขาลืม", rom: "sǒng-sǎi wâa khǎo luuem", fr: "Il a sans doute oublié." } },
    { id: "th.san-yaa-waa", en: "สัญญาว่า", rom: "sǎn-yaa wâa", fr: "promettre que", exemple: { en: "เขาสัญญาว่าจะช่วย", rom: "khǎo sǎn-yaa wâa jà chûai", fr: "Il a promis d'aider." } },
  ],
  grammaire: `## Un seul mot : ว่า
*ว่า* (wâa) se met après tout verbe de parole ou de pensée : *บอก, ถาม, คิด, รู้, เห็น, ได้ยิน, หวัง* (wǎng, espérer).

**Aucun changement de temps**, et souvent même les mots exacts : *เขาบอก**ว่า** « หิว »*.

## Les questions rapportées
La question garde son mot interrogatif, à sa place : *เขาถามว่าผมไป**ไหน*** (khǎo thǎam wâa phǒm pai nǎi).

« Si » : ***หรือเปล่า*** ou ***ไหม*** à la fin. *ไม่รู้ว่าเขาจะมา**หรือเปล่า*** (mâi rúu wâa khǎo jà maa rǔue plào) — Je ne sais pas s'il viendra.

## Les ordres : ให้, pas ว่า
- *แม่บอก**ให้**กลับบ้าน* (mâae bàawk hâi klàp bâan) — Maman a dit de rentrer.
- *แม่บอก**ว่า**กลับบ้านแล้ว* — Maman a dit qu'elle était rentrée.

## บอก, พูด, เล่า, คุย
| Verbe | Sens |
|---|---|
| *บอก* | dire quelque chose à quelqu'un |
| *พูด* | parler (une langue, en général) |
| *เล่า* (lâo) | raconter |
| *คุย* (khui) | bavarder |`,
  romanisation: {"ว่า":"wâa","ให้":"hâi","ไม่รู้ว่าเขาจะมาหรือเปล่า":"mâi rúu wâa khǎo jà maa rǔue plào","ไม่รู้ถ้าเขาจะมา":"mâi rúu thâa khǎo jà maa","ไม่รู้ให้เขามา":"mâi rúu hâi khǎo maa","เขาสัญญาว่าจะช่วย":"khǎo sǎn-yaa wâa jà chûai","เล่าเรื่อง":"lâo rûeang","บอกเรื่อง":"bàawk rûeang","คุยเรื่อง":"khui rûeang"},
  exercices: [
    { type: "trous", question: "เขาบอก___จะมาพรุ่งนี้", indice: "que", reponses: ["ว่า"] },
    { type: "paires", paires: [["บอกว่า", "dire que"], ["ถามว่า", "demander si, demander"], ["คิดว่า", "penser que"], ["ได้ยินว่า", "entendre dire que"], ["สงสัยว่า", "se demander, soupçonner que"]] },
    { type: "trous", question: "แม่บอก___กลับบ้าน", indice: "de (ordre)", reponses: ["ให้"] },
    { type: "ordre", question: "Il a dit qu'il viendrait demain.", mots: ["เขา", "บอก", "ว่า", "จะ", "มา", "พรุ่งนี้"], reponses: ["เขา บอก ว่า จะ มา พรุ่งนี้"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je ne sais pas s'il viendra. »", options: ["ไม่รู้ว่าเขาจะมาหรือเปล่า", "ไม่รู้ถ้าเขาจะมา", "ไม่รู้ให้เขามา"], reponse: "ไม่รู้ว่าเขาจะมาหรือเปล่า" },
    { type: "dictee", audio: "เธอถามว่าผมชื่ออะไร", traduction: "Elle a demandé comment je m'appelais.", reponses: ["เธอถามว่าผมชื่ออะไร"] },
    { type: "traduction", sens: "fr-en", question: "Il a promis d'aider.", reponses: ["เขาสัญญาว่าจะช่วย"] },
    { type: "ecoute", audio: "ผมคิดว่าเขาพูดถูก", traduction: "Je pense qu'il a raison.", options: ["ผมคิดว่าเขาพูดถูก", "ฉันได้ยินว่าร้านนี้อร่อย", "สงสัยว่าเขาลืม"], reponse: "ผมคิดว่าเขาพูดถูก" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« raconter une histoire »", options: ["เล่าเรื่อง", "บอกเรื่อง", "คุยเรื่อง"], reponse: "เล่าเรื่อง" },
    { type: "ordre", question: "Il a promis d'aider.", mots: ["เขา", "สัญญา", "ว่า", "จะ", "ช่วย"], reponses: ["เขา สัญญา ว่า จะ ช่วย"] },
    { type: "dictee", audio: "สงสัยว่าเขาลืม", traduction: "Il a sans doute oublié.", reponses: ["สงสัยว่าเขาลืม"] },
  ],
});
