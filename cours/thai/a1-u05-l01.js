Cours.lecon("thai", {
  id: "a1-u05-l01",
  titre: "Ma famille",
  objectifs: ["Nommer sa famille", "Employer พี่ et น้อง", "S'adresser à quelqu'un selon son âge"],
  vocabulaire: [
    { id: "th.phaaw", en: "พ่อ", rom: "phâaw", fr: "père", exemple: { en: "พ่อผมเป็นตำรวจ", rom: "phâaw phǒm pen tam-rùat", fr: "Mon père est policier." } },
    { id: "th.maae", en: "แม่", rom: "mâae", fr: "mère", exemple: { en: "แม่ทำอาหารอร่อย", rom: "mâae tham aa-hǎan à-ràauy", fr: "Ma mère cuisine bien." } },
    { id: "th.phii", en: "พี่", rom: "phîi", fr: "aîné(e) (frère, sœur)", exemple: { en: "พี่สาวของฉันอยู่เชียงใหม่", rom: "phîi-sǎao khǎawng chǎn yùu chiang-mài", fr: "Ma grande sœur est à Chiang Mai." } },
    { id: "th.naawng", en: "น้อง", rom: "náawng", fr: "cadet(te) (frère, sœur)", exemple: { en: "น้องชายเรียนอยู่", rom: "náawng-chaai rian yùu", fr: "Mon petit frère fait des études." } },
    { id: "th.luuk", en: "ลูก", rom: "lûuk", fr: "enfant (fils ou fille)", exemple: { en: "เขามีลูกสามคน", rom: "khǎo mii lûuk sǎam khon", fr: "Il a trois enfants." } },
    { id: "th.khraawp-khrua", en: "ครอบครัว", rom: "khrâawp-khrua", fr: "famille", exemple: { en: "ครอบครัวผมอยู่ที่ลียง", rom: "khrâawp-khrua phǒm yùu thîi Lyon", fr: "Ma famille est à Lyon." } },
  ],
  grammaire: `## L'âge avant le sexe
| | + *ชาย* chaai (homme) | + *สาว* sǎao (femme) |
|---|---|---|
| *พี่* plus âgé | *พี่ชาย* grand frère | *พี่สาว* grande sœur |
| *น้อง* plus jeune | *น้องชาย* petit frère | *น้องสาว* petite sœur |

## Phîi et nóng partout
On appelle ainsi les amis, les collègues, les vendeurs :
- *พี่ครับ* — à quelqu'un d'un peu **plus âgé**
- *น้องคะ* — au jeune serveur

## Les grands-parents
| | du père | de la mère |
|---|---|---|
| grand-père | *ปู่* pùu | *ตา* taa |
| grand-mère | *ย่า* yâa | *ยาย* yaai |

*ลุง* (lung) et *ป้า* (pâa), oncle et tante **aînés**, servent à toute personne de l'âge des parents.

## Un surnom pour chacun
Presque tous les Thaïs ont un **surnom** court (*ชื่อเล่น* chûue-lên) : *นก* (nók, oiseau), *ต้น, แนน*… C'est lui qu'on emploie tous les jours.`,
  romanisation: {"น้องสาว":"náawng-sǎao","พี่สาว":"phîi-sǎao","น้องชาย":"náawng-chaai","พี่":"phîi","น้อง":"náawng","ลูก":"lûuk","คน":"khon","เขามีลูกสามคน":"khǎo mii lûuk sǎam khon","แม่ทำอาหารอร่อย":"mâae tham aa-hǎan à-ràauy","แม่ผมทำอาหารอร่อย":"mâae phǒm tham aa-hǎan à-ràauy","แม่ฉันทำอาหารอร่อย":"mâae chǎn tham aa-hǎan à-ràauy"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« petite sœur »", options: ["น้องสาว", "พี่สาว", "น้องชาย"], reponse: "น้องสาว" },
    { type: "paires", paires: [["พ่อ", "père"], ["แม่", "mère"], ["พี่", "aîné(e) (frère, sœur)"], ["น้อง", "cadet(te) (frère, sœur)"], ["ลูก", "enfant (fils ou fille)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour appeler une vendeuse un peu plus âgée :", options: ["พี่", "น้อง", "ลูก"], reponse: "พี่" },
    { type: "ordre", question: "Mon père est policier.", mots: ["พ่อ", "ผม", "เป็น", "ตำรวจ"], reponses: ["พ่อ ผม เป็น ตำรวจ"] },
    { type: "trous", question: "เขามีลูกสาม___", indice: "(personnes)", reponses: ["คน"] },
    { type: "dictee", audio: "แม่ทำอาหารอร่อย", traduction: "Ma mère cuisine bien.", reponses: ["แม่ทำอาหารอร่อย"] },
    { type: "traduction", sens: "fr-en", question: "Il a trois enfants.", reponses: ["เขามีลูกสามคน"] },
    { type: "ecoute", audio: "พี่สาวของฉันอยู่เชียงใหม่", traduction: "Ma grande sœur est à Chiang Mai.", options: ["พี่สาวของฉันอยู่เชียงใหม่", "น้องชายเรียนอยู่", "เขามีลูกสามคน"], reponse: "พี่สาวของฉันอยู่เชียงใหม่" },
    { type: "traduction", sens: "fr-en", question: "Ma mère cuisine bien.", reponses: ["แม่ทำอาหารอร่อย / แม่ผมทำอาหารอร่อย / แม่ฉันทำอาหารอร่อย"] },
    { type: "ordre", question: "Ma famille est à Lyon.", mots: ["ครอบครัว", "ผม", "อยู่", "ที่", "ลียง"], reponses: ["ครอบครัว ผม อยู่ ที่ ลียง"] },
    { type: "dictee", audio: "เขามีลูกสามคน", traduction: "Il a trois enfants.", reponses: ["เขามีลูกสามคน"] },
  ],
});
