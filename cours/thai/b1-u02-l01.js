Cours.lecon("thai", {
  id: "b1-u02-l01",
  titre: "Les relatives : ที่ et ซึ่ง",
  objectifs: ["Construire une relative", "Choisir ที่ ou ซึ่ง", "Employer les trois « thîi »"],
  vocabulaire: [
    { id: "th.thii", en: "ที่", rom: "thîi", fr: "qui / que / où", exemple: { en: "คนที่ใส่แว่นคือใคร", rom: "khon thîi sài wâaen khuue khrai", fr: "Qui est la personne qui porte des lunettes ?" } },
    { id: "th.sueng", en: "ซึ่ง", rom: "sûeng", fr: "lequel / ce qui (soigné)", exemple: { en: "เขาสอบตกซึ่งไม่แปลก", rom: "khǎo sàawp tòk sûeng mâi plàaek", fr: "Il a raté l'examen, ce qui n'est pas étonnant." } },
    { id: "th.nang-sue-thii", en: "หนังสือที่", rom: "nǎng-sǔe thîi", fr: "le livre que", exemple: { en: "หนังสือที่ผมซื้อสนุกมาก", rom: "nǎng-sǔe thîi phǒm súue sà-nùk mâak", fr: "Le livre que j'ai acheté est passionnant." } },
    { id: "th.rueang", en: "เรื่อง", rom: "rûeang", fr: "histoire / affaire", exemple: { en: "เรื่องที่เขาเล่าจริงไหม", rom: "rûeang thîi khǎo lâo jing mái", fr: "L'histoire qu'il raconte est-elle vraie ?" } },
    { id: "th.dii-jai-thii", en: "ดีใจที่", rom: "dii-jai thîi", fr: "content de / que", exemple: { en: "ดีใจที่ได้เจอคุณ", rom: "dii-jai thîi dâi jooe khun", fr: "Je suis content de te rencontrer." } },
    { id: "th.sa-thaan-thii", en: "สถานที่", rom: "sà-thǎan-thîi", fr: "endroit", exemple: { en: "นี่คือสถานที่ที่เราพบกัน", rom: "nîi khuue sà-thǎan-thîi thîi rao phóp kan", fr: "C'est l'endroit où nous nous sommes rencontrés." } },
  ],
  grammaire: `## Un mot pour qui, que, où, dont
**nom + (classificateur) + ที่ + phrase**
| Thaï | Français |
|---|---|
| *คน**ที่**มา* | la personne **qui** vient |
| *คน**ที่**ผมรัก* | la personne **que** j'aime |
| *บ้าน**ที่**ผมอยู่* | la maison **où** j'habite |

Même ordre qu'en français !

## Avec un classificateur, pour préciser
*หมา**ตัวที่**ดำ* (mǎa tua thîi dam) — le chien qui est noir (celui-là)

## ที่ ou ซึ่ง ?
| | |
|---|---|
| *ที่* | courant, identifie |
| *ซึ่ง* | soigné, ajoute une remarque : « …, ce qui… » |
| *อัน* an | littéraire |

## Trois autres ที่
1. **à** : *อยู่**ที่**บ้าน*
2. **rang** : *คน**ที่**สอง* (khon thîi sǎawng) — le deuxième
3. **de / que** après un sentiment : *ดีใจ**ที่**…, ขอโทษ**ที่**มาสาย* — désolé d'être en retard`,
  romanisation: {"ที่":"thîi","ขอโทษที่มาสาย":"khǎaw-thôot thîi maa sǎai","ขอโทษที่มาสายครับ":"khǎaw-thôot thîi maa sǎai khráp","ขอโทษที่มาสายค่ะ":"khǎaw-thôot thîi maa sǎai khâ","ขอโทษที่มาช้า":"khǎaw-thôot thîi maa cháa"},
  exercices: [
    { type: "trous", question: "คน___ใส่แว่นคือใคร", indice: "qui", reponses: ["ที่"] },
    { type: "paires", paires: [["ที่", "qui / que / où"], ["ซึ่ง", "lequel / ce qui (soigné)"], ["หนังสือที่", "le livre que"], ["เรื่อง", "histoire / affaire"], ["ดีใจที่", "content de / que"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« คนที่ผมรัก »", options: ["la personne que j'aime", "la personne qui m'aime", "ma première personne"], reponse: "la personne que j'aime" },
    { type: "ordre", question: "Qui est la personne qui porte des lunettes ?", mots: ["คน", "ที่", "ใส่", "แว่น", "คือ", "ใคร"], reponses: ["คน ที่ ใส่ แว่น คือ ใคร"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« คนที่สอง »", options: ["la deuxième personne", "deux personnes", "les deux"], reponse: "la deuxième personne" },
    { type: "dictee", audio: "เขาสอบตกซึ่งไม่แปลก", traduction: "Il a raté l'examen, ce qui n'est pas étonnant.", reponses: ["เขาสอบตกซึ่งไม่แปลก"] },
    { type: "traduction", sens: "fr-en", question: "Désolé d'être en retard.", reponses: ["ขอโทษที่มาสาย / ขอโทษที่มาสายครับ / ขอโทษที่มาสายค่ะ / ขอโทษที่มาช้า"] },
    { type: "ecoute", audio: "หนังสือที่ผมซื้อสนุกมาก", traduction: "Le livre que j'ai acheté est passionnant.", options: ["หนังสือที่ผมซื้อสนุกมาก", "เรื่องที่เขาเล่าจริงไหม", "ดีใจที่ได้เจอคุณ"], reponse: "หนังสือที่ผมซื้อสนุกมาก" },
    { type: "trous", question: "ดีใจ___ได้เจอคุณ", indice: "de", reponses: ["ที่"] },
    { type: "ordre", question: "C'est l'endroit où nous nous sommes rencontrés.", mots: ["นี่", "คือ", "สถานที่", "ที่", "เรา", "พบ", "กัน"], reponses: ["นี่ คือ สถานที่ ที่ เรา พบ กัน"] },
    { type: "dictee", audio: "ดีใจที่ได้เจอคุณ", traduction: "Je suis content de te rencontrer.", reponses: ["ดีใจที่ได้เจอคุณ"] },
  ],
});
