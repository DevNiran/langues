Cours.lecon("thai", {
  id: "c1-u01-l01",
  titre: "Les registres",
  objectifs: ["Distinguer cinq niveaux de langue", "Parler à un moine", "Reconnaître la langue royale"],
  vocabulaire: [
    { id: "th.rap-pra-thaan", en: "รับประทาน", rom: "ráp-prà-thaan", fr: "manger (formel)", exemple: { en: "เชิญรับประทานอาหารค่ะ", rom: "chooen ráp-prà-thaan aa-hǎan khâ", fr: "Je vous en prie, servez-vous." } },
    { id: "th.thaan", en: "ทาน", rom: "thaan", fr: "manger (poli)", exemple: { en: "ทานข้าวหรือยังคะ", rom: "thaan khâao rǔue yang khá", fr: "Avez-vous mangé ?" } },
    { id: "th.thaan-c1-u01-l01", en: "ท่าน", rom: "thâan", fr: "vous (très respectueux)", exemple: { en: "ท่านผู้โดยสารโปรดทราบ", rom: "thâan phûu-dooi-sǎan pròot sâap", fr: "Mesdames et Messieurs les passagers, votre attention." } },
    { id: "th.saap", en: "ทราบ", rom: "sâap", fr: "savoir (poli)", exemple: { en: "ขอโทษผมไม่ทราบครับ", rom: "khǎaw-thôot phǒm mâi sâap khráp", fr: "Excusez-moi, je ne sais pas." } },
    { id: "th.phra", en: "พระ", rom: "phrá", fr: "moine", note: "Pour un moine, « manger » se dit ฉัน.", exemple: { en: "พระกำลังฉันอาหาร", rom: "phrá gam-lang chǎn aa-hǎan", fr: "Le moine est en train de manger." } },
    { id: "th.raa-chaa-sap", en: "ราชาศัพท์", rom: "raa-chaa-sàp", fr: "langue royale", exemple: { en: "ข่าวในพระราชสำนักใช้ราชาศัพท์", rom: "khàao nai phrá-râat-chá-sǎm-nák chái raa-chaa-sàp", fr: "Les nouvelles de la Cour emploient la langue royale." } },
  ],
  grammaire: `## « Manger », du plus familier au plus élevé
| Niveau | Mot |
|---|---|
| grossier | *แดก* dàaek |
| courant | *กิน* gin |
| poli | *ทาน* thaan |
| formel | *รับประทาน* |
| pour un moine | *ฉัน* chǎn |
| pour le roi | *เสวย* sà-wǒoei |

## Savoir, mourir, dormir
| | Courant | Poli / formel | Royal |
|---|---|---|---|
| savoir | *รู้* | *ทราบ* | *ทรงทราบ* |
| mourir | *ตาย* taai | *เสียชีวิต* sǐa chii-wít | *สวรรคต* sà-wǎn-khót (roi) |
| dormir | *นอน* | *นอน* | *บรรทม* ban-thom |

## Avec un moine
On l'appelle *หลวงพ่อ* (lǔang phâaw) ou *พระอาจารย์* (phrá aa-jaan) ; un homme dit *ผม*, et la réponse polie est *ครับ / ค่ะ* ; on salue les mains jointes, plus haut que d'ordinaire.

## Langue royale : trois outils
1. *ทรง* (song) + verbe
2. *พระ-* devant les noms : ***พระ**หัตถ์* la main
3. des mots khmers et sanskrits

On la **comprend** (télévision, musées) ; on ne l'emploie presque jamais. Respect de rigueur : l'offense à la famille royale est punie par la loi.`,
  romanisation: {"ฉัน":"chǎn","กิน":"gin","เสวย":"sà-wǒoei","ทราบ":"sâap","ตาย":"taai","ทาน":"thaan","ทานข้าวหรือยังคะ":"thaan khâao rǔue yang khá","กินข้าวหรือยังคะ":"gin khâao rǔue yang khá"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour un moine, « manger » se dit", options: ["ฉัน", "กิน", "เสวย"], reponse: "ฉัน" },
    { type: "paires", paires: [["รับประทาน", "manger (formel)"], ["ทาน", "manger (poli)"], ["ท่าน", "vous (très respectueux)"], ["ทราบ", "savoir (poli)"], ["พระ", "moine"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "forme polie de « รู้ »", options: ["ทราบ", "ตาย", "ทาน"], reponse: "ทราบ" },
    { type: "ordre", question: "Je vous en prie, servez-vous.", mots: ["เชิญ", "รับประทาน", "อาหาร", "ค่ะ"], reponses: ["เชิญ รับประทาน อาหาร ค่ะ"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« เสียชีวิต »", options: ["décéder", "gaspiller", "vivre"], reponse: "décéder" },
    { type: "dictee", audio: "ทานข้าวหรือยังคะ", traduction: "Avez-vous mangé ?", reponses: ["ทานข้าวหรือยังคะ"] },
    { type: "trous", question: "ขอโทษผมไม่___ครับ", indice: "sais (poli)", reponses: ["ทราบ"] },
    { type: "ecoute", audio: "ท่านผู้โดยสารโปรดทราบ", traduction: "Mesdames et Messieurs les passagers, votre attention.", options: ["ท่านผู้โดยสารโปรดทราบ", "ขอโทษผมไม่ทราบครับ", "พระกำลังฉันอาหาร"], reponse: "ท่านผู้โดยสารโปรดทราบ" },
    { type: "traduction", sens: "fr-en", question: "Avez-vous mangé ? (poli, une femme parle)", reponses: ["ทานข้าวหรือยังคะ / กินข้าวหรือยังคะ"] },
    { type: "ordre", question: "Les nouvelles de la Cour emploient la langue royale.", mots: ["ข่าว", "ใน", "พระราชสำนัก", "ใช้", "ราชาศัพท์"], reponses: ["ข่าว ใน พระราชสำนัก ใช้ ราชาศัพท์"] },
    { type: "dictee", audio: "พระกำลังฉันอาหาร", traduction: "Le moine est en train de manger.", reponses: ["พระกำลังฉันอาหาร"] },
  ],
});
