Cours.lecon("thai", {
  id: "b1-u07-l01",
  titre: "ได้ เป็น ไหว ทัน ออก",
  objectifs: ["Distinguer cinq « pouvoir »", "Dire qu'on n'y arrive pas", "Comprendre les verbes de résultat"],
  vocabulaire: [
    { id: "th.waai-naam-pen", en: "ว่ายน้ำเป็น", rom: "wâai-náam pen", fr: "savoir nager", exemple: { en: "ลูกผมว่ายน้ำเป็นแล้ว", rom: "lûuk phǒm wâai-náam pen láaeo", fr: "Mon enfant sait déjà nager." } },
    { id: "th.wai", en: "ไหว", rom: "wǎi", fr: "avoir la force de", exemple: { en: "ผมเดินไม่ไหวแล้ว", rom: "phǒm dooen mâi wǎi láaeo", fr: "Je n'ai plus la force de marcher." } },
    { id: "th.than", en: "ทัน", rom: "than", fr: "à temps", exemple: { en: "เราไปไม่ทันรถไฟ", rom: "rao pai mâi than rót-fai", fr: "Nous n'arriverons pas à temps pour le train." } },
    { id: "th.nuek-aawk", en: "นึกออก", rom: "núek àawk", fr: "se rappeler, trouver", exemple: { en: "ผมนึกชื่อเขาไม่ออก", rom: "phǒm núek chûue khǎo mâi àawk", fr: "Je n'arrive pas à retrouver son nom." } },
    { id: "th.maawng-hen", en: "มองเห็น", rom: "maawng hěn", fr: "voir (y arriver)", exemple: { en: "ฉันมองไม่เห็นป้าย", rom: "chǎn maawng mâi hěn pâai", fr: "Je ne vois pas le panneau." } },
    { id: "th.haa-jooe-b1-u07-l01", en: "หาเจอ", rom: "hǎa jooe", fr: "trouver", exemple: { en: "คุณหากุญแจเจอไหม", rom: "khun hǎa kun-jaae jooe mái", fr: "Avez-vous trouvé la clé ?" } },
    { id: "th.naawn-lap", en: "นอนหลับ", rom: "naawn làp", fr: "dormir (y arriver)", exemple: { en: "เมื่อคืนผมนอนไม่หลับ", rom: "mûuea-khuuen phǒm naawn mâi làp", fr: "La nuit dernière, je n'ai pas réussi à dormir." } },
  ],
  grammaire: `## Cinq « pouvoir »
| Mot | Sens | Exemple |
|---|---|---|
| *ได้* | possible, permis | *ไปได้* on peut y aller |
| *เป็น* | avoir appris | *ขับรถเป็น* (khàp rót pen) savoir conduire |
| *ไหว* | en avoir la force | *กินไม่ไหว* je n'en peux plus (de manger) |
| *ทัน* | à temps | *ไปทัน* arriver à temps |
| *ออก* | y arriver (penser, lire) | *อ่านออก* (àan àawk) savoir lire, déchiffrer |

Le mot se place **après** le verbe, et la négation *ไม่* juste **avant lui** : *เดิน**ไม่**ไหว*.

## L'action et son résultat
Le thaï sépare l'essai et la réussite :
| Essai | Réussite |
|---|---|
| *มอง* regarder | *มอง**เห็น*** voir |
| *ฟัง* écouter | *ฟัง**รู้เรื่อง*** (fang rúu rûeang) comprendre |
| *หา* chercher | *หา**เจอ*** trouver |
| *นอน* se coucher | *นอน**หลับ*** dormir |

*ฟัง**ไม่**รู้เรื่อง* — Je ne comprends pas (ce qu'on dit).

## Le complément se glisse entre les deux
*หา**กุญแจ**ไม่เจอ* (hǎa kun-jaae mâi jooe) — ne pas trouver la clé`,
  romanisation: {"เป็น":"pen","ไหว":"wǎi","ไปไม่ทัน":"pai mâi than","ไปไม่เป็น":"pai mâi pen","ไปไม่ออก":"pai mâi àawk","นอนไม่หลับ":"naawn mâi làp","ผมนอนไม่หลับ":"phǒm naawn mâi làp","ฉันนอนไม่หลับ":"chǎn naawn mâi làp"},
  exercices: [
    { type: "trous", question: "ผมว่ายน้ำไม่___", indice: "je n'ai jamais appris", reponses: ["เป็น"] },
    { type: "paires", paires: [["ว่ายน้ำเป็น", "savoir nager"], ["ไหว", "avoir la force de"], ["ทัน", "à temps"], ["นึกออก", "se rappeler, trouver"], ["มองเห็น", "voir (y arriver)"]] },
    { type: "trous", question: "เหนื่อยมาก เดินไม่___แล้ว", indice: "plus la force", reponses: ["ไหว"] },
    { type: "ordre", question: "Mon enfant sait déjà nager.", mots: ["ลูก", "ผม", "ว่ายน้ำ", "เป็น", "แล้ว"], reponses: ["ลูก ผม ว่ายน้ำ เป็น แล้ว"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous êtes en retard pour le bus :", options: ["ไปไม่ทัน", "ไปไม่เป็น", "ไปไม่ออก"], reponse: "ไปไม่ทัน" },
    { type: "dictee", audio: "ผมเดินไม่ไหวแล้ว", traduction: "Je n'ai plus la force de marcher.", reponses: ["ผมเดินไม่ไหวแล้ว"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« หากุญแจไม่เจอ »", options: ["Je ne trouve pas la clé.", "Je ne cherche pas la clé.", "J'ai trouvé la clé."], reponse: "Je ne trouve pas la clé." },
    { type: "ecoute", audio: "เราไปไม่ทันรถไฟ", traduction: "Nous n'arriverons pas à temps pour le train.", options: ["เราไปไม่ทันรถไฟ", "ผมนึกชื่อเขาไม่ออก", "ฉันมองไม่เห็นป้าย"], reponse: "เราไปไม่ทันรถไฟ" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas réussi à dormir.", reponses: ["นอนไม่หลับ / ผมนอนไม่หลับ / ฉันนอนไม่หลับ"] },
    { type: "ordre", question: "La nuit dernière, je n'ai pas réussi à dormir.", mots: ["เมื่อคืน", "ผม", "นอน", "ไม่", "หลับ"], reponses: ["เมื่อคืน ผม นอน ไม่ หลับ"] },
    { type: "dictee", audio: "คุณหากุญแจเจอไหม", traduction: "Avez-vous trouvé la clé ?", reponses: ["คุณหากุญแจเจอไหม"] },
  ],
});
