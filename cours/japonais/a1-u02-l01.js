Cours.lecon("japonais", {
  id: "a1-u02-l01",
  titre: "Arigatō, sumimasen : la politesse",
  objectifs: ["Remercier et répondre", "S'excuser", "Demander poliment"],
  vocabulaire: [
    { id: "ja.arigato-gozaimasu", en: "ありがとうございます", rom: "arigatō gozaimasu", fr: "merci beaucoup", note: "Entre amis : ありがとう.", exemple: { en: "ほんとうに ありがとうございます。", rom: "hontō ni arigatō gozaimasu.", fr: "Merci vraiment beaucoup." } },
    { id: "ja.sumimasen", en: "すみません", rom: "sumimasen", fr: "excusez-moi / pardon", note: "Sert aussi à appeler le serveur.", exemple: { en: "すみません、 えきは どこですか。", rom: "sumimasen, eki wa doko desu ka.", fr: "Excusez-moi, où est la gare ?" } },
    { id: "ja.gomen-nasai", en: "ごめんなさい", rom: "gomen nasai", fr: "je suis désolé(e)", exemple: { en: "おそくなって ごめんなさい。", rom: "osoku natte gomen nasai.", fr: "Désolé d'être en retard." } },
    { id: "ja.do-itashimashite", en: "どういたしまして", rom: "dō itashimashite", fr: "de rien", exemple: { en: "いいえ、 どういたしまして。", rom: "iie, dō itashimashite.", fr: "Mais non, de rien." } },
    { id: "ja.onegai-shimasu", en: "おねがいします", rom: "onegai shimasu", fr: "s'il vous plaît", exemple: { en: "コーヒーを おねがいします。", rom: "kōhī o onegai shimasu.", fr: "Un café, s'il vous plaît." } },
    { id: "ja.dozo", en: "どうぞ", rom: "dōzo", fr: "je vous en prie / tenez", exemple: { en: "どうぞ、 すわって ください。", rom: "dōzo, suwatte kudasai.", fr: "Je vous en prie, asseyez-vous." } },
  ],
  grammaire: `## Trois façons de dire pardon
| Mot | Emploi |
|---|---|
| *すみません* (sumimasen) | aborder quelqu'un, petite excuse, merci gêné |
| *ごめんなさい* (gomen nasai) | s'excuser vraiment, entre proches |
| *もうしわけありません* (mōshiwake arimasen) | très formel |

## Demander ou offrir
- *おねがいします* (onegai shimasu) : je **demande**
- *どうぞ* (dōzo) : j'**offre**, je laisse passer

## À table
*いただきます* (itadakimasu) avant de manger, *ごちそうさまでした* (gochisōsama deshita) après.`,
  romanisation: {"すみません":"sumimasen","どうぞ":"dōzo","ごちそうさまでした":"gochisōsama deshita","おねがいします":"onegai shimasu","ごめんなさい":"gomen nasai","ありがとうございます":"arigatō gozaimasu","コーヒーを おねがいします。":"kōhī o onegai shimasu","コーヒーを ください。":"kōhī o kudasai","どういたしまして":"dō itashimashite"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous appelez le serveur :", options: ["すみません", "どうぞ", "ごちそうさまでした"], reponse: "すみません" },
    { type: "paires", paires: [["ありがとうございます", "merci beaucoup"], ["すみません", "excusez-moi / pardon"], ["ごめんなさい", "je suis désolé(e)"], ["どういたしまして", "de rien"], ["おねがいします", "s'il vous plaît"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous laissez passer quelqu'un :", options: ["どうぞ", "おねがいします", "ごめんなさい"], reponse: "どうぞ" },
    { type: "ordre", question: "Excusez-moi, où est la gare ?", mots: ["すみません、", "えきは", "どこですか。"], reponses: ["すみません、 えきは どこですか。"] },
    { type: "traduction", sens: "fr-en", question: "merci beaucoup", reponses: ["ありがとうございます"] },
    { type: "dictee", audio: "どうぞ、 すわって ください。", traduction: "Je vous en prie, asseyez-vous.", reponses: ["どうぞ、 すわって ください。"] },
    { type: "traduction", sens: "fr-en", question: "Un café, s'il vous plaît.", reponses: ["コーヒーを おねがいします。 / コーヒーをお願いします / コーヒーを ください。"] },
    { type: "ecoute", audio: "ほんとうに ありがとうございます。", traduction: "Merci vraiment beaucoup.", options: ["ほんとうに ありがとうございます。", "おそくなって ごめんなさい。", "いいえ、 どういたしまして。"], reponse: "ほんとうに ありがとうございます。" },
    { type: "traduction", sens: "en-fr", question: "どういたしまして", reponses: ["de rien / je vous en prie"] },
    { type: "ordre", question: "Mais non, de rien.", mots: ["いいえ、", "どういたしまして。"], reponses: ["いいえ、 どういたしまして。"] },
    { type: "dictee", audio: "おそくなって ごめんなさい。", traduction: "Désolé d'être en retard.", reponses: ["おそくなって ごめんなさい。"] },
  ],
});
