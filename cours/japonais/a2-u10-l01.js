Cours.lecon("japonais", {
  id: "a2-u10-l01",
  titre: "En voyage",
  objectifs: ["Acheter un billet", "Demander son chemin", "Arriver à l'hôtel"],
  vocabulaire: [
    { id: "ja.kippu", en: "きっぷ", rom: "kippu", fr: "billet", exemple: { en: "きっぷうりばは どこですか。", rom: "kippu uriba wa doko desu ka.", fr: "Où est le guichet ?" } },
    { id: "ja.norikae", en: "のりかえ", rom: "norikae", fr: "correspondance", exemple: { en: "しんじゅくで のりかえて ください。", rom: "Shinjuku de norikaete kudasai.", fr: "Changez à Shinjuku." } },
    { id: "ja.massugu", en: "まっすぐ", rom: "massugu", fr: "tout droit", exemple: { en: "まっすぐ いって、 ひだりです。", rom: "massugu itte, hidari desu.", fr: "Allez tout droit, puis c'est à gauche." } },
    { id: "ja.yoyaku", en: "よやく", rom: "yoyaku", fr: "réservation", exemple: { en: "よやくした デュポンです。", rom: "yoyaku shita Dyupon desu.", fr: "J'ai une réservation au nom de Dupont." } },
    { id: "ja.shinkansen", en: "しんかんせん", rom: "shinkansen", fr: "train à grande vitesse", exemple: { en: "しんかんせんは はやいです。", rom: "shinkansen wa hayai desu.", fr: "Le Shinkansen est rapide." } },
    { id: "ja.nimotsu", en: "にもつ", rom: "nimotsu", fr: "bagages", exemple: { en: "にもつを あずけても いいですか。", rom: "nimotsu o azukete mo ii desu ka.", fr: "Puis-je laisser mes bagages ?" } },
  ],
  grammaire: `## À la gare
| Japonais | Français |
|---|---|
| *きょうとまで いちまい ください。* | Un billet pour Kyoto. |
| *この でんしゃは うえのに いきますか。* | Ce train va-t-il à Ueno ? |
| *なんばんせんですか。* (nanbansen) | Quelle voie ? |
| *つぎは…* (tsugi wa) | Prochain arrêt… |

## Le chemin
- *まっすぐ* tout droit, *みぎ* droite, *ひだり* gauche
- *しんごう* (shingō) feu, *かど* (kado) coin
- *〜て、〜て* : on enchaîne les étapes : *まっすぐ いっ**て**、 みぎに まがっ**て** ください。*

## À l'hôtel
- *チェックインを おねがいします。* (chekku-in)
- *Wi-Fiの パスワードは なんですか。*
- *りょかん* (ryokan) auberge traditionnelle, *おんせん* (onsen) source chaude

## À lire partout
| Kanji | Sens |
|---|---|
| *入口* iriguchi | entrée |
| *出口* deguchi | sortie |
| *駅* eki | gare |
| *男 / 女* | hommes / femmes |`,
  romanisation: {"のりかえて":"norikaete","きっぷうりばは どこですか。":"kippu uriba wa doko desu ka","この でんしゃは きょうとに いきますか。":"kono densha wa Kyōto ni ikimasu ka","この でんしゃは きょうとへ いきますか。":"kono densha wa Kyōto e ikimasu ka"},
  exercices: [
    { type: "trous", question: "しんじゅくで ___ ください。", indice: "changez", reponses: ["のりかえて / 乗り換えて"] },
    { type: "paires", paires: [["きっぷ", "billet"], ["のりかえ", "correspondance"], ["まっすぐ", "tout droit"], ["よやく", "réservation"], ["しんかんせん", "train à grande vitesse"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 出口 »", options: ["sortie", "entrée", "guichet"], reponse: "sortie" },
    { type: "ordre", question: "Changez à Shinjuku.", mots: ["しんじゅくで", "のりかえて", "ください。"], reponses: ["しんじゅくで のりかえて ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« まっすぐ いって、ひだり »", options: ["tout droit puis à gauche", "à gauche puis à droite", "demi-tour"], reponse: "tout droit puis à gauche" },
    { type: "dictee", audio: "まっすぐ いって、 ひだりです。", traduction: "Allez tout droit, puis c'est à gauche.", reponses: ["まっすぐ いって、 ひだりです。"] },
    { type: "traduction", sens: "fr-en", question: "Où est le guichet ?", reponses: ["きっぷうりばは どこですか。 / 切符売り場はどこですか"] },
    { type: "ecoute", audio: "にもつを あずけても いいですか。", traduction: "Puis-je laisser mes bagages ?", options: ["にもつを あずけても いいですか。", "きっぷうりばは どこですか。", "よやくした デュポンです。"], reponse: "にもつを あずけても いいですか。" },
    { type: "traduction", sens: "fr-en", question: "Ce train va-t-il à Kyoto ?", reponses: ["この でんしゃは きょうとに いきますか。 / この電車は京都に行きますか / この でんしゃは きょうとへ いきますか。"] },
    { type: "ordre", question: "J'ai une réservation au nom de Dupont.", mots: ["よやくした", "デュポンです。"], reponses: ["よやくした デュポンです。"] },
    { type: "dictee", audio: "きっぷうりばは どこですか。", traduction: "Où est le guichet ?", reponses: ["きっぷうりばは どこですか。"] },
  ],
});
