Cours.lecon("thai", {
  id: "a2-u07-l01",
  titre: "ของใคร : à qui est-ce ?",
  objectifs: ["Dire à qui est un objet", "Dire « le mien, le tien »", "Savoir quand ของ disparaît"],
  vocabulaire: [
    { id: "th.khaawng-a2-u07-l01", en: "ของ", rom: "khǎawng", fr: "de / à (possession)", exemple: { en: "นี่คือรถของพ่อ", rom: "nîi khuue rót khǎawng phâaw", fr: "C'est la voiture de mon père." } },
    { id: "th.khaawng-chan", en: "ของฉัน", rom: "khǎawng chǎn", fr: "à moi (femme)", note: "Un homme dit ของผม.", exemple: { en: "ร่มคันนี้ของฉัน", rom: "rôm khan níi khǎawng chǎn", fr: "Ce parapluie est à moi." } },
    { id: "th.khaawng-khrai", en: "ของใคร", rom: "khǎawng khrai", fr: "à qui", exemple: { en: "กระเป๋าใบนี้ของใคร", rom: "krà-pǎo bai níi khǎawng khrai", fr: "À qui est ce sac ?" } },
    { id: "th.khaawng-rao", en: "ของเรา", rom: "khǎawng rao", fr: "à nous / notre", exemple: { en: "บ้านของเราเล็กมาก", rom: "bâan khǎawng rao lék mâak", fr: "Notre maison est très petite." } },
    { id: "th.khaawng-khao", en: "ของเขา", rom: "khǎawng khǎo", fr: "à lui / à elle", exemple: { en: "ชื่อของเขายาวมาก", rom: "chûue khǎawng khǎo yaao mâak", fr: "Son nom est très long." } },
    { id: "th.pen-khaawng", en: "เป็นของ", rom: "pen khǎawng", fr: "appartenir à", exemple: { en: "ร้านนี้เป็นของพี่สาว", rom: "ráan níi pen khǎawng phîi-sǎao", fr: "Ce magasin appartient à ma grande sœur." } },
  ],
  grammaire: `## Objet + ของ + personne
L'ordre du français : *รถ**ของ**พ่อ* — la voiture **de** papa.
| Français | Thaï |
|---|---|
| mon, ma, mes | *ของผม / ของฉัน* |
| ton, votre | *ของคุณ* |
| son, sa | *ของเขา* |
| notre | *ของเรา* |

Pas de masculin, pas de pluriel.

## Le mien, le tien
On garde *ของ* sans l'objet : *อันนี้**ของผม*** (an níi khǎawng phǒm) — Celui-ci est à moi.

## Sans ของ
Avec la famille et les proches, *ของ* tombe : *แม่ผม* (mâae phǒm) ma mère, *เพื่อนฉัน* (phûean chǎn) mon amie.

## ของ, c'est aussi « une chose »
*ซื้อ**ของ*** (súue khǎawng) — faire des courses, acheter des choses`,
  romanisation: {"ของ":"khǎawng","ของใคร":"khǎawng khrai","แม่ผม":"mâae phǒm","ผมแม่":"phǒm mâae","ของแม่ผม":"khǎawng mâae phǒm","ร่มคันนี้ของฉัน":"rôm khan níi khǎawng chǎn","ร่มคันนี้ของผม":"rôm khan níi khǎawng phǒm","ร่มนี้ของผม":"rôm níi khǎawng phǒm","ร่มนี้ของฉัน":"rôm níi khǎawng chǎn"},
  exercices: [
    { type: "trous", question: "นี่คือรถ___พ่อ", indice: "de", reponses: ["ของ"] },
    { type: "paires", paires: [["ของ", "de / à (possession)"], ["ของฉัน", "à moi (femme)"], ["ของใคร", "à qui"], ["ของเรา", "à nous / notre"], ["ของเขา", "à lui / à elle"]] },
    { type: "trous", question: "กระเป๋าใบนี้___", indice: "à qui ?", reponses: ["ของใคร"] },
    { type: "ordre", question: "C'est la voiture de mon père.", mots: ["นี่", "คือ", "รถ", "ของ", "พ่อ"], reponses: ["นี่ คือ รถ ของ พ่อ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ma mère »", options: ["แม่ผม", "ผมแม่", "ของแม่ผม"], reponse: "แม่ผม" },
    { type: "dictee", audio: "ร่มคันนี้ของฉัน", traduction: "Ce parapluie est à moi.", reponses: ["ร่มคันนี้ของฉัน"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ซื้อของ »", options: ["faire des courses", "acheter le mien", "vendre une voiture"], reponse: "faire des courses" },
    { type: "ecoute", audio: "กระเป๋าใบนี้ของใคร", traduction: "À qui est ce sac ?", options: ["กระเป๋าใบนี้ของใคร", "บ้านของเราเล็กมาก", "ชื่อของเขายาวมาก"], reponse: "กระเป๋าใบนี้ของใคร" },
    { type: "traduction", sens: "fr-en", question: "Ce parapluie est à moi.", reponses: ["ร่มคันนี้ของฉัน / ร่มคันนี้ของผม / ร่มนี้ของผม / ร่มนี้ของฉัน"] },
    { type: "ordre", question: "Ce magasin appartient à ma grande sœur.", mots: ["ร้าน", "นี้", "เป็นของ", "พี่สาว"], reponses: ["ร้าน นี้ เป็นของ พี่สาว"] },
    { type: "dictee", audio: "ชื่อของเขายาวมาก", traduction: "Son nom est très long.", reponses: ["ชื่อของเขายาวมาก"] },
  ],
});
