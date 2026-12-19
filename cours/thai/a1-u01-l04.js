Cours.lecon("thai", {
  id: "a1-u01-l04",
  titre: "Les tons et la politesse",
  objectifs: ["Reconnaître les 5 tons", "Lire les signes de ton ่ et ้", "Remercier, s'excuser, répondre « pas de souci »"],
  vocabulaire: [
    { id: "th.khopkhun", en: "ขอบคุณ", rom: "khòp-khun", fr: "merci", exemple: { en: "ขอบคุณมากครับ", rom: "khòp-khun mâak khráp", fr: "Merci beaucoup." } },
    { id: "th.khothot", en: "ขอโทษ", rom: "khǒ-thôot", fr: "pardon / excusez-moi", note: "Pour s'excuser et pour interpeller quelqu'un." },
    { id: "th.maipenrai", en: "ไม่เป็นไร", rom: "mâi pen rai", fr: "ce n'est rien / pas de souci", note: "Réponse à un merci ou à des excuses. Toute une philosophie thaïe !" },
    { id: "th.mai", en: "ไม่", rom: "mâi", fr: "ne… pas", note: "Se place devant le verbe : ไม่กิน (ne pas manger)." },
    { id: "th.chai", en: "ใช่", rom: "châi", fr: "oui, c'est ça", exemple: { en: "ใช่ครับ", rom: "châi khráp", fr: "Oui, c'est ça." } },
    { id: "th.maak", en: "มาก", rom: "mâak", fr: "beaucoup / très" },
    { id: "th.baan", en: "บ้าน", rom: "bâan", fr: "maison" },
    { id: "th.pho", en: "พ่อ", rom: "phô", fr: "père" },
    { id: "th.mae", en: "แม่", rom: "mâe", fr: "mère" },
    { id: "th.naam", en: "น้ำ", rom: "náam", fr: "eau", exemple: { en: "ขอน้ำค่ะ", rom: "khǒ náam khâ", fr: "De l'eau, s'il vous plaît." } },
    { id: "th.kai", en: "ไก่", rom: "kài", fr: "poulet" },
    { id: "th.khaao", en: "ข้าว", rom: "khâao", fr: "riz / repas", note: "กินข้าว (kin khâao, « manger du riz ») veut dire « manger, prendre un repas »." },
  ],
  romanisation: {
    "ขอบคุณค่ะ": "khòp-khun khâ", "ขอโทษครับ": "khǒ-thôot khráp", "ขอบคุณ": "khòp-khun", "มาก": "mâak", "ครับ": "khráp",
    "ขอบคุณ มาก ครับ": "khòp-khun mâak khráp", "ไม่กิน": "mâi kin", "ผมไม่กินไก่": "phǒm mâi kin kài", "ขอ": "khǒ", "ขอน้ำ": "khǒ náam",
    "ม้า": "máa", "ไม่เป็นไรค่ะ": "mâi pen rai khâ",
  },
  grammaire: `## Les 5 tons
| Ton | Accent dans la lecture | Mélodie | Exemple |
|---|---|---|---|
| moyen | sans accent | plat, au milieu | *มา* maa (venir) |
| bas | à | plat, en bas | *ไก่* kài (poulet) |
| descendant | â | monte puis tombe | *แม่* mâe (mère) |
| haut | á | haut, un peu tendu | *ม้า* máa (cheval) |
| montant | ǎ | descend puis remonte | *หมา* mǎa (chien) |

*มา*, *ม้า*, *หมา* : venir, cheval, chien. Seul le ton change !

## Les signes de ton
Deux petits signes au-dessus de la consonne changent le ton :
- **่** (mái èek) et **้** (mái thoo).

Le ton obtenu dépend de la **classe** de la consonne :

| Classe | ่ | ้ |
|---|---|---|
| Moyenne | bas : *ไก่* kài | descendant : *บ้าน* bâan |
| Haute | bas | descendant : *ข้าว* khâao |
| Basse | descendant : *แม่* mâe | **haut** : *น้ำ* náam |

## La politesse
- *ขอบคุณครับ / ค่ะ* — Merci. Avec *มาก* : merci beaucoup.
- *ขอโทษครับ / ค่ะ* — Pardon, excusez-moi.
- *ไม่เป็นไร* — Ce n'est rien. La réponse à un merci **et** à des excuses.
- *ขอ… * — Je voudrais… : *ขอน้ำค่ะ* (de l'eau, s'il vous plaît).

## La négation
**ไม่** se place devant le verbe : *ผมไม่กินไก่* — Je ne mange pas de poulet.`,
  exercices: [
    { type: "paires", paires: [["ขอบคุณ", "merci"], ["ขอโทษ", "pardon"], ["น้ำ", "eau"], ["บ้าน", "maison"]] },
    { type: "qcm", consigne: "Quelqu'un vous dit « ขอบคุณ ». Que répondez-vous ?", question: "ขอบคุณ", options: ["ไม่เป็นไร", "ขอโทษ", "ใช่"], reponse: "ไม่เป็นไร" },
    { type: "ecoute", sansRom: true, audio: "ม้า", traduction: "cheval", options: ["ม้า", "มา", "หมา"], reponse: "ม้า", explication: "Ton haut : máa (cheval)." },
    { type: "ecoute", sansRom: true, audio: "หมา", traduction: "chien", options: ["หมา", "ม้า", "มา"], reponse: "หมา", explication: "Ton montant : mǎa (chien)." },
    { type: "qcm", sansRom: true, consigne: "ไก่ : consonne moyenne + ่. Quel ton ?", question: "ไก่", options: ["bas", "haut", "montant"], reponse: "bas" },
    { type: "qcm", sansRom: true, consigne: "น้ำ : consonne basse + ้. Quel ton ?", question: "น้ำ", options: ["haut", "bas", "descendant"], reponse: "haut" },
    { type: "traduction", sens: "fr-en", question: "Merci (dit par une femme).", reponses: ["ขอบคุณค่ะ"], explication: "En lettres latines : « khopkhun kha »." },
    { type: "ordre", question: "Merci beaucoup. (un homme parle)", mots: ["ขอบคุณ", "มาก", "ครับ"], reponses: ["ขอบคุณ มาก ครับ"] },
    { type: "dictee", audio: "ไม่เป็นไรค่ะ", traduction: "Ce n'est rien.", reponses: ["ไม่เป็นไรค่ะ"] },
    { type: "traduction", sens: "fr-en", question: "Pardon. (un homme parle)", reponses: ["ขอโทษครับ"] },
    { type: "trous", question: "___น้ำค่ะ (je voudrais de l'eau)", indice: "je voudrais…", reponses: ["ขอ"] },
    { type: "dictee", audio: "ผมไม่กินไก่", traduction: "Je ne mange pas de poulet.", reponses: ["ผมไม่กินไก่"] },
    { type: "traduction", sens: "fr-en", question: "ne pas manger", reponses: ["ไม่กิน"] },
    { type: "traduction", sens: "fr-en", question: "mère", reponses: ["แม่"] },
    { type: "traduction", sens: "en-fr", question: "ใช่ครับ", reponses: ["Oui, c'est ça. / Oui. / C'est ça."] },
  ],
});
