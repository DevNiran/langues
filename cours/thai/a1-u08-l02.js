Cours.lecon("thai", {
  id: "a1-u08-l02",
  titre: "Au marché",
  objectifs: ["Demander un prix", "Négocier avec le sourire", "Choisir une taille ou une couleur"],
  vocabulaire: [
    { id: "th.phaaeng", en: "แพง", rom: "phaaeng", fr: "cher", exemple: { en: "แพงไปหน่อยนะครับ", rom: "phaaeng pai nòi ná khráp", fr: "C'est un peu trop cher." } },
    { id: "th.lot", en: "ลด", rom: "lót", fr: "baisser (un prix)", exemple: { en: "ลดได้ไหมคะ", rom: "lót dâi mái khá", fr: "Pouvez-vous baisser le prix ?" } },
    { id: "th.thuuk", en: "ถูก", rom: "thùuk", fr: "bon marché / correct", exemple: { en: "ร้านนี้ถูกมาก", rom: "ráan níi thùuk mâak", fr: "Ce magasin est très bon marché." } },
    { id: "th.suue", en: "ซื้อ", rom: "súue", fr: "acheter", note: "Aussi : chemisier, t-shirt.", exemple: { en: "ฉันอยากซื้อเสื้อ", rom: "chǎn yàak súue sûea", fr: "Je voudrais acheter une chemise." } },
    { id: "th.yai-gwaa", en: "ใหญ่กว่า", rom: "yài gwàa", fr: "plus grand", exemple: { en: "มีไซส์ใหญ่กว่านี้ไหม", rom: "mii sái yài gwàa níi mái", fr: "Y a-t-il une taille au-dessus ?" } },
    { id: "th.sii", en: "สี", rom: "sǐi", fr: "couleur", exemple: { en: "มีสีอื่นไหมครับ", rom: "mii sǐi ùuen mái khráp", fr: "Y a-t-il une autre couleur ?" } },
  ],
  grammaire: `## Au marché
1. *อันนี้เท่าไร* (an níi thâo-rai) — Combien ?
2. *แพงจัง !* (phaaeng jang) — Oh, que c'est cher !
3. *ลดได้ไหม* (lót dâi mái) — Vous pouvez baisser ?
4. *สองร้อยได้ไหม* (sǎawng ráauy dâi mái) — Deux cents, ça va ?
5. *โอเค เอาอันนี้* — D'accord, je le prends.

Toujours avec le **sourire**. Pas dans les centres commerciaux.

## Trop : adjectif + (เกิน)ไป
*แพง**ไป***, *ใหญ่**เกินไป*** (yài gooen pai) — trop grand

## Les couleurs : สี +
| | |
|---|---|
| *สีแดง* sǐi daaeng | rouge |
| *สีดำ* sǐi dam | noir |
| *สีขาว* sǐi khǎao | blanc |
| *สีเขียว* sǐi khǐao | vert |
| *สีฟ้า* sǐi fáa | bleu ciel |
| *สีเหลือง* sǐi lǔeang | jaune |

## Je regarde seulement
*ดูก่อนนะครับ* (duu gàawn ná khráp)`,
  romanisation: {"ลด":"lót","แพงไป":"phaaeng pai","แพงเกินไป":"phaaeng gooen pai","แพงไปครับ":"phaaeng pai khráp","แพงไปค่ะ":"phaaeng pai khâ","ลดได้ไหม":"lót dâi mái","ลดได้ไหมครับ":"lót dâi mái khráp","ลดได้ไหมคะ":"lót dâi mái khá","ลดราคาได้ไหม":"lót raa-khaa dâi mái"},
  exercices: [
    { type: "trous", question: "___ได้ไหมคะ", indice: "baisser", reponses: ["ลด"] },
    { type: "paires", paires: [["แพง", "cher"], ["ลด", "baisser (un prix)"], ["ถูก", "bon marché / correct"], ["ซื้อ", "acheter"], ["ใหญ่กว่า", "plus grand"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« แพงไป »", options: ["trop cher", "pas cher", "moins cher"], reponse: "trop cher" },
    { type: "ordre", question: "C'est un peu trop cher.", mots: ["แพง", "ไป", "หน่อย", "นะ", "ครับ"], reponses: ["แพง ไป หน่อย นะ ครับ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« สีขาว »", options: ["blanc", "noir", "rouge"], reponse: "blanc" },
    { type: "dictee", audio: "ลดได้ไหมคะ", traduction: "Pouvez-vous baisser le prix ?", reponses: ["ลดได้ไหมคะ"] },
    { type: "traduction", sens: "fr-en", question: "C'est trop cher.", reponses: ["แพงไป / แพงเกินไป / แพงไปครับ / แพงไปค่ะ"] },
    { type: "ecoute", audio: "ร้านนี้ถูกมาก", traduction: "Ce magasin est très bon marché.", options: ["ร้านนี้ถูกมาก", "ฉันอยากซื้อเสื้อ", "มีไซส์ใหญ่กว่านี้ไหม"], reponse: "ร้านนี้ถูกมาก" },
    { type: "traduction", sens: "fr-en", question: "Pouvez-vous baisser le prix ?", reponses: ["ลดได้ไหม / ลดได้ไหมครับ / ลดได้ไหมคะ / ลดราคาได้ไหม"] },
    { type: "ordre", question: "Y a-t-il une autre couleur ?", mots: ["มี", "สี", "อื่น", "ไหม", "ครับ"], reponses: ["มี สี อื่น ไหม ครับ"] },
    { type: "dictee", audio: "มีไซส์ใหญ่กว่านี้ไหม", traduction: "Y a-t-il une taille au-dessus ?", reponses: ["มีไซส์ใหญ่กว่านี้ไหม"] },
  ],
});
