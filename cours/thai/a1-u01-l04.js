Cours.lecon("thai", {
  id: "a1-u01-l04",
  titre: "Les 5 tons",
  objectifs: ["Reconnaître les 5 tons", "Lire les signes de ton ่ et ้", "Ne plus confondre des mots proches"],
  vocabulaire: [
    { id: "th.baan", en: "บ้าน", rom: "bâan", fr: "maison", note: "Ton descendant.", exemple: { en: "บ้านนี้สวยมาก", rom: "bâan níi sǔay mâak", fr: "Cette maison est très belle." } },
    { id: "th.pho", en: "พ่อ", rom: "phâaw", fr: "père", note: "Ton descendant.", exemple: { en: "พ่ออยู่ที่บ้าน", rom: "phâaw yùu thîi bâan", fr: "Papa est à la maison." } },
    { id: "th.mae", en: "แม่", rom: "mâae", fr: "mère", note: "Ton descendant.", exemple: { en: "แม่ไปตลาดแล้ว", rom: "mâae pai tà-làat láew", fr: "Maman est partie au marché." } },
    { id: "th.naam", en: "น้ำ", rom: "náam", fr: "eau", note: "Ton haut.", exemple: { en: "ขอน้ำหนึ่งแก้ว", rom: "khǎaw náam nùeng kâaew", fr: "Un verre d'eau, s'il vous plaît." } },
    { id: "th.kai", en: "ไก่", rom: "kài", fr: "poulet", note: "Ton bas.", exemple: { en: "ผมชอบกินไก่", rom: "phǒm châawp kin kài", fr: "J'aime manger du poulet." } },
    { id: "th.khaao", en: "ข้าว", rom: "khâao", fr: "riz / repas", note: "กินข้าว (« manger du riz ») veut dire « prendre un repas ».", exemple: { en: "เรากินข้าวแล้ว", rom: "rao kin khâao láew", fr: "Nous avons déjà mangé." } },
    { id: "th.maa-a1-u01-l04", en: "ม้า", rom: "máa", fr: "cheval", note: "Ton haut.", exemple: { en: "ม้าตัวนี้ใหญ่", rom: "máa tua níi yài", fr: "Ce cheval est grand." } },
  ],
  grammaire: `## Les 5 tons
| Ton | Accent dans la lecture | Mélodie | Exemple |
|---|---|---|---|
| moyen | sans accent | plat, au milieu | *มา* maa (venir) |
| bas | à | plat, en bas | *ไก่* kài (poulet) |
| descendant | â | monte puis tombe | *แม่* mâae (mère) |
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
| Haute | bas : *ไข่* khài | descendant : *ข้าว* khâao |
| Basse | descendant : *แม่* mâae | **haut** : *น้ำ* náam |

## S'entraîner
Touchez les mots l'un après l'autre et répétez en **exagérant** la mélodie :
- *ไก่* (kài, bas), *ใกล้* (klâi, descendant), *ไกล* (klai, moyen)
- *ขาว* (khǎao, blanc), *ข้าว* (khâao, riz), *ข่าว* (khàao, nouvelle)

Les règles complètes arrivent dans l'unité suivante.`,
  romanisation: {"หมา":"mǎa","ม้า":"máa","มา":"maa","แม่":"mâae"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "le ton de « ไก่ » (kài)", options: ["bas", "haut", "montant"], reponse: "bas" },
    { type: "paires", paires: [["บ้าน", "maison"], ["พ่อ", "père"], ["แม่", "mère"], ["น้ำ", "eau"], ["ไก่", "poulet"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "le ton de « น้ำ » (náam)", options: ["haut", "bas", "descendant"], reponse: "haut" },
    { type: "ordre", question: "Cette maison est très belle.", mots: ["บ้าน", "นี้", "สวย", "มาก"], reponses: ["บ้าน นี้ สวย มาก"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« chien », ton montant", options: ["หมา", "ม้า", "มา"], reponse: "หมา" },
    { type: "dictee", audio: "พ่ออยู่ที่บ้าน", traduction: "Papa est à la maison.", reponses: ["พ่ออยู่ที่บ้าน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ข้าว » (khâao)", options: ["riz", "blanc", "nouvelle"], reponse: "riz" },
    { type: "ecoute", audio: "แม่ไปตลาดแล้ว", traduction: "Maman est partie au marché.", options: ["แม่ไปตลาดแล้ว", "ขอน้ำหนึ่งแก้ว", "ผมชอบกินไก่"], reponse: "แม่ไปตลาดแล้ว" },
    { type: "traduction", sens: "fr-en", question: "mère", reponses: ["แม่"] },
    { type: "ordre", question: "Ce cheval est grand.", mots: ["ม้า", "ตัว", "นี้", "ใหญ่"], reponses: ["ม้า ตัว นี้ ใหญ่"] },
    { type: "dictee", audio: "เรากินข้าวแล้ว", traduction: "Nous avons déjà mangé.", reponses: ["เรากินข้าวแล้ว"] },
  ],
});
