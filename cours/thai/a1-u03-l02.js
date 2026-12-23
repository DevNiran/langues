Cours.lecon("thai", {
  id: "a1-u03-l02",
  titre: "Les questions",
  objectifs: ["Poser une question avec ไหม", "Employer les mots interrogatifs", "Répondre"],
  vocabulaire: [
    { id: "th.mai-a1-u03-l02", en: "ไหม", rom: "mái", fr: "(question oui / non)", note: "Écrit avec le ton montant, prononcé haut.", exemple: { en: "คุณชอบอาหารไทยไหม", rom: "khun châawp aa-hǎan thai mái", fr: "Aimes-tu la cuisine thaïlandaise ?" } },
    { id: "th.a-rai", en: "อะไร", rom: "à-rai", fr: "quoi", exemple: { en: "นี่อะไรครับ", rom: "nîi à-rai khráp", fr: "Qu'est-ce que c'est ?" } },
    { id: "th.thii-nai", en: "ที่ไหน", rom: "thîi-nǎi", fr: "où", exemple: { en: "คุณพักที่ไหน", rom: "khun phák thîi-nǎi", fr: "Où loges-tu ?" } },
    { id: "th.khrai", en: "ใคร", rom: "khrai", fr: "qui", exemple: { en: "คนนั้นคือใคร", rom: "khon nán khuue khrai", fr: "Qui est cette personne ?" } },
    { id: "th.tham-mai", en: "ทำไม", rom: "tham-mai", fr: "pourquoi", exemple: { en: "ทำไมคุณเรียนภาษาไทย", rom: "tham-mai khun rian phaa-sǎa thai", fr: "Pourquoi apprends-tu le thaï ?" } },
    { id: "th.chai-mai", en: "ใช่ไหม", rom: "châi mái", fr: "n'est-ce pas", exemple: { en: "คุณเป็นครูใช่ไหม", rom: "khun pen khruu châi mái", fr: "Tu es professeur, n'est-ce pas ?" } },
  ],
  grammaire: `## Oui ou non : ไหม à la fin
*คุณหิว**ไหม*** (khun hǐw mái) — As-tu faim ?

On répond en **reprenant** le mot : *หิว* (oui) / *ไม่หิว* (non).

## D'autres questions
| Fin | Idée | Réponse |
|---|---|---|
| *…**ใช่ไหม*** | n'est-ce pas ? | *ใช่ / ไม่ใช่* |
| *…**หรือเปล่า*** rǔue plào | oui ou non ? | verbe / *เปล่า* |
| *…**หรือยัง*** rǔue yang | déjà ? | *แล้ว / ยัง* |

## Les mots interrogatifs restent à leur place
| | |
|---|---|
| *อะไร* | quoi — *กิน**อะไร*** |
| *ใคร* | qui |
| *ที่ไหน* | où |
| *เมื่อไร* mûea-rai | quand |
| *ยังไง* yang-ngai | comment |
| *เท่าไร* thâo-rai | combien |
| *ทำไม* | pourquoi — **en tête** |

Avec eux, **pas de ไหม**.

## La question de politesse
***กินข้าวหรือยัง*** (kin khâao rǔue yang) — « As-tu déjà mangé ? » veut dire « Comment vas-tu ? »`,
  romanisation: {"ไหม":"mái","มั้ย":"mái","ที่ไหน":"thîi-nǎi","หิว":"hǐw","ใคร":"khrai","นี่อะไร":"nîi à-rai","นี่คืออะไร":"nîi khuue à-rai","นี่อะไรครับ":"nîi à-rai khráp","นี่อะไรคะ":"nîi à-rai khá"},
  exercices: [
    { type: "trous", question: "คุณชอบอาหารไทย___", indice: "(question)", reponses: ["ไหม / มั้ย"] },
    { type: "paires", paires: [["ไหม", "(question oui / non)"], ["อะไร", "quoi"], ["ที่ไหน", "où"], ["ใคร", "qui"], ["ทำไม", "pourquoi"]] },
    { type: "trous", question: "คุณพัก___", indice: "où", reponses: ["ที่ไหน"] },
    { type: "ordre", question: "Aimes-tu la cuisine thaïlandaise ?", mots: ["คุณ", "ชอบ", "อาหาร", "ไทย", "ไหม"], reponses: ["คุณ ชอบ อาหาร ไทย ไหม"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« คุณหิวไหม » Réponse « oui » :", options: ["หิว", "ใคร", "ไหม"], reponse: "หิว" },
    { type: "dictee", audio: "นี่อะไรครับ", traduction: "Qu'est-ce que c'est ?", reponses: ["นี่อะไรครับ"] },
    { type: "traduction", sens: "fr-en", question: "Qu'est-ce que c'est ?", reponses: ["นี่อะไร / นี่คืออะไร / นี่อะไรครับ / นี่อะไรคะ"] },
    { type: "ecoute", audio: "คุณพักที่ไหน", traduction: "Où loges-tu ?", options: ["คุณพักที่ไหน", "คนนั้นคือใคร", "ทำไมคุณเรียนภาษาไทย"], reponse: "คุณพักที่ไหน" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« กินข้าวหรือยัง » sert souvent à", options: ["prendre des nouvelles", "commander du riz", "dire au revoir"], reponse: "prendre des nouvelles" },
    { type: "ordre", question: "Tu es professeur, n'est-ce pas ?", mots: ["คุณ", "เป็น", "ครู", "ใช่ไหม"], reponses: ["คุณ เป็น ครู ใช่ไหม"] },
    { type: "dictee", audio: "ทำไมคุณเรียนภาษาไทย", traduction: "Pourquoi apprends-tu le thaï ?", reponses: ["ทำไมคุณเรียนภาษาไทย"] },
  ],
});
