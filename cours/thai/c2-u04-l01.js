Cours.lecon("thai", {
  id: "c2-u04-l01",
  titre: "555 et compagnie",
  objectifs: ["Comprendre les messages et les réseaux", "Saisir les jeux de mots", "Savoir quand s'en abstenir"],
  vocabulaire: [
    { id: "th.haa-haa-haa", en: "555", rom: "hâa hâa hâa", fr: "ha ha ha", note: "On écrit 555 car 5 se dit hâa.", exemple: { en: "ตลกมากห้าห้าห้า", rom: "tà-lòk mâak hâa hâa hâa", fr: "Trop drôle, ha ha ha !" } },
    { id: "th.pang", en: "ปัง", rom: "pang", fr: "génial, réussi", exemple: { en: "ชุดนี้ปังมาก", rom: "chút níi pang mâak", fr: "Cette tenue est canon." } },
    { id: "th.ta-lok", en: "ตลก", rom: "tà-lòk", fr: "drôle", exemple: { en: "เรื่องนี้ตลกจัง", rom: "rûeang níi tà-lòk jang", fr: "Cette histoire est trop drôle." } },
    { id: "th.seng", en: "เซ็ง", rom: "seng", fr: "dégoûté, blasé", exemple: { en: "วันนี้เซ็งจริงๆ", rom: "wan níi seng jing jing", fr: "Aujourd'hui, j'en ai vraiment marre." } },
    { id: "th.saaeo", en: "แซว", rom: "saaeo", fr: "taquiner", exemple: { en: "เพื่อนชอบแซวผม", rom: "phûuean châwp saaeo phǒm", fr: "Mes amis aiment me taquiner." } },
    { id: "th.ma-noo", en: "มโน", rom: "má-noo", fr: "se faire des films", exemple: { en: "อย่ามโนไปเอง", rom: "yàa má-noo pai eeng", fr: "Ne te fais pas des films." } },
  ],
  grammaire: `## Écrire comme on parle
| Écrit normal | Messages |
|---|---|
| *ครับ* | *คับ, ค้าบ* |
| *ค่ะ* | *ค่า, ค้า* |
| *ใช่ไหม* | *ชิมิ* (plaisant) |
| *อะไร* | *ไร, ไรอะ* |
| *ก็* | *ก้อ* |
| *จริงๆ* | *จิงๆ* |

## Allonger pour attendrir
*จ้าาา, น่ารักอ่าาา, มากกก* : la répétition de la dernière lettre remplace l'intonation.

## Les jeux de mots
Le thaï adore les tons qui changent tout et les inversions de syllabes (*คำผวน*, kham phǔan) : on échange les rimes de deux syllabes. Beaucoup de blagues innocentes deviennent grossières ainsi : si tout le monde rit et pas vous, c'est sans doute un *คำผวน*.

## Prudence
- *กู / มึง* (kuu / mueng) : très grossier avec un inconnu, tendre entre vieux amis. N'imitez pas.
- *แก* (kaae) : entre amis seulement.
- Dans un message de travail : ni 555, ni *คับ*.
- L'argot passe vite : *จ๊าบ* fait très années 90.`,
  romanisation: {"ครับ":"khráp","คับ":"kháp","ค้าบ":"kháap","ปัง":"pang","เพื่อนชอบแซวผม":"phûuean châwp saaeo phǒm","เพื่อนชอบแซวฉัน":"phûuean châwp saaeo chǎn","เพื่อนๆ ชอบแซวผม":"phûuean phûuean châwp saaeo phǒm"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 555 » veut dire", options: ["ha ha ha", "au secours", "cent cinquante-cinq bahts chacun"], reponse: "ha ha ha" },
    { type: "paires", paires: [["555", "ha ha ha"], ["ปัง", "génial, réussi"], ["ตลก", "drôle"], ["เซ็ง", "dégoûté, blasé"], ["แซว", "taquiner"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À un client, on écrit", options: ["ครับ", "คับ", "ค้าบ"], reponse: "ครับ" },
    { type: "ordre", question: "Trop drôle, ha ha ha !", mots: ["ตลก", "มาก", "ห้าห้าห้า"], reponses: ["ตลก มาก ห้าห้าห้า"] },
    { type: "trous", question: "ชุดนี้___มาก", indice: "canon", reponses: ["ปัง"] },
    { type: "dictee", audio: "ชุดนี้ปังมาก", traduction: "Cette tenue est canon.", reponses: ["ชุดนี้ปังมาก"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« อย่ามโน »", options: ["Ne te fais pas des films.", "Ne téléphone pas.", "Ne bois pas."], reponse: "Ne te fais pas des films." },
    { type: "ecoute", audio: "เรื่องนี้ตลกจัง", traduction: "Cette histoire est trop drôle.", options: ["เรื่องนี้ตลกจัง", "วันนี้เซ็งจริงๆ", "เพื่อนชอบแซวผม"], reponse: "เรื่องนี้ตลกจัง" },
    { type: "traduction", sens: "fr-en", question: "Mes amis aiment me taquiner.", reponses: ["เพื่อนชอบแซวผม / เพื่อนชอบแซวฉัน / เพื่อนๆ ชอบแซวผม"] },
    { type: "ordre", question: "Ne te fais pas des films.", mots: ["อย่า", "มโน", "ไป", "เอง"], reponses: ["อย่า มโน ไป เอง"] },
    { type: "dictee", audio: "เพื่อนชอบแซวผม", traduction: "Mes amis aiment me taquiner.", reponses: ["เพื่อนชอบแซวผม"] },
  ],
});
