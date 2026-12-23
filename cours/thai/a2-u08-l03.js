Cours.lecon("thai", {
  id: "a2-u08-l03",
  titre: "ทุก, บาง, ไม่มีใคร : tous, certains, personne",
  objectifs: ["Dire chaque et tous", "Dire certains", "Dire quelqu'un et personne"],
  vocabulaire: [
    { id: "th.thuk-khon", en: "ทุกคน", rom: "thúk khon", fr: "tout le monde", exemple: { en: "ทุกคนมาถึงแล้ว", rom: "thúk khon maa thǔeng láew", fr: "Tout le monde est arrivé." } },
    { id: "th.baang-khon", en: "บางคน", rom: "baang khon", fr: "certains (personnes)", exemple: { en: "บางคนไม่กินเผ็ด", rom: "baang khon mâi kin phèt", fr: "Certains ne mangent pas épicé." } },
    { id: "th.mai-mii-khrai", en: "ไม่มีใคร", rom: "mâi mii khrai", fr: "personne", exemple: { en: "ไม่มีใครอยู่บ้าน", rom: "mâi mii khrai yùu bâan", fr: "Il n'y a personne à la maison." } },
    { id: "th.khrai-baang-khon", en: "ใครบางคน", rom: "khrai baang khon", fr: "quelqu'un", exemple: { en: "เขากำลังรอใครบางคน", rom: "khǎo kam-lang raaw khrai baang khon", fr: "Il attend quelqu'un." } },
    { id: "th.a-rai-kaaw-daai", en: "อะไรก็ได้", rom: "à-rai kâaw dâai", fr: "n'importe quoi", exemple: { en: "กินอะไรก็ได้ครับ", rom: "kin à-rai kâaw dâai khráp", fr: "Je mange n'importe quoi." } },
    { id: "th.thang-mot", en: "ทั้งหมด", rom: "tháng mòt", fr: "tout / en tout", exemple: { en: "ทั้งหมดเท่าไรครับ", rom: "tháng mòt thâo-rai khráp", fr: "C'est combien en tout ?" } },
    { id: "th.khon-uuen", en: "คนอื่น", rom: "khon ùuen", fr: "les autres", exemple: { en: "อย่าบอกคนอื่นนะ", rom: "yàa bàawk khon ùuen ná", fr: "Ne le dis pas aux autres." } },
  ],
  grammaire: `## ทุก et บาง + classificateur
| Thaï | Français |
|---|---|
| *ทุก**คน*** thúk khon | chaque personne, tous |
| *ทุก**วัน*** thúk wan | chaque jour |
| *บาง**คน*** baang khon | certaines personnes |
| *บาง**ครั้ง*** baang khráng | parfois |

Jamais *ทุก* tout seul.

## Les mots de question deviennent des indéfinis
| | Question | avec *ไม่มี* | avec *ก็ได้* |
|---|---|---|---|
| *ใคร* | qui ? | personne | n'importe qui |
| *อะไร* | quoi ? | rien | n'importe quoi |
| *ที่ไหน* | où ? | nulle part | n'importe où |

## Rien, dans une phrase
*ผม**ไม่**ได้ซื้อ**อะไร*** (phǒm mâi dâai súue à-rai) — Je n'ai **rien** acheté.

## Tout : ทั้ง ou ทุก ?
*ทั้งวัน* (tháng wan) toute la journée ; *ทุกวัน* (thúk wan) tous les jours`,
  romanisation: {"ทุกคน":"thúk khon","ไม่มีใคร":"mâi mii khrai","ทั้งวัน":"tháng wan","ทุกวัน":"thúk wan","บางวัน":"baang wan","ทั้งหมดเท่าไร":"tháng mòt thâo-rai","ทั้งหมดเท่าไรครับ":"tháng mòt thâo-rai khráp","ทั้งหมดเท่าไรคะ":"tháng mòt thâo-rai khá"},
  exercices: [
    { type: "trous", question: "___มาถึงแล้ว", indice: "tout le monde", reponses: ["ทุกคน"] },
    { type: "paires", paires: [["ทุกคน", "tout le monde"], ["บางคน", "certains (personnes)"], ["ไม่มีใคร", "personne"], ["ใครบางคน", "quelqu'un"], ["อะไรก็ได้", "n'importe quoi"]] },
    { type: "trous", question: "___อยู่บ้าน", indice: "personne", reponses: ["ไม่มีใคร"] },
    { type: "ordre", question: "Tout le monde est arrivé.", mots: ["ทุกคน", "มา", "ถึง", "แล้ว"], reponses: ["ทุกคน มา ถึง แล้ว"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« toute la journée »", options: ["ทั้งวัน", "ทุกวัน", "บางวัน"], reponse: "ทั้งวัน" },
    { type: "dictee", audio: "บางคนไม่กินเผ็ด", traduction: "Certains ne mangent pas épicé.", reponses: ["บางคนไม่กินเผ็ด"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ผมไม่ได้ซื้ออะไร »", options: ["Je n'ai rien acheté.", "Qu'est-ce que je n'ai pas acheté ?", "J'ai acheté n'importe quoi."], reponse: "Je n'ai rien acheté." },
    { type: "ecoute", audio: "ไม่มีใครอยู่บ้าน", traduction: "Il n'y a personne à la maison.", options: ["ไม่มีใครอยู่บ้าน", "เขากำลังรอใครบางคน", "กินอะไรก็ได้ครับ"], reponse: "ไม่มีใครอยู่บ้าน" },
    { type: "traduction", sens: "fr-en", question: "C'est combien en tout ?", reponses: ["ทั้งหมดเท่าไร / ทั้งหมดเท่าไรครับ / ทั้งหมดเท่าไรคะ / ทั้งหมดเท่าไหร่ / ทั้งหมดเท่าไหร่ครับ / ทั้งหมดเท่าไหร่คะ"] },
    { type: "ordre", question: "Ne le dis pas aux autres.", mots: ["อย่า", "บอก", "คนอื่น", "นะ"], reponses: ["อย่า บอก คนอื่น นะ"] },
    { type: "dictee", audio: "ทั้งหมดเท่าไรครับ", traduction: "C'est combien en tout ?", reponses: ["ทั้งหมดเท่าไรครับ"] },
  ],
});
