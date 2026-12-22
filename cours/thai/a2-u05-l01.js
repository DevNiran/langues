Cours.lecon("thai", {
  id: "a2-u05-l01",
  titre: "Les particules",
  objectifs: ["Adoucir une phrase", "Insister ou inviter", "Employer les particules de politesse"],
  vocabulaire: [
    { id: "th.na", en: "นะ", rom: "ná", fr: "(adoucit) hein / d'accord ?", exemple: { en: "โชคดีนะ", rom: "chôok-dii ná", fr: "Bonne chance, hein !" } },
    { id: "th.si", en: "สิ", rom: "sì", fr: "(insiste) donc", exemple: { en: "เข้ามาสิ", rom: "khâo maa sì", fr: "Entre donc !" } },
    { id: "th.thoe", en: "เถอะ", rom: "thòe", fr: "(incite) allons", exemple: { en: "ไปกันเถอะ", rom: "pai gan thòe", fr: "Allons-y !" } },
    { id: "th.kha-a2-u05-l01", en: "คะ / ค่ะ", rom: "khá / khâ", fr: "(politesse, femme : question / affirmation)", exemple: { en: "ไปไหนคะ", rom: "pai nǎi khá", fr: "Où allez-vous ?" } },
    { id: "th.noi", en: "หน่อย", rom: "nòi", fr: "un peu (demande)", exemple: { en: "ช่วยหน่อยครับ", rom: "chûai nòi khráp", fr: "Aidez-moi un peu, s'il vous plaît." } },
    { id: "th.ja-a2-u05-l01", en: "จ้ะ", rom: "jâ", fr: "(tendre, familier)", exemple: { en: "ไม่เป็นไรจ้ะ", rom: "mâi pen rai jâ", fr: "Ce n'est rien, va." } },
  ],
  grammaire: `## Le dernier mot donne le ton
| | Effet | Exemple |
|---|---|---|
| *นะ* | douceur, accord | *ไปก่อน**นะ*** j'y vais, hein |
| *สิ* | évidence, insistance | *กิน**สิ*** mais mange ! |
| *เถอะ* | proposition | *ไปกัน**เถอะ*** |
| *หน่อย* | petite demande | *รอ**หน่อย*** |
| *ล่ะ* lâ | et… ? | *คุณ**ล่ะ*** et toi ? |
| *เลย* looei | vas-y, carrément | *กิน**เลย*** |

## La politesse
| | Affirmation | Question |
|---|---|---|
| homme | *ครับ* | *ครับ* |
| femme | *ค่ะ* **khâ** (descendant) | *คะ* **khá** (haut) |

Avec *นะ*, une femme dit *นะ**คะ***. À l'oral, *ครับ* devient souvent « kháp ».

## Ensemble
*รอหน่อย**นะครับ*** (raaw nòi ná khráp) — Attendez un petit instant, d'accord ?

## À éviter
*วะ, โว้ย, แม่ง* : grossiers, seulement compris entre amis très proches.`,
  romanisation: {"คะ":"khá","ค่ะ":"khâ","ครับ":"khráp","เถอะ":"thòe","หน่อย":"nòi","ไปกันเถอะ":"pai gan thòe","ไปกัน":"pai gan","ไปกันเลย":"pai gan looei"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Une femme pose une question :", options: ["คะ", "ค่ะ", "ครับ"], reponse: "คะ" },
    { type: "paires", paires: [["นะ", "(adoucit) hein / d'accord ?"], ["สิ", "(insiste) donc"], ["เถอะ", "(incite) allons"], ["คะ / ค่ะ", "(politesse, femme : question / affirmation)"], ["หน่อย", "un peu (demande)"]] },
    { type: "trous", question: "ไปกัน___", indice: "allons (proposition)", reponses: ["เถอะ"] },
    { type: "ordre", question: "Entre donc !", mots: ["เข้า", "มา", "สิ"], reponses: ["เข้า มา สิ"] },
    { type: "trous", question: "ช่วย___ครับ", indice: "un peu", reponses: ["หน่อย"] },
    { type: "dictee", audio: "ไปกันเถอะ", traduction: "Allons-y !", reponses: ["ไปกันเถอะ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เข้ามาสิ »", options: ["Entre donc !", "N'entre pas !", "Es-tu entré ?"], reponse: "Entre donc !" },
    { type: "ecoute", audio: "ไปไหนคะ", traduction: "Où allez-vous ?", options: ["ไปไหนคะ", "ช่วยหน่อยครับ", "โชคดีนะ"], reponse: "ไปไหนคะ" },
    { type: "traduction", sens: "fr-en", question: "Allons-y !", reponses: ["ไปกันเถอะ / ไปกัน / ไปกันเลย"] },
    { type: "ordre", question: "Bonne chance, hein !", mots: ["โชคดี", "นะ"], reponses: ["โชคดี นะ"] },
    { type: "dictee", audio: "ช่วยหน่อยครับ", traduction: "Aidez-moi un peu, s'il vous plaît.", reponses: ["ช่วยหน่อยครับ"] },
  ],
});
