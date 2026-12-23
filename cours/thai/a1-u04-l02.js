Cours.lecon("thai", {
  id: "a1-u04-l02",
  titre: "Les bahts et les classificateurs",
  objectifs: ["Demander un prix", "Compter avec un classificateur", "Dire son âge"],
  vocabulaire: [
    { id: "th.thao-rai", en: "เท่าไร", rom: "thâo-rai", fr: "combien (prix)", note: "Aussi écrit เท่าไหร่.", exemple: { en: "อันนี้ราคาเท่าไร", rom: "an níi raa-khaa thâo-rai", fr: "Combien coûte celui-ci ?" } },
    { id: "th.baat", en: "บาท", rom: "bàat", fr: "baht", exemple: { en: "ทั้งหมดห้าสิบบาท", rom: "tháng-mòt hâa-sìp bàat", fr: "Cinquante bahts en tout." } },
    { id: "th.khon", en: "คน", rom: "khon", fr: "personne (et son classificateur)", exemple: { en: "มากันกี่คนคะ", rom: "maa kan kìi khon khá", fr: "Vous êtes combien ?" } },
    { id: "th.tua", en: "ตัว", rom: "tua", fr: "(classificateur : animaux, vêtements)", exemple: { en: "ผมมีหมาสองตัว", rom: "phǒm mii mǎa sǎawng tua", fr: "J'ai deux chiens." } },
    { id: "th.gaaew", en: "แก้ว", rom: "kâaew", fr: "verre", exemple: { en: "ขอน้ำส้มหนึ่งแก้ว", rom: "khǎaw náam sôm nùeng kâaew", fr: "Un verre de jus d'orange, s'il vous plaît." } },
    { id: "th.aa-yu", en: "อายุ", rom: "aa-yú", fr: "âge", exemple: { en: "คุณอายุเท่าไร", rom: "khun aa-yú thâo-rai", fr: "Quel âge as-tu ?" } },
  ],
  grammaire: `## Nom + nombre + classificateur
| Nom | Nombre | Classificateur |
|---|---|---|
| *หมา* chien | *สอง* deux | *ตัว* |
| *น้ำ* eau | *สาม* trois | *ขวด* khùat |

## Les plus utiles
| | Pour |
|---|---|
| *คน* khon | personnes |
| *ตัว* tua | animaux, vêtements, tables |
| *อัน* an | petits objets, **passe-partout** |
| *ขวด* khùat | bouteilles |
| *แก้ว* kâaew | verres |
| *จาน* jaan | assiettes |
| *คัน* khan | véhicules, parapluies |
| *เล่ม* lêm | livres |
| *ใบ* bai | billets, sacs, chapeaux |

## Ce…-ci : nom + classificateur + นี้
*หมา**ตัวนี้*** (mǎa tua níi) — ce chien-ci

## L'âge
*ผมอายุ**ยี่สิบห้าปี*** (phǒm aa-yú yîi-sìp-hâa pii) — J'ai 25 ans.
*กี่* (kìi) + classificateur = « combien de » : *กี่คน, กี่ปี*`,
  romanisation: {"ตัว":"tua","ขวด":"khùat","สองคน":"sǎawng khon","สองตัว":"sǎawng tua","คนสอง":"khon sǎawng","เท่าไร":"thâo-rai","อันนี้เท่าไร":"an níi thâo-rai","ราคาเท่าไร":"raa-khaa thâo-rai","เท่าไหร่":"thâo-rài","อันนี้เท่าไรครับ":"an níi thâo-rai khráp","อันนี้เท่าไรคะ":"an níi thâo-rai khá","อัน":"an","คัน":"khan","เล่ม":"lêm"},
  exercices: [
    { type: "trous", question: "ผมมีหมาสอง___", indice: "(animaux)", reponses: ["ตัว"] },
    { type: "paires", paires: [["เท่าไร", "combien (prix)"], ["บาท", "baht"], ["คน", "personne (et son classificateur)"], ["ตัว", "(classificateur : animaux, vêtements)"], ["แก้ว", "verre"]] },
    { type: "trous", question: "ขอน้ำสอง___", indice: "bouteilles", reponses: ["ขวด"] },
    { type: "ordre", question: "Combien coûte celui-ci ?", mots: ["อันนี้", "ราคา", "เท่าไร"], reponses: ["อันนี้ ราคา เท่าไร"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« deux personnes »", options: ["สองคน", "สองตัว", "คนสอง"], reponse: "สองคน" },
    { type: "dictee", audio: "ทั้งหมดห้าสิบบาท", traduction: "Cinquante bahts en tout.", reponses: ["ทั้งหมดห้าสิบบาท"] },
    { type: "traduction", sens: "fr-en", question: "Combien ça coûte ?", reponses: ["เท่าไร / อันนี้เท่าไร / ราคาเท่าไร / เท่าไหร่ / อันนี้เท่าไรครับ / อันนี้เท่าไรคะ"] },
    { type: "ecoute", audio: "มากันกี่คนคะ", traduction: "Vous êtes combien ?", options: ["มากันกี่คนคะ", "ผมมีหมาสองตัว", "ขอน้ำส้มหนึ่งแก้ว"], reponse: "มากันกี่คนคะ" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le classificateur passe-partout", options: ["อัน", "คัน", "เล่ม"], reponse: "อัน" },
    { type: "ordre", question: "Quel âge as-tu ?", mots: ["คุณ", "อายุ", "เท่าไร"], reponses: ["คุณ อายุ เท่าไร"] },
    { type: "dictee", audio: "ขอน้ำส้มหนึ่งแก้ว", traduction: "Un verre de jus d'orange, s'il vous plaît.", reponses: ["ขอน้ำส้มหนึ่งแก้ว"] },
  ],
});
