Cours.lecon("thai", {
  id: "b2-u02-l01",
  titre: "Mots savants",
  objectifs: ["Reconnaître les racines pali et sanskrites", "Décomposer un mot long", "Lire la syllabe de liaison"],
  vocabulaire: [
    { id: "th.ma-haa-wit-tha-yaa-lai", en: "มหาวิทยาลัย", rom: "má-hǎa-wít-thá-yaa-lai", fr: "université", note: "grand + savoir + demeure.", exemple: { en: "เขาเรียนที่มหาวิทยาลัย", rom: "khǎo rian thîi má-hǎa-wít-thá-yaa-lai", fr: "Il étudie à l'université." } },
    { id: "th.wit-tha-yaa-saat", en: "วิทยาศาสตร์", rom: "wít-thá-yaa-sàat", fr: "science", exemple: { en: "ฉันชอบวิชาวิทยาศาสตร์", rom: "chǎn châawp wí-chaa wít-thá-yaa-sàat", fr: "J'aime la matière « sciences »." } },
    { id: "th.pra-wat-ti-saat", en: "ประวัติศาสตร์", rom: "prà-wàt-tì-sàat", fr: "histoire (discipline)", exemple: { en: "ครูสอนประวัติศาสตร์ไทย", rom: "khruu sǎawn prà-wàt-tì-sàat thai", fr: "Le professeur enseigne l'histoire thaïe." } },
    { id: "th.thoo-ra-sap", en: "โทรศัพท์", rom: "thoo-rá-sàp", fr: "téléphone", note: "loin (tele) + son.", exemple: { en: "โทรศัพท์ผมหาย", rom: "thoo-rá-sàp phǒm hǎai", fr: "J'ai perdu mon téléphone." } },
    { id: "th.tha-naa-khaan", en: "ธนาคาร", rom: "thá-naa-khaan", fr: "banque", note: "richesse + bâtiment.", exemple: { en: "ธนาคารเปิดกี่โมง", rom: "thá-naa-khaan pòoet gìi moong", fr: "À quelle heure ouvre la banque ?" } },
    { id: "th.raat-cha-gaan", en: "ราชการ", rom: "râat-chá-gaan", fr: "administration / service de l'État", note: "roi + affaires.", exemple: { en: "วันนี้เป็นวันหยุดราชการ", rom: "wan-níi pen wan yùt râat-chá-gaan", fr: "Aujourd'hui est un jour férié." } },
  ],
  grammaire: `## Le grec et le latin du thaï
Les mots courts sont souvent **thaïs** ; les longs, souvent **indiens** :
| Thaï | Savant | Sens |
|---|---|---|
| *ใจ* | *จิต* jìt | esprit |
| *เมือง* | *นคร* ná-khaawn | ville |
| *พระอาทิตย์* | *สุริยะ* sù-rí-yá | soleil |
| *ลูกชาย* | *บุตร* bùt | fils |

## Les briques
| | Sens | Exemple |
|---|---|---|
| *มหา-* | grand | *มหาสมุทร* océan |
| *-ศาสตร์* | science | *ภาษาศาสตร์* linguistique |
| *-กร* | celui qui fait | *เกษตรกร* agriculteur |
| *-ภาพ* | état | *สุขภาพ* (sùk-khà-phâap) santé |
| *-กรรม* | acte | *วัฒนธรรม / กิจกรรม* activité |
| *-ภัย* | danger | *อุทกภัย* inondation |

## L'ordre est inversé
En thaï : *บ้าน**ใหญ่*** (nom + adjectif). Dans un composé savant : ***มหา**วิทยาลัย* (« **grande** université »).

## La syllabe de liaison
La consonne au joint se lit **deux fois** : *สุขภาพ* → sù**k-kh**à-phâap ; *ราชการ* → râa**t-ch**á-gaan.`,
  romanisation: {"ธนาคาร":"thá-naa-khaan","โทรศัพท์ผมหาย":"thoo-rá-sàp phǒm hǎai","โทรศัพท์ของผมหาย":"thoo-rá-sàp khǎawng phǒm hǎai","ผมทำโทรศัพท์หาย":"phǒm tham thoo-rá-sàp hǎai"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« -ศาสตร์ »", options: ["science", "danger", "état"], reponse: "science" },
    { type: "paires", paires: [["มหาวิทยาลัย", "université"], ["วิทยาศาสตร์", "science"], ["ประวัติศาสตร์", "histoire (discipline)"], ["โทรศัพท์", "téléphone"], ["ธนาคาร", "banque"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« มหา- »", options: ["grand", "petit", "nouveau"], reponse: "grand" },
    { type: "ordre", question: "Il étudie à l'université.", mots: ["เขา", "เรียน", "ที่", "มหาวิทยาลัย"], reponses: ["เขา เรียน ที่ มหาวิทยาลัย"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« สุขภาพ »", options: ["santé", "bonheur parfait", "photo"], reponse: "santé" },
    { type: "dictee", audio: "ฉันชอบวิชาวิทยาศาสตร์", traduction: "J'aime la matière « sciences ».", reponses: ["ฉันชอบวิชาวิทยาศาสตร์"] },
    { type: "trous", question: "___เปิดกี่โมง", indice: "banque", reponses: ["ธนาคาร"] },
    { type: "ecoute", audio: "ครูสอนประวัติศาสตร์ไทย", traduction: "Le professeur enseigne l'histoire thaïe.", options: ["ครูสอนประวัติศาสตร์ไทย", "โทรศัพท์ผมหาย", "ธนาคารเปิดกี่โมง"], reponse: "ครูสอนประวัติศาสตร์ไทย" },
    { type: "traduction", sens: "fr-en", question: "J'ai perdu mon téléphone. (homme)", reponses: ["โทรศัพท์ผมหาย / โทรศัพท์ของผมหาย / ผมทำโทรศัพท์หาย"] },
    { type: "ordre", question: "Aujourd'hui est un jour férié.", mots: ["วันนี้", "เป็น", "วัน", "หยุด", "ราชการ"], reponses: ["วันนี้ เป็น วัน หยุด ราชการ"] },
    { type: "dictee", audio: "ธนาคารเปิดกี่โมง", traduction: "À quelle heure ouvre la banque ?", reponses: ["ธนาคารเปิดกี่โมง"] },
  ],
});
