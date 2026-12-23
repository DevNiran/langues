Cours.lecon("thai", {
  id: "a1-u01-l03",
  titre: "L'alphabet 2 : consonnes hautes et basses",
  objectifs: ["Lire les consonnes aspirées kh, th, ph, ch", "Connaître les trois classes de consonnes", "Lire les voyelles écrites devant : เ แ โ ไ"],
  vocabulaire: [
    { id: "th.khaa", en: "ขา", rom: "khǎa", fr: "jambe", note: "ข est une consonne haute : avec une voyelle longue, ton montant." },
    { id: "th.sii", en: "สี", rom: "sǐi", fr: "couleur" },
    { id: "th.huu", en: "หู", rom: "hǔu", fr: "oreille" },
    { id: "th.maa-chien", en: "หมา", rom: "mǎa", fr: "chien", note: "ห muet devant ม le rend « haut » : ton montant. Comparez avec มา (maa, venir)." },
    { id: "th.pai", en: "ไป", rom: "pai", fr: "aller", note: "ไ s'écrit devant mais se lit après : « pai ».", exemple: { en: "ไปดู", rom: "pai duu", fr: "aller voir" } },
    { id: "th.fai", en: "ไฟ", rom: "fai", fr: "feu / lumière" },
    { id: "th.rao", en: "เรา", rom: "rao", fr: "nous" },
    { id: "th.khao", en: "เขา", rom: "khǎo", fr: "il / elle" },
    { id: "th.maaew", en: "แมว", rom: "maaew", fr: "chat" },
    { id: "th.chaa", en: "ชา", rom: "chaa", fr: "thé" },
    { id: "th.thai", en: "ไทย", rom: "thai", fr: "thaï / Thaïlande", note: "ท = t avec un souffle ; le ย final ne se prononce pas ici.", exemple: { en: "เมืองไทย", rom: "mueang thai", fr: "la Thaïlande" } },
    { id: "th.thalee", en: "ทะเล", rom: "thá-lee", fr: "mer" },
  ],
  romanisation: {
    "ข": "kh", "ส": "s", "ห": "h", "ผ": "ph", "ฝ": "f", "ค": "kh", "ท": "th", "พ": "ph", "ช": "ch", "ร": "r", "ล": "l", "ว": "w", "ง": "ng", "ย": "y", "ฟ": "f",
    "เ": "e (devant)", "แ": "ae (devant)", "โ": "o (devant)", "ไ": "ai (devant)",
    "มา": "maa", "ไปทะเล": "pai thá-lee", "เราไปดู": "rao pai duu", "เขากินชา": "khǎo kin chaa",
  },
  grammaire: `## Le souffle : k / kh, t / th, p / ph
Le **h** du thaï n'est pas un « h » français ni un « th » anglais : c'est un **souffle** après la consonne.

| Sans souffle | Avec souffle |
|---|---|
| ก k | ข, ค **kh** |
| ต t | ถ, ท **th** |
| ป p | ผ, พ **ph** |
| จ j | ฉ, ช **ch** |

Mettez la main devant la bouche : avec *ไทย* (thai), vous sentez un souffle ; avec *ไต* (tai), presque rien.

## Les trois classes de consonnes
Plusieurs lettres font le même son, mais n'appartiennent pas à la même **classe** — et la classe décide du **ton** :

| Classe | Lettres vues | Voyelle longue sans signe → ton |
|---|---|---|
| Moyenne | ก จ ด ต บ ป อ | moyen : *ตา* taa |
| Haute | ข ฉ ถ ผ ฝ ส ห | **montant** : *ขา* khǎa |
| Basse | ค ช ท พ ฟ ร ล ว ง ย ม น | moyen : *ชา* chaa |

Astuce : **ห** muet devant une consonne basse (ม, น, ง, ย, ร, ล, ว) la fait passer en classe haute : *หมา* (mǎa, chien) ≠ *มา* (maa, venir).

## Les voyelles écrites devant
Ces voyelles **s'écrivent avant** la consonne mais **se prononcent après** :
- **เ-** = e : *เล* (lee)
- **แ-** = ae (è ouvert) : *แมว* (maaew, chat)
- **โ-** = o long
- **ไ-** / **ใ-** = ai : *ไป* (pai)
- **เ-า** = ao : *เรา* (rao)`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette consonne ?", question: "ข", options: ["kh (avec souffle)", "k (sans souffle)", "b"], reponse: "kh (avec souffle)" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "ไป", options: ["pai", "aip", "pii"], reponse: "pai", explication: "ไ s'écrit devant mais se lit après la consonne." },
    { type: "qcm", sansRom: true, consigne: "Quel ton porte ขา (consonne haute + voyelle longue) ?", question: "ขา", options: ["montant", "moyen", "descendant"], reponse: "montant" },
    { type: "ecoute", sansRom: true, audio: "หมา", traduction: "chien", options: ["หมา", "มา"], reponse: "หมา", explication: "La voix monte : mǎa (chien). Plat : maa (venir)." },
    { type: "ecoute", sansRom: true, audio: "แมว", traduction: "chat", options: ["แมว", "เรา", "ไฟ"], reponse: "แมว" },
    { type: "paires", paires: [["หู", "oreille"], ["สี", "couleur"], ["ชา", "thé"], ["ทะเล", "mer"]] },
    { type: "dictee", audio: "ไทย", traduction: "thaï", reponses: ["ไทย"], explication: "En lettres latines : « thai »." },
    { type: "dictee", audio: "เรา", traduction: "nous", reponses: ["เรา"] },
    { type: "traduction", sens: "fr-en", question: "aller", reponses: ["ไป"] },
    { type: "traduction", sens: "fr-en", question: "chat", reponses: ["แมว"] },
    { type: "trous", question: "เรา___ดู (nous allons voir)", indice: "aller", reponses: ["ไป"] },
    { type: "dictee", audio: "เขากินชา", traduction: "Il boit du thé.", reponses: ["เขากินชา"], explication: "Dans la langue de tous les jours, on « mange » (กิน) aussi les boissons. Plus soigné : ดื่ม (dùuem, boire)." },
    { type: "traduction", sens: "fr-en", question: "aller à la mer", reponses: ["ไปทะเล"] },
    { type: "ecoute", sansRom: true, audio: "ไฟ", traduction: "feu / lumière", options: ["ไฟ", "ไป", "ไทย"], reponse: "ไฟ" },
    { type: "traduction", sens: "fr-en", question: "il / elle", reponses: ["เขา"] },
    { type: "traduction", sens: "en-fr", question: "เราไปดู", reponses: ["Nous allons voir. / On va voir. / Allons voir."] },
  ],
});
