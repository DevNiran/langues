Cours.lecon("japonais", {
  id: "a1-u12-l01",
  titre: "Au restaurant",
  objectifs: ["Entrer et commander", "Demander l'addition", "Parler de ses allergies"],
  vocabulaire: [
    { id: "ja.kudasai", en: "ください", rom: "kudasai", fr: "donnez-moi, s'il vous plaît", exemple: { en: "メニューを ください。", rom: "menyū o kudasai.", fr: "Le menu, s'il vous plaît." } },
    { id: "ja.irasshaimase", en: "いらっしゃいませ", rom: "irasshaimase", fr: "bienvenue (dans un magasin)", note: "On n'est pas obligé de répondre.", exemple: { en: "いらっしゃいませ、 なんめいさまですか。", rom: "irasshaimase, nanmei-sama desu ka.", fr: "Bienvenue, combien êtes-vous ?" } },
    { id: "ja.mizu", en: "みず", rom: "mizu", fr: "eau", exemple: { en: "みずを もう いっぱい ください。", rom: "mizu o mō ippai kudasai.", fr: "Encore un verre d'eau, s'il vous plaît." } },
    { id: "ja.osusume", en: "おすすめ", rom: "osusume", fr: "recommandation", exemple: { en: "おすすめは なんですか。", rom: "osusume wa nan desu ka.", fr: "Que recommandez-vous ?" } },
    { id: "ja.okaikei", en: "おかいけい", rom: "okaikei", fr: "addition", exemple: { en: "おかいけいを おねがいします。", rom: "okaikei o onegai shimasu.", fr: "L'addition, s'il vous plaît." } },
    { id: "ja.niku", en: "にく", rom: "niku", fr: "viande", exemple: { en: "これは にくが はいっていますか。", rom: "kore wa niku ga haitte imasu ka.", fr: "Y a-t-il de la viande dedans ?" } },
  ],
  grammaire: `## Une commande de bout en bout
| Moment | Phrase |
|---|---|
| appeler | *すみません！* (sumimasen) |
| montrer | *これを ください。* (kore o kudasai) |
| quantité | *ビールを **ふたつ** ください。* (bīru o futatsu kudasai) |
| recommandation | *おすすめは なんですか。* |
| avant de manger | *いただきます。* (itadakimasu) |
| payer | *おかいけいを おねがいします。* |
| en partant | *ごちそうさまでした。* (gochisōsama deshita) |

## Ce que dit le serveur
- *ごちゅうもんは。* (gochūmon wa) — Vous avez choisi ?
- *てんないで。* (tennai de) — Sur place ?
- *おもちかえりですか。* (omochikaeri desu ka) — À emporter ?

## Allergie
*たまごアレルギーが あります。* (tamago arerugī ga arimasu) — Je suis allergique aux œufs.

**Pas de pourboire** au Japon.`,
  romanisation: {"ください":"kudasai","おねがいします":"onegai shimasu","ごちそうさまでした":"gochisōsama deshita","いらっしゃいませ":"irasshaimase","いただきます":"itadakimasu","おかいけいを おねがいします。":"okaikei o onegai shimasu","おかいけい おねがいします。":"okaikei onegai shimasu","おすすめは なんですか。":"osusume wa nan desu ka"},
  exercices: [
    { type: "trous", question: "メニューを ___。", indice: "s'il vous plaît", reponses: ["ください / おねがいします"] },
    { type: "paires", paires: [["ください", "donnez-moi, s'il vous plaît"], ["いらっしゃいませ", "bienvenue (dans un magasin)"], ["みず", "eau"], ["おすすめ", "recommandation"], ["おかいけい", "addition"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous sortez du restaurant :", options: ["ごちそうさまでした", "いらっしゃいませ", "いただきます"], reponse: "ごちそうさまでした" },
    { type: "ordre", question: "Encore un verre d'eau, s'il vous plaît.", mots: ["みずを", "もう", "いっぱい", "ください。"], reponses: ["みずを もう いっぱい ください。"] },
    { type: "traduction", sens: "fr-en", question: "L'addition, s'il vous plaît.", reponses: ["おかいけいを おねがいします。 / お会計をお願いします / おかいけい おねがいします。"] },
    { type: "dictee", audio: "これは にくが はいっていますか。", traduction: "Y a-t-il de la viande dedans ?", reponses: ["これは にくが はいっていますか。"] },
    { type: "traduction", sens: "fr-en", question: "Que recommandez-vous ?", reponses: ["おすすめは なんですか。 / おすすめは何ですか"] },
    { type: "ecoute", audio: "メニューを ください。", traduction: "Le menu, s'il vous plaît.", options: ["メニューを ください。", "いらっしゃいませ、 なんめいさまですか。", "おすすめは なんですか。"], reponse: "メニューを ください。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« おもちかえりですか »", options: ["À emporter ?", "Vous payez par carte ?", "Vous êtes combien ?"], reponse: "À emporter ?" },
    { type: "ordre", question: "Que recommandez-vous ?", mots: ["おすすめは", "なんですか。"], reponses: ["おすすめは なんですか。"] },
    { type: "dictee", audio: "いらっしゃいませ、 なんめいさまですか。", traduction: "Bienvenue, combien êtes-vous ?", reponses: ["いらっしゃいませ、 なんめいさまですか。"] },
  ],
});
