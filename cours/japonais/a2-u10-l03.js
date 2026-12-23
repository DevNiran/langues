Cours.lecon("japonais", {
  id: "a2-u10-l03",
  titre: "À l'hôtel",
  objectifs: ["Donner sa réservation", "Demander un service", "Séjourner dans un ryokan"],
  vocabulaire: [
    { id: "ja.yoyaku", en: "よやく", rom: "yoyaku", fr: "réservation", exemple: { en: "よやくした デュポンです。", rom: "yoyaku shita Dyupon desu.", fr: "J'ai une réservation au nom de Dupont." } },
    { id: "ja.nimotsu", en: "にもつ", rom: "nimotsu", fr: "bagages", exemple: { en: "にもつを あずけても いいですか。", rom: "nimotsu o azukete mo ii desu ka.", fr: "Puis-je laisser mes bagages ?" } },
    { id: "ja.heya", en: "へや", rom: "heya", fr: "chambre / pièce", exemple: { en: "しずかな へやは ありますか。", rom: "shizuka na heya wa arimasu ka.", fr: "Avez-vous une chambre calme ?" } },
    { id: "ja.kagi", en: "かぎ", rom: "kagi", fr: "clé", exemple: { en: "へやの かぎを なくしました。", rom: "heya no kagi o nakushimashita.", fr: "J'ai perdu la clé de la chambre." } },
    { id: "ja.onsen", en: "おんせん", rom: "onsen", fr: "source chaude", exemple: { en: "おんせんは なんじまでですか。", rom: "onsen wa nanji made desu ka.", fr: "Les bains sont ouverts jusqu'à quelle heure ?" } },
    { id: "ja.kowareru", en: "こわれる", rom: "kowareru", fr: "se casser, être en panne", exemple: { en: "エアコンが こわれています。", rom: "eakon ga kowarete imasu.", fr: "La climatisation est en panne." } },
  ],
  grammaire: `## À la réception
| Japonais | Français |
|---|---|
| *チェックインを おねがいします。* (chekku-in) | Je voudrais prendre ma chambre. |
| *チェックアウトは なんじですか。* | À quelle heure faut-il partir ? |
| *ちょうしょくは ついていますか。* (chōshoku) | Le petit-déjeuner est compris ? |
| *Wi-Fiの パスワードは なんですか。* | Quel est le mot de passe du wifi ? |

## Combien de nuits ?
*いっぱく* (ippaku) 1 nuit, *にはく* (nihaku) 2 nuits, *さんぱく* (sanpaku) 3 nuits. *にはく みっか* : 2 nuits, 3 jours.

## Au ryokan
Le *りょかん* (ryokan) est l'auberge traditionnelle.
1. On enlève ses chaussures à l'entrée.
2. On dort sur un *ふとん* (futon) posé sur les tatamis.
3. Avant d'entrer dans le bain, on **se lave** entièrement ; pas de savon ni de maillot dans l'eau.`,
  romanisation: {"よやく":"yoyaku","こわれて":"kowarete","にもつを あずけても いいですか。":"nimotsu o azukete mo ii desu ka."},
  exercices: [
    { type: "trous", question: "___した デュポンです。", indice: "réservation", reponses: ["よやく / 予約"] },
    { type: "paires", paires: [["よやく", "réservation"], ["にもつ", "bagages"], ["へや", "chambre / pièce"], ["かぎ", "clé"], ["おんせん", "source chaude"]] },
    { type: "trous", question: "エアコンが ___います。", indice: "en panne", reponses: ["こわれて / 壊れて"] },
    { type: "ordre", question: "Puis-je laisser mes bagages ?", mots: ["にもつを", "あずけても", "いいですか。"], reponses: ["にもつを あずけても いいですか。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« にはく みっか »", options: ["deux nuits, trois jours", "deux ou trois personnes", "le 2 ou le 3"], reponse: "deux nuits, trois jours" },
    { type: "dictee", audio: "しずかな へやは ありますか。", traduction: "Avez-vous une chambre calme ?", reponses: ["しずかな へやは ありますか。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avant d'entrer dans un おんせん", options: ["on se lave", "on met un maillot", "on mange"], reponse: "on se lave" },
    { type: "ecoute", audio: "へやの かぎを なくしました。", traduction: "J'ai perdu la clé de la chambre.", options: ["へやの かぎを なくしました。", "よやくした デュポンです。", "おんせんは なんじまでですか。"], reponse: "へやの かぎを なくしました。" },
    { type: "traduction", sens: "fr-en", question: "Puis-je laisser mes bagages ?", reponses: ["にもつを あずけても いいですか。 / 荷物を預けてもいいですか"] },
    { type: "ordre", question: "Les bains sont ouverts jusqu'à quelle heure ?", mots: ["おんせんは", "なんじまでですか。"], reponses: ["おんせんは なんじまでですか。"] },
    { type: "dictee", audio: "よやくした デュポンです。", traduction: "J'ai une réservation au nom de Dupont.", reponses: ["よやくした デュポンです。"] },
  ],
});
