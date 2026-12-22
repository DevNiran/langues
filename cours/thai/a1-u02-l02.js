Cours.lecon("thai", {
  id: "a1-u02-l02",
  titre: "Les consonnes finales",
  objectifs: ["Lire les consonnes finales", "Repérer les lettres muettes", "Lire de vrais mots"],
  vocabulaire: [
    { id: "th.rot", en: "รถ", rom: "rót", fr: "voiture / véhicule", note: "ถ final se dit « t ».", exemple: { en: "รถคันนี้สวยมาก", rom: "rót khan níi sǔay mâak", fr: "Cette voiture est très belle." } },
    { id: "th.aa-haan", en: "อาหาร", rom: "aa-hǎan", fr: "nourriture / plat", note: "ร final se dit « n ».", exemple: { en: "อาหารไทยอร่อย", rom: "aa-hǎan thai à-ràauy", fr: "La cuisine thaïlandaise est bonne." } },
    { id: "th.roong-rian", en: "โรงเรียน", rom: "roong-rian", fr: "école", exemple: { en: "ลูกไปโรงเรียน", rom: "lûuk pai roong-rian", fr: "L'enfant va à l'école." } },
    { id: "th.gaa-faae", en: "กาแฟ", rom: "gaa-faae", fr: "café", exemple: { en: "ผมดื่มกาแฟทุกวัน", rom: "phǒm dùuem gaa-faae thúk wan", fr: "Je bois du café tous les jours." } },
    { id: "th.grung-theep", en: "กรุงเทพ", rom: "grung-thêep", fr: "Bangkok", exemple: { en: "ฉันอยู่กรุงเทพ", rom: "chǎn yùu grung-thêep", fr: "J'habite à Bangkok." } },
    { id: "th.jing", en: "จริง", rom: "jing", fr: "vrai", note: "Le ร ne se prononce pas.", exemple: { en: "จริงหรือเปล่า", rom: "jing rǔue plào", fr: "C'est vrai ou pas ?" } },
  ],
  grammaire: `## Huit sons seulement à la fin
| Son | S'écrit | Exemple |
|---|---|---|
| **-k** | ก ข ค ฆ | *มาก* mâak |
| **-t** | ด ต ถ ท จ ช ซ ศ ษ ส | *รถ* rót |
| **-p** | บ ป พ ฟ ภ | *ชอบ* châawp |
| **-n** | น ณ ญ ร ล ฬ | *อาหาร* aa-hǎan |
| **-ng** | ง | *จริง* jing |
| **-m** | ม | *สาม* sǎam |
| **-y** | ย | *สวย* sǔay |
| **-w** | ว | *แล้ว* láew |

Les **-k, -t, -p** finaux ne s'entendent pas éclater : la bouche se place, le son s'arrête.

## La lettre muette : ์
*การัน* (gaa-ran) rend une consonne **muette** : *เสาร์* (sǎo) samedi, *เบียร์* (bia) bière.

## La voyelle cachée
Deux consonnes sans voyelle : on ajoute **o** (*คน* khon, personne) ou **a** (*ถนน* thà-nǒn, rue).

## Pas d'espace entre les mots
Les espaces séparent les **phrases**. Repérez les voyelles placées **avant** (*เ แ โ ไ ใ*) : elles ouvrent toujours une syllabe.`,
  romanisation: {"กาแฟ":"gaa-faae","อาหารไทยอร่อย":"aa-hǎan thai à-ràauy","อาหารไทยอร่อยครับ":"aa-hǎan thai à-ràauy khráp","อาหารไทยอร่อยค่ะ":"aa-hǎan thai à-ràauy khâ"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "ร à la fin d'une syllabe se dit", options: ["n", "r", "l"], reponse: "n" },
    { type: "paires", paires: [["รถ", "voiture / véhicule"], ["อาหาร", "nourriture / plat"], ["โรงเรียน", "école"], ["กาแฟ", "café"], ["กรุงเทพ", "Bangkok"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "ส à la fin d'une syllabe se dit", options: ["t", "s", "rien"], reponse: "t" },
    { type: "ordre", question: "Cette voiture est très belle.", mots: ["รถ", "คันนี้", "สวย", "มาก"], reponses: ["รถ คันนี้ สวย มาก"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le signe « ์ »", options: ["rend la lettre muette", "allonge la voyelle", "marque le ton haut"], reponse: "rend la lettre muette" },
    { type: "dictee", audio: "อาหารไทยอร่อย", traduction: "La cuisine thaïlandaise est bonne.", reponses: ["อาหารไทยอร่อย"] },
    { type: "trous", question: "ผมดื่ม___ทุกวัน", indice: "café", reponses: ["กาแฟ"] },
    { type: "ecoute", audio: "ลูกไปโรงเรียน", traduction: "L'enfant va à l'école.", options: ["ลูกไปโรงเรียน", "ผมดื่มกาแฟทุกวัน", "ฉันอยู่กรุงเทพ"], reponse: "ลูกไปโรงเรียน" },
    { type: "traduction", sens: "fr-en", question: "La cuisine thaïlandaise est bonne.", reponses: ["อาหารไทยอร่อย / อาหารไทยอร่อยครับ / อาหารไทยอร่อยค่ะ"] },
    { type: "ordre", question: "C'est vrai ou pas ?", mots: ["จริง", "หรือ", "เปล่า"], reponses: ["จริง หรือ เปล่า"] },
    { type: "dictee", audio: "ฉันอยู่กรุงเทพ", traduction: "J'habite à Bangkok.", reponses: ["ฉันอยู่กรุงเทพ"] },
  ],
});
