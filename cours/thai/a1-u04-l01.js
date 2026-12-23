Cours.lecon("thai", {
  id: "a1-u04-l01",
  titre: "De 1 à 100",
  objectifs: ["Compter jusqu'à 10", "Former les nombres jusqu'à 100", "Donner un numéro"],
  vocabulaire: [
    { id: "th.nueng", en: "หนึ่ง", rom: "nùeng", fr: "un", exemple: { en: "หนึ่งสองสามไป", rom: "nùeng sǎawng sǎam pai", fr: "Un, deux, trois, partez !" } },
    { id: "th.saawng", en: "สอง", rom: "sǎawng", fr: "deux", exemple: { en: "ขอน้ำสองขวด", rom: "khǎaw náam sǎawng khùat", fr: "Deux bouteilles d'eau, s'il vous plaît." } },
    { id: "th.haa", en: "ห้า", rom: "hâa", fr: "cinq", note: "« 555 » dans un message = hahaha !", exemple: { en: "ผมมีลูกห้าคน", rom: "phǒm mii lûuk hâa khon", fr: "J'ai cinq enfants." } },
    { id: "th.sip", en: "สิบ", rom: "sìp", fr: "dix", exemple: { en: "รอสิบนาทีนะครับ", rom: "raaw sìp naa-thii ná khráp", fr: "Attendez dix minutes." } },
    { id: "th.yii-sip", en: "ยี่สิบ", rom: "yîi-sìp", fr: "vingt", note: "Irrégulier.", exemple: { en: "แม่มีแมวยี่สิบตัว", rom: "mâae mii maaew yîi-sìp tua", fr: "Ma mère a vingt chats." } },
    { id: "th.raauy", en: "ร้อย", rom: "ráauy", fr: "cent", exemple: { en: "อันนี้หนึ่งร้อยบาท", rom: "an níi nùeng ráauy bàat", fr: "Celui-ci coûte cent bahts." } },
  ],
  grammaire: `## De 0 à 10
| | | |
|---|---|---|
| 0 *ศูนย์* sǔun | 1 *หนึ่ง* nùeng | 2 *สอง* sǎawng |
| 3 *สาม* sǎam | 4 *สี่* sìi | 5 *ห้า* hâa |
| 6 *หก* hòk | 7 *เจ็ด* jèt | 8 *แปด* pàaet |
| 9 *เก้า* kâo | 10 *สิบ* sìp | |

## Deux irrégularités, et c'est tout
| | |
|---|---|
| le **1** final devient *เอ็ด* (èt) | 11 *สิบ**เอ็ด***, 21 *ยี่สิบ**เอ็ด*** |
| **20** = *ยี่สิบ* (yîi-sìp) | et non สองสิบ |

30 *สามสิบ*, 45 *สี่สิบห้า*, 99 *เก้าสิบเก้า*

## Les chiffres thaïs
*๐ ๑ ๒ ๓ ๔ ๕ ๖ ๗ ๘ ๙* — sur les billets, les temples, les documents officiels.

## Les grands nombres
*ร้อย* 100, *พัน* (phan) 1 000, *หมื่น* (mùuen) **10 000**, *แสน* (sǎaen) **100 000**, *ล้าน* (láan) million`,
  romanisation: {"สิบเอ็ด":"sìp-èt","สิบหนึ่ง":"sìp-nùeng","ยี่สิบ":"yîi-sìp","สองสิบ":"sǎawng-sìp","สิบสอง":"sìp-sǎawng","สี่สิบห้า":"sìi-sìp-hâa","สิบ":"sìp"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "11", options: ["สิบเอ็ด", "สิบหนึ่ง", "ยี่สิบ"], reponse: "สิบเอ็ด" },
    { type: "paires", paires: [["หนึ่ง", "un"], ["สอง", "deux"], ["ห้า", "cinq"], ["สิบ", "dix"], ["ยี่สิบ", "vingt"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "20", options: ["ยี่สิบ", "สองสิบ", "สิบสอง"], reponse: "ยี่สิบ" },
    { type: "ordre", question: "Un, deux, trois, partez !", mots: ["หนึ่ง", "สอง", "สาม", "ไป"], reponses: ["หนึ่ง สอง สาม ไป"] },
    { type: "traduction", sens: "fr-en", question: "45", reponses: ["สี่สิบห้า"] },
    { type: "dictee", audio: "ขอน้ำสองขวด", traduction: "Deux bouteilles d'eau, s'il vous plaît.", reponses: ["ขอน้ำสองขวด"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 555 » dans un message", options: ["hahaha", "au secours", "je t'aime"], reponse: "hahaha" },
    { type: "ecoute", audio: "ผมมีลูกห้าคน", traduction: "J'ai cinq enfants.", options: ["ผมมีลูกห้าคน", "รอสิบนาทีนะครับ", "แม่มีแมวยี่สิบตัว"], reponse: "ผมมีลูกห้าคน" },
    { type: "trous", question: "รอ___นาทีนะครับ", indice: "dix", reponses: ["สิบ"] },
    { type: "ordre", question: "Celui-ci coûte cent bahts.", mots: ["อันนี้", "หนึ่ง", "ร้อย", "บาท"], reponses: ["อันนี้ หนึ่ง ร้อย บาท"] },
    { type: "dictee", audio: "แม่มีแมวยี่สิบตัว", traduction: "Ma mère a vingt chats.", reponses: ["แม่มีแมวยี่สิบตัว"] },
  ],
});
