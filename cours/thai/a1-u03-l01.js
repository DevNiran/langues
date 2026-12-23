Cours.lecon("thai", {
  id: "a1-u03-l01",
  titre: "เป็น, คือ, อยู่",
  objectifs: ["Choisir entre trois verbes être", "Dire son métier et son pays", "Nier chacun d'eux"],
  vocabulaire: [
    { id: "th.pen", en: "เป็น", rom: "pen", fr: "être (rôle, nationalité)", exemple: { en: "เขาเป็นหมอ", rom: "khǎo pen mǎaw", fr: "Il est médecin." } },
    { id: "th.khuue", en: "คือ", rom: "khuue", fr: "être (c'est, définition)", exemple: { en: "นี่คือแม่ของฉัน", rom: "nîi khuue mâae khǎawng chǎn", fr: "Voici ma mère." } },
    { id: "th.yuu", en: "อยู่", rom: "yùu", fr: "être (quelque part) / habiter", exemple: { en: "ห้องน้ำอยู่ที่นี่", rom: "hâawng-náam yùu thîi-nîi", fr: "Les toilettes sont ici." } },
    { id: "th.mai-chai", en: "ไม่ใช่", rom: "mâi châi", fr: "ne pas être", exemple: { en: "ผมไม่ใช่คนอังกฤษ", rom: "phǒm mâi châi khon ang-krìt", fr: "Je ne suis pas anglais." } },
    { id: "th.khon-fa-rang-seet", en: "คนฝรั่งเศส", rom: "khon fà-ràng-sèet", fr: "Français(e)", exemple: { en: "ผมเป็นคนฝรั่งเศส", rom: "phǒm pen khon fà-ràng-sèet", fr: "Je suis français." } },
    { id: "th.khaawng", en: "ของ", rom: "khǎawng", fr: "de (possession)", exemple: { en: "นี่กระเป๋าของใคร", rom: "nîi krà-pǎo khǎawng khrai", fr: "À qui est ce sac ?" } },
  ],
  grammaire: `## Trois verbes « être »
| Verbe | Emploi | Exemple |
|---|---|---|
| *เป็น* pen | ce qu'on **est** : métier, nationalité, état | *เขา**เป็น**ครู* il est professeur |
| *คือ* khuue | **c'est** : définir, présenter | *นี่**คือ**บ้านผม* voici ma maison |
| *อยู่* yùu | **où** l'on est | *เขา**อยู่**บ้าน* il est chez lui |

## Avec un adjectif : rien !
*เขาสวย* (khǎo sǔay) — mot à mot « elle belle ». **Pas** de *เป็น*.

## La négation
| Affirmatif | Négatif |
|---|---|
| *เป็น, คือ* + nom | ***ไม่ใช่*** + nom |
| *อยู่* | *ไม่อยู่* (mâi yùu) |
| adjectif, verbe | *ไม่* + adjectif : *ไม่สวย* |

## La possession : chose + ของ + personne
*บ้าน**ของ**ผม* (bâan khǎawng phǒm) — ma maison. *ของ* s'omet souvent : *บ้านผม*.

## Les pays
*คน* (khon) personne + pays : *คนไทย, คนลาว* ; langue : *ภาษา* (phaa-sǎa) + pays : *ภาษาไทย*`,
  romanisation: {"เป็น":"pen","อยู่":"yùu","คือ":"khuue","เขาสวย":"khǎo sǔay","เขาเป็นสวย":"khǎo pen sǔay","เขาคือสวย":"khǎo khuue sǔay","ผมเป็นคนฝรั่งเศส":"phǒm pen khon fà-ràng-sèet","ผมเป็นคนฝรั่งเศสครับ":"phǒm pen khon fà-ràng-sèet khráp"},
  exercices: [
    { type: "trous", question: "เขา___หมอ", indice: "est (métier)", reponses: ["เป็น"] },
    { type: "paires", paires: [["เป็น", "être (rôle, nationalité)"], ["คือ", "être (c'est, définition)"], ["อยู่", "être (quelque part) / habiter"], ["ไม่ใช่", "ne pas être"], ["คนฝรั่งเศส", "Français(e)"]] },
    { type: "trous", question: "ห้องน้ำ___ที่นี่", indice: "est (lieu)", reponses: ["อยู่"] },
    { type: "ordre", question: "Il est médecin.", mots: ["เขา", "เป็น", "หมอ"], reponses: ["เขา เป็น หมอ"] },
    { type: "trous", question: "นี่___แม่ของฉัน", indice: "c'est", reponses: ["คือ"] },
    { type: "dictee", audio: "นี่คือแม่ของฉัน", traduction: "Voici ma mère.", reponses: ["นี่คือแม่ของฉัน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle est belle. »", options: ["เขาสวย", "เขาเป็นสวย", "เขาคือสวย"], reponse: "เขาสวย" },
    { type: "ecoute", audio: "ห้องน้ำอยู่ที่นี่", traduction: "Les toilettes sont ici.", options: ["ห้องน้ำอยู่ที่นี่", "ผมไม่ใช่คนอังกฤษ", "ผมเป็นคนฝรั่งเศส"], reponse: "ห้องน้ำอยู่ที่นี่" },
    { type: "traduction", sens: "fr-en", question: "Je suis français. (homme)", reponses: ["ผมเป็นคนฝรั่งเศส / ผมเป็นคนฝรั่งเศสครับ"] },
    { type: "ordre", question: "À qui est ce sac ?", mots: ["นี่", "กระเป๋า", "ของ", "ใคร"], reponses: ["นี่ กระเป๋า ของ ใคร"] },
    { type: "dictee", audio: "ผมเป็นคนฝรั่งเศส", traduction: "Je suis français.", reponses: ["ผมเป็นคนฝรั่งเศส"] },
  ],
});
