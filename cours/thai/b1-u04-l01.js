Cours.lecon("thai", {
  id: "b1-u04-l01",
  titre: "Toute l'écriture",
  objectifs: ["Reconnaître les lettres rares", "Lire les chiffres thaïs", "Comprendre les signes spéciaux"],
  vocabulaire: [
    { id: "th.phaa-saa", en: "ภาษา", rom: "phaa-sǎa", fr: "langue", note: "ษ, lettre rare, se lit « s ».", exemple: { en: "ภาษาไทยมีห้าเสียง", rom: "phaa-sǎa thai mii hâa sǐang", fr: "La langue thaïe a cinq tons." } },
    { id: "th.pra-theet", en: "ประเทศ", rom: "prà-thêet", fr: "pays", note: "ศ final se dit « t ».", exemple: { en: "ประเทศไทยสวยมาก", rom: "prà-thêet thai sǔay mâak", fr: "La Thaïlande est très belle." } },
    { id: "th.dek-dek", en: "เด็กๆ", rom: "dèk-dèk", fr: "les enfants", note: "ๆ répète le mot.", exemple: { en: "เด็กๆเล่นในสวน", rom: "dèk-dèk lên nai sǔan", fr: "Les enfants jouent dans le jardin." } },
    { id: "th.grung-theep-b1-u04-l01", en: "กรุงเทพฯ", rom: "grung-thêep", fr: "Bangkok (abrégé)", note: "ฯ : le nom complet est bien plus long !", exemple: { en: "กรุงเทพฯเป็นเมืองหลวง", rom: "grung-thêep pen mueang-lǔang", fr: "Bangkok est la capitale." } },
    { id: "th.rue-duu", en: "ฤดู", rom: "rúe-duu", fr: "saison", note: "ฤ se lit « rue ».", exemple: { en: "ฤดูฝนเริ่มเดือนมิถุนา", rom: "rúe-duu fǒn rôoem duean mí-thù-naa", fr: "La saison des pluies commence en juin." } },
    { id: "th.sat", en: "สัตว์", rom: "sàt", fr: "animal", note: "ว์ est muet.", exemple: { en: "สวนสัตว์อยู่ไกลไหม", rom: "sǔan sàt yùu glai mái", fr: "Le zoo est-il loin ?" } },
  ],
  grammaire: `## 44 consonnes, 21 sons
Les doublons viennent du **pali** et du **sanskrit** :
| Son | Courantes | Rares |
|---|---|---|
| **s** | *ส ซ* | *ศ ษ* |
| **th** | *ท ถ* | *ธ ฑ ฒ ฐ* |
| **ph** | *พ ผ* | *ภ* |
| **n** | *น* | *ณ* |
| **y** | *ย* | *ญ* |
| **l** | *ล* | *ฬ* |

*ฃ* et *ฅ* ne s'emploient **plus**.

## Les signes
| | |
|---|---|
| *ๆ* | répéter le mot : *มาก**ๆ*** très, très |
| *ฯ* | abréviation : *กรุงเทพ**ฯ*** |
| *ฯลฯ* | etc. (*และอื่นๆ*) |
| *์* | lettre muette |
| *็* | voyelle courte : *เป**็**น* |

## Trois pièges de lecture
- *ทร* se dit souvent **s** : *ทราย* (saai) sable, *ทราบ* (sâap) savoir
- *รร* se dit **an** ou **a** : *ธรรม* (tham), *กรรไกร* (gan-grai) ciseaux
- *ห* muet devant une basse, pour changer le ton : ***ห**มา, **ห**นู*

## Les chiffres
*๐๑๒๓๔ ๕๖๗๘๙* : *๒๕๗๐* = 2570`,
  romanisation: {"ไทย":"thai","เด็กๆ เล่นในสวน":"dèk-dèk lên nai sǔan","เด็กๆ เล่นอยู่ในสวน":"dèk-dèk lên yùu nai sǔan"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ๆ » veut dire", options: ["répéter le mot", "fin de phrase", "lettre muette"], reponse: "répéter le mot" },
    { type: "paires", paires: [["ภาษา", "langue"], ["ประเทศ", "pays"], ["เด็กๆ", "les enfants"], ["กรุงเทพฯ", "Bangkok (abrégé)"], ["ฤดู", "saison"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ทราย » se prononce", options: ["saai", "thraai", "traai"], reponse: "saai" },
    { type: "ordre", question: "La langue thaïe a cinq tons.", mots: ["ภาษา", "ไทย", "มี", "ห้า", "เสียง"], reponses: ["ภาษา ไทย มี ห้า เสียง"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "๗ =", options: ["7", "9", "6"], reponse: "7" },
    { type: "dictee", audio: "ประเทศไทยสวยมาก", traduction: "La Thaïlande est très belle.", reponses: ["ประเทศไทยสวยมาก"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ศ » à la fin d'une syllabe se dit", options: ["t", "s", "n"], reponse: "t" },
    { type: "ecoute", audio: "เด็กๆเล่นในสวน", traduction: "Les enfants jouent dans le jardin.", options: ["เด็กๆเล่นในสวน", "กรุงเทพฯเป็นเมืองหลวง", "ฤดูฝนเริ่มเดือนมิถุนา"], reponse: "เด็กๆเล่นในสวน" },
    { type: "trous", question: "ประเทศ___สวยมาก", indice: "thaïe", reponses: ["ไทย"] },
    { type: "ordre", question: "Le zoo est-il loin ?", mots: ["สวน", "สัตว์", "อยู่", "ไกล", "ไหม"], reponses: ["สวน สัตว์ อยู่ ไกล ไหม"] },
    { type: "traduction", sens: "fr-en", question: "Les enfants jouent dans le jardin.", reponses: ["เด็กๆ เล่นในสวน / เด็กๆ เล่นอยู่ในสวน"] },
    { type: "dictee", audio: "ฤดูฝนเริ่มเดือนมิถุนา", traduction: "La saison des pluies commence en juin.", reponses: ["ฤดูฝนเริ่มเดือนมิถุนา"] },
  ],
});
