Cours.lecon("thai", {
  id: "a1-u01-l05",
  titre: "Merci, pardon : la politesse",
  objectifs: ["Remercier et s'excuser", "Répondre « pas de souci »", "Demander poliment et dire non"],
  vocabulaire: [
    { id: "th.khopkhun", en: "ขอบคุณ", rom: "khàawp-khun", fr: "merci", exemple: { en: "ขอบคุณมากครับ", rom: "khàawp-khun mâak khráp", fr: "Merci beaucoup." } },
    { id: "th.khothot", en: "ขอโทษ", rom: "khǎaw-thôot", fr: "pardon / excusez-moi", note: "Pour s'excuser et pour interpeller quelqu'un.", exemple: { en: "ขอโทษครับห้องน้ำอยู่ไหน", rom: "khǎaw-thôot khráp hâawng-náam yùu nǎi", fr: "Excusez-moi, où sont les toilettes ?" } },
    { id: "th.maipenrai", en: "ไม่เป็นไร", rom: "mâi pen rai", fr: "ce n'est rien / pas de souci", note: "Réponse à un merci ou à des excuses. Toute une philosophie thaïe !", exemple: { en: "ไม่เป็นไรครับ", rom: "mâi pen rai khráp", fr: "Ce n'est rien." } },
    { id: "th.mai", en: "ไม่", rom: "mâi", fr: "ne… pas", note: "Se place devant le verbe.", exemple: { en: "ผมไม่กินไก่", rom: "phǒm mâi kin kài", fr: "Je ne mange pas de poulet." } },
    { id: "th.chai", en: "ใช่", rom: "châi", fr: "oui, c'est ça", exemple: { en: "ใช่ครับ", rom: "châi khráp", fr: "Oui, c'est ça." } },
    { id: "th.maak", en: "มาก", rom: "mâak", fr: "beaucoup / très", exemple: { en: "อาหารอร่อยมากค่ะ", rom: "aa-hǎan à-ràauy mâak khâ", fr: "C'est très bon." } },
    { id: "th.khaaw", en: "ขอ", rom: "khǎaw", fr: "je voudrais / puis-je avoir", exemple: { en: "ขอน้ำหน่อยค่ะ", rom: "khǎaw náam nòi khâ", fr: "De l'eau, s'il vous plaît." } },
  ],
  grammaire: `## Les quatre formules
| Thaï | Français |
|---|---|
| *ขอบคุณครับ / ค่ะ* | merci |
| *ขอบคุณมากครับ / ค่ะ* | merci beaucoup |
| *ขอโทษครับ / ค่ะ* | pardon, excusez-moi |
| *ไม่เป็นไร* | ce n'est rien, de rien |

*ไม่เป็นไร* répond à un merci **et** à des excuses.

## Demander : ขอ
***ขอ*** + ce qu'on veut + *หน่อย* + *ครับ / ค่ะ* : *ขอน้ำหน่อยค่ะ* — De l'eau, s'il vous plaît.

## Dire oui, dire non
- *ใช่* — oui, c'est exact. Pour un simple « oui », *ครับ / ค่ะ* suffit.
- ***ไม่*** se place devant le verbe : *ผม**ไม่**กินไก่* — Je ne mange pas de poulet.

## Rester poli, c'est aussi
ne pas hausser la voix, sourire, et terminer ses phrases par *ครับ* ou *ค่ะ*.`,
  romanisation: {"ไม่เป็นไร":"mâi pen rai","ขอโทษ":"khǎaw-thôot","ใช่":"châi","ขอ":"khǎaw","ขอบคุณค่ะ":"khàawp-khun khâ","ขอโทษครับ":"khǎaw-thôot khráp","ไม่กิน":"mâi kin"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On vous dit « ขอบคุณ ». Vous répondez :", options: ["ไม่เป็นไร", "ขอโทษ", "ใช่"], reponse: "ไม่เป็นไร" },
    { type: "paires", paires: [["ขอบคุณ", "merci"], ["ขอโทษ", "pardon / excusez-moi"], ["ไม่เป็นไร", "ce n'est rien / pas de souci"], ["ไม่", "ne… pas"], ["ใช่", "oui, c'est ça"]] },
    { type: "trous", question: "___น้ำหน่อยค่ะ", indice: "je voudrais", reponses: ["ขอ"] },
    { type: "ordre", question: "Merci beaucoup.", mots: ["ขอบคุณ", "มาก", "ครับ"], reponses: ["ขอบคุณ มาก ครับ"] },
    { type: "traduction", sens: "fr-en", question: "Merci (dit par une femme).", reponses: ["ขอบคุณค่ะ"] },
    { type: "dictee", audio: "ขอโทษครับห้องน้ำอยู่ไหน", traduction: "Excusez-moi, où sont les toilettes ?", reponses: ["ขอโทษครับห้องน้ำอยู่ไหน"] },
    { type: "traduction", sens: "fr-en", question: "Pardon. (un homme parle)", reponses: ["ขอโทษครับ"] },
    { type: "ecoute", audio: "ผมไม่กินไก่", traduction: "Je ne mange pas de poulet.", options: ["ผมไม่กินไก่", "อาหารอร่อยมากค่ะ", "ขอน้ำหน่อยค่ะ"], reponse: "ผมไม่กินไก่" },
    { type: "traduction", sens: "fr-en", question: "ne pas manger", reponses: ["ไม่กิน"] },
    { type: "ordre", question: "De l'eau, s'il vous plaît.", mots: ["ขอ", "น้ำ", "หน่อย", "ค่ะ"], reponses: ["ขอ น้ำ หน่อย ค่ะ"] },
    { type: "dictee", audio: "อาหารอร่อยมากค่ะ", traduction: "C'est très bon.", reponses: ["อาหารอร่อยมากค่ะ"] },
  ],
});
