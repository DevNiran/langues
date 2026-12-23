Cours.lecon("japonais", {
  id: "a2-u10-l01",
  titre: "Les transports",
  objectifs: ["Acheter un billet", "Changer de train", "Demander son chemin"],
  vocabulaire: [
    { id: "ja.kippu", en: "きっぷ", rom: "kippu", fr: "billet", exemple: { en: "きっぷうりばは どこですか。", rom: "kippu uriba wa doko desu ka.", fr: "Où est le guichet ?" } },
    { id: "ja.norikae", en: "のりかえ", rom: "norikae", fr: "correspondance", exemple: { en: "しんじゅくで のりかえて ください。", rom: "Shinjuku de norikaete kudasai.", fr: "Changez à Shinjuku." } },
    { id: "ja.massugu", en: "まっすぐ", rom: "massugu", fr: "tout droit", exemple: { en: "まっすぐ いって、 ひだりです。", rom: "massugu itte, hidari desu.", fr: "Allez tout droit, puis c'est à gauche." } },
    { id: "ja.shinkansen", en: "しんかんせん", rom: "shinkansen", fr: "train à grande vitesse", exemple: { en: "しんかんせんは はやいです。", rom: "shinkansen wa hayai desu.", fr: "Le Shinkansen est rapide." } },
    { id: "ja.oriru", en: "おりる", rom: "oriru", fr: "descendre", exemple: { en: "つぎの えきで おります。", rom: "tsugi no eki de orimasu.", fr: "Je descends à la prochaine gare." } },
    { id: "ja.basutei", en: "バスてい", rom: "basutei", fr: "arrêt de bus", exemple: { en: "バスていは びょういんの まえです。", rom: "basutei wa byōin no mae desu.", fr: "L'arrêt de bus est devant l'hôpital." } },
  ],
  grammaire: `## À la gare
| Japonais | Français |
|---|---|
| *きょうとまで いちまい ください。* | Un billet pour Kyoto. |
| *この でんしゃは うえのに いきますか。* | Ce train va-t-il à Ueno ? |
| *なんばんせんですか。* (nanbansen) | Quelle voie ? |
| *つぎは…* (tsugi wa) | Prochain arrêt… |

## Monter, descendre
| | |
|---|---|
| *でんしゃ**に** のる* (densha ni noru) | monter dans le train |
| *でんしゃ**を** おりる* (densha o oriru) | descendre du train |

## Le chemin
- *まっすぐ* tout droit, *みぎ* droite, *ひだり* gauche
- *しんごう* (shingō) feu, *かど* (kado) coin
- *〜て、〜て* : on enchaîne les étapes : *まっすぐ いっ**て**、 みぎに まがっ**て** ください。*

## À lire partout
| Kanji | Sens |
|---|---|
| *入口* iriguchi | entrée |
| *出口* deguchi | sortie |
| *駅* eki | gare |
| *男 / 女* | hommes / femmes |`,
  romanisation: {"のりかえて":"norikaete","きっぷうりばは どこですか。":"kippu uriba wa doko desu ka.","この でんしゃは きょうとに いきますか。":"kono densha wa Kyōto ni ikimasu ka.","この でんしゃは きょうとへ いきますか。":"kono densha wa Kyōto e ikimasu ka."},
  exercices: [
    { type: "trous", question: "しんじゅくで ___ ください。", indice: "changez", reponses: ["のりかえて / 乗り換えて"] },
    { type: "paires", paires: [["きっぷ", "billet"], ["のりかえ", "correspondance"], ["まっすぐ", "tout droit"], ["しんかんせん", "train à grande vitesse"], ["おりる", "descendre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 出口 »", options: ["sortie", "entrée", "guichet"], reponse: "sortie" },
    { type: "ordre", question: "Changez à Shinjuku.", mots: ["しんじゅくで", "のりかえて", "ください。"], reponses: ["しんじゅくで のりかえて ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« まっすぐ いって、ひだり »", options: ["tout droit puis à gauche", "à gauche puis à droite", "demi-tour"], reponse: "tout droit puis à gauche" },
    { type: "dictee", audio: "まっすぐ いって、 ひだりです。", traduction: "Allez tout droit, puis c'est à gauche.", reponses: ["まっすぐ いって、 ひだりです。"] },
    { type: "traduction", sens: "fr-en", question: "Où est le guichet ?", reponses: ["きっぷうりばは どこですか。 / 切符売り場はどこですか"] },
    { type: "ecoute", audio: "つぎの えきで おります。", traduction: "Je descends à la prochaine gare.", options: ["つぎの えきで おります。", "バスていは びょういんの まえです。", "きっぷうりばは どこですか。"], reponse: "つぎの えきで おります。" },
    { type: "traduction", sens: "fr-en", question: "Ce train va-t-il à Kyoto ?", reponses: ["この でんしゃは きょうとに いきますか。 / この電車は京都に行きますか / この でんしゃは きょうとへ いきますか。"] },
    { type: "ordre", question: "Où est le guichet ?", mots: ["きっぷうりばは", "どこですか。"], reponses: ["きっぷうりばは どこですか。"] },
    { type: "dictee", audio: "バスていは びょういんの まえです。", traduction: "L'arrêt de bus est devant l'hôpital.", reponses: ["バスていは びょういんの まえです。"] },
  ],
});
