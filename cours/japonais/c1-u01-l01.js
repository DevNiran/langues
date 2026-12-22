Cours.lecon("japonais", {
  id: "c1-u01-l01",
  titre: "Apprivoiser les kanji jōyō",
  objectifs: ["Deviner une lecture grâce à la composante", "Deviner un sens grâce à la clé", "Organiser son apprentissage"],
  vocabulaire: [
    { id: "ja.bushu", en: "部首", rom: "bushu", fr: "clé (d'un kanji)", exemple: { en: "部首から意味を推測する。", rom: "bushu kara imi o suisoku suru.", fr: "On devine le sens à partir de la clé." } },
    { id: "ja.ao-c1-u01-l01", en: "青", rom: "ao", fr: "bleu", exemple: { en: "青は「せい」とも読む。", rom: "ao wa \"sei\" to mo yomu.", fr: "青 se lit aussi « sei »." } },
    { id: "ja.seiketsu", en: "清潔", rom: "seiketsu", fr: "propreté / hygiénique", exemple: { en: "清潔な部屋が好きだ。", rom: "seiketsu na heya ga suki da.", fr: "J'aime les pièces propres." } },
    { id: "ja.hareru", en: "晴れる", rom: "hareru", fr: "s'éclaircir (temps)", exemple: { en: "午後から晴れるそうだ。", rom: "gogo kara hareru sō da.", fr: "Il paraît que le temps se dégagera cet après-midi." } },
    { id: "ja.seikyusho", en: "請求書", rom: "seikyūsho", fr: "facture", exemple: { en: "請求書を送ってください。", rom: "seikyūsho o okutte kudasai.", fr: "Envoyez-moi la facture, s'il vous plaît." } },
    { id: "ja.kakijun", en: "書き順", rom: "kakijun", fr: "ordre des traits", exemple: { en: "書き順を守るときれいに書ける。", rom: "kakijun o mamoru to kirei ni kakeru.", fr: "En respectant l'ordre des traits, on écrit joliment." } },
  ],
  grammaire: `## 2 136 kanji, mais pas 2 136 dessins
Environ **80 %** ou plus sont formés d'une **clé** (le sens) et d'une **composante** (le son).

## Une même composante : 青 → sei
| Kanji | Clé | Sens | Mot |
|---|---|---|---|
| *清* | eau | pur | *清潔* **sei**ketsu |
| *晴* | soleil | ciel dégagé | *晴天* **sei**ten |
| *請* | parole | demander | *請求* **sei**kyū |
| *精* | riz | esprit, raffiné | *精神* **sei**shin |

## Les clés à connaître
| Clé | Idée |
|---|---|
| *氵* | eau : *海, 泳* |
| *言* | parole : *話, 語* |
| *忄* | cœur : *情, 性* |
| *扌* | main : *持, 押* |
| *木* | arbre : *林, 机* |
| *疒* | maladie : *病, 痛* |

## Une méthode qui tient
1. apprendre les kanji **dans des mots**
2. 5 à 10 par jour, avec des révisions espacées
3. lire tous les jours, même deux pages`,
  romanisation: {"請求書":"seikyūsho","清潔な部屋が好きだ。":"seiketsu na heya ga suki da","清潔な部屋が好きです。":"seiketsu na heya ga suki desu","きれいな部屋が好きです。":"kirei na heya ga suki desu"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La clé « 氵 » indique", options: ["l'eau", "la parole", "la maladie"], reponse: "l'eau" },
    { type: "paires", paires: [["部首", "clé (d'un kanji)"], ["青", "bleu"], ["清潔", "propreté / hygiénique"], ["晴れる", "s'éclaircir (temps)"], ["請求書", "facture"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 晴天 » se lit", options: ["seiten", "aoten", "haretsu"], reponse: "seiten" },
    { type: "ordre", question: "On devine le sens à partir de la clé.", mots: ["部首から", "意味を", "推測する。"], reponses: ["部首から 意味を 推測する。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La clé « 疒 »", options: ["maladie", "porte", "main"], reponse: "maladie" },
    { type: "dictee", audio: "青は「せい」とも読む。", traduction: "青 se lit aussi « sei ».", reponses: ["青は「せい」とも読む。"] },
    { type: "trous", question: "___を送ってください。", indice: "facture", reponses: ["請求書 / せいきゅうしょ"] },
    { type: "ecoute", audio: "清潔な部屋が好きだ。", traduction: "J'aime les pièces propres.", options: ["清潔な部屋が好きだ。", "午後から晴れるそうだ。", "請求書を送ってください。"], reponse: "清潔な部屋が好きだ。" },
    { type: "traduction", sens: "fr-en", question: "J'aime les pièces propres.", reponses: ["清潔な部屋が好きだ。 / 清潔な部屋が好きです。 / きれいな部屋が好きです。"] },
    { type: "ordre", question: "En respectant l'ordre des traits, on écrit joliment.", mots: ["書き順を", "守ると", "きれいに", "書ける。"], reponses: ["書き順を 守ると きれいに 書ける。"] },
    { type: "dictee", audio: "請求書を送ってください。", traduction: "Envoyez-moi la facture, s'il vous plaît.", reponses: ["請求書を送ってください。"] },
  ],
});
