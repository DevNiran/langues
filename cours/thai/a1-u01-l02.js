Cours.lecon("thai", {
  id: "a1-u01-l02",
  titre: "L'alphabet 1 : consonnes moyennes",
  objectifs: ["Lire les 7 consonnes de classe moyenne et ม, น", "Lire les voyelles า, ี, ู, ิ", "Lire vos premiers mots"],
  vocabulaire: [
    { id: "th.taa", en: "ตา", rom: "taa", fr: "œil / grand-père (maternel)" },
    { id: "th.dii", en: "ดี", rom: "dii", fr: "bon / bien" },
    { id: "th.puu", en: "ปู", rom: "puu", fr: "crabe" },
    { id: "th.duu", en: "ดู", rom: "duu", fr: "regarder" },
    { id: "th.maa", en: "มา", rom: "maa", fr: "venir" },
    { id: "th.naa", en: "นา", rom: "naa", fr: "rizière" },
    { id: "th.mii", en: "มี", rom: "mii", fr: "avoir / il y a", exemple: { en: "มีปู", rom: "mii puu", fr: "Il y a du crabe." } },
    { id: "th.kin", en: "กิน", rom: "kin", fr: "manger", exemple: { en: "กินปู", rom: "kin puu", fr: "manger du crabe" } },
    { id: "th.jaan", en: "จาน", rom: "jaan", fr: "assiette" },
    { id: "th.bin", en: "บิน", rom: "bin", fr: "voler (en l'air)" },
    { id: "th.din", en: "ดิน", rom: "din", fr: "terre / sol" },
    { id: "th.paak", en: "ปาก", rom: "pàak", fr: "bouche", note: "Syllabe terminée par k : le ton devient bas (on verra la règle plus tard)." },
  ],
  romanisation: {
    "ก": "k", "จ": "j", "ด": "d", "ต": "t", "บ": "b", "ป": "p", "อ": "(muet)", "ม": "m", "น": "n",
    "อา": "aa", "กา": "kaa", "ปา": "paa", "บา": "baa", "ดา": "daa", "กินปู": "kin puu", "มาดู": "maa duu",
  },
  grammaire: `## Consonnes et voyelles
Une syllabe thaïe se construit **autour d'une consonne**. Les voyelles s'écrivent **après**, **dessus**, **dessous** ou **devant** elle — mais on prononce toujours la consonne d'abord.

## 9 consonnes pour commencer
| Lettre | Son | Nom (pour la retrouver) |
|---|---|---|
| ก | k (sans souffle) | ก ไก่ — kɔɔ kài, « k du poulet » |
| จ | j (entre « dj » et « tch ») | จ จาน — « j de l'assiette » |
| ด | d | ด เด็ก — « d de l'enfant » |
| ต | t (sans souffle) | ต เต่า — « t de la tortue » |
| บ | b | บ ใบไม้ — « b de la feuille » |
| ป | p (sans souffle) | ป ปลา — « p du poisson » |
| อ | **muet** : porte une voyelle seule | อ อ่าง — « o de la bassine » |
| ม | m | ม ม้า — « m du cheval » |
| น | n | น หนู — « n de la souris » |

Chaque lettre a un nom, comme en Thaïlande on apprend « A comme ananas ». Les 7 premières sont de **classe moyenne** : avec une voyelle longue, elles donnent un **ton moyen** (plat).

## 4 voyelles
| Voyelle | Son | Exemple |
|---|---|---|
| -า | **aa** long, après | *ตา* taa |
| -ี | **ii** long, au-dessus | *ดี* dii |
| -ู | **uu** (« ou ») long, en dessous | *ปู* puu |
| -ิ | **i** court, au-dessus | *กิน* kin |

Les voyelles longues durent vraiment deux temps : *ตา* (taa) n'est pas « ta ».

## Lire sans espaces
*กินปู* — manger du crabe : deux mots collés. On repère les mots grâce aux consonnes et aux voyelles.`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette consonne ?", question: "ก", options: ["k", "d", "b"], reponse: "k" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette consonne ?", question: "ด", options: ["d", "t", "b"], reponse: "d" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette consonne ?", question: "ป", options: ["p", "b", "k"], reponse: "p" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "ตา", options: ["taa", "ta", "tii"], reponse: "taa" },
    { type: "qcm", sansRom: true, consigne: "Au début d'une syllabe, อ…", question: "อา", options: ["ne se prononce pas : il porte la voyelle", "se dit « o »"], reponse: "ne se prononce pas : il porte la voyelle" },
    { type: "ecoute", sansRom: true, audio: "ดี", traduction: "bon", options: ["ดี", "ดู", "ตี"], reponse: "ดี" },
    { type: "paires", paires: [["ปู", "crabe"], ["กิน", "manger"], ["จาน", "assiette"], ["มา", "venir"]] },
    { type: "dictee", audio: "ดู", traduction: "regarder", reponses: ["ดู"], explication: "En lettres latines : « duu »." },
    { type: "dictee", audio: "มี", traduction: "avoir", reponses: ["มี"] },
    { type: "traduction", sens: "fr-en", question: "manger", reponses: ["กิน"] },
    { type: "dictee", audio: "บิน", traduction: "voler (en l'air)", reponses: ["บิน"], explication: "-ิ est un i court : « bin »." },
    { type: "ecoute", sansRom: true, audio: "นา", traduction: "rizière", options: ["นา", "มา", "ตา"], reponse: "นา" },
    { type: "traduction", sens: "fr-en", question: "manger du crabe", reponses: ["กินปู"] },
    { type: "trous", question: "___ปู (il y a du crabe)", indice: "avoir / il y a", reponses: ["มี"] },
    { type: "dictee", audio: "ดิน", traduction: "terre", reponses: ["ดิน"] },
    { type: "traduction", sens: "en-fr", question: "มาดู", reponses: ["Viens voir / Venez voir / Viens regarder"] },
  ],
});
