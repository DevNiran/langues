Cours.lecon("japonais", {
  id: "a1-u12-l03",
  titre: "La forme て : 〜てください",
  objectifs: ["Former la forme en て", "Demander un service", "Enchaîner des actions"],
  vocabulaire: [
    { id: "ja.matte-kudasai", en: "まって ください", rom: "matte kudasai", fr: "attendez, s'il vous plaît", exemple: { en: "ちょっと まって ください。", rom: "chotto matte kudasai.", fr: "Attendez un instant, s'il vous plaît." } },
    { id: "ja.misete-kudasai", en: "みせて ください", rom: "misete kudasai", fr: "montrez-moi", exemple: { en: "パスポートを みせて ください。", rom: "pasupōto o misete kudasai.", fr: "Montrez-moi votre passeport, s'il vous plaît." } },
    { id: "ja.mo-ichido", en: "もう いちど", rom: "mō ichido", fr: "encore une fois", exemple: { en: "もう いちど いって ください。", rom: "mō ichido itte kudasai.", fr: "Répétez, s'il vous plaît." } },
    { id: "ja.yukkuri", en: "ゆっくり", rom: "yukkuri", fr: "lentement", exemple: { en: "ゆっくり はなして ください。", rom: "yukkuri hanashite kudasai.", fr: "Parlez lentement, s'il vous plaît." } },
    { id: "ja.tetsudatte-kudasai", en: "てつだって ください", rom: "tetsudatte kudasai", fr: "aidez-moi", exemple: { en: "すみません、 てつだって ください。", rom: "sumimasen, tetsudatte kudasai.", fr: "Excusez-moi, aidez-moi s'il vous plaît." } },
    { id: "ja.oshiete-kudasai", en: "おしえて ください", rom: "oshiete kudasai", fr: "dites-moi / apprenez-moi", exemple: { en: "みちを おしえて ください。", rom: "michi o oshiete kudasai.", fr: "Indiquez-moi le chemin, s'il vous plaît." } },
  ],
  grammaire: `## La forme la plus utile du japonais
| Groupe | -ます | -て |
|---|---|---|
| **2** (radical en -e, parfois -i) | *たべます* | *たべ**て*** tabete |
| **3** | *します / きます* | *し**て** / き**て*** shite / kite |

## Groupe 1 : selon la syllabe avant ます
| Avant ます | て | Exemple |
|---|---|---|
| い, ち, り | **って** | *まちます → ま**って*** matte |
| み, び, に | **んで** | *のみます → の**んで*** nonde |
| き | **いて** | *かきます → か**いて*** kaite |
| ぎ | **いで** | *およぎます → およ**いで*** oyoide |
| し | **して** | *はなします → はな**して*** hanashite |

Exception : *いきます → い**って*** (itte)

## Trois emplois tout de suite
1. **demander** : *〜て ください*
2. **enchaîner** : *おき**て**、 たべ**て**、 いきます。* — Je me lève, je mange et j'y vais.
3. **en train de** : *たべ**て います***`,
  romanisation: {"って":"tte","のんで":"nonde","のみて":"nomite","のって":"notte","いって":"itte","いいて":"iite","いきて":"ikite","ゆっくり はなして ください。":"yukkuri hanashite kudasai","まって ください。":"matte kudasai"},
  exercices: [
    { type: "trous", question: "ちょっと ま___ ください。", indice: "attendez", reponses: ["って"] },
    { type: "paires", paires: [["まって ください", "attendez, s'il vous plaît"], ["みせて ください", "montrez-moi"], ["もう いちど", "encore une fois"], ["ゆっくり", "lentement"], ["てつだって ください", "aidez-moi"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "forme て de « のみます »", options: ["のんで", "のみて", "のって"], reponse: "のんで" },
    { type: "ordre", question: "Attendez un instant, s'il vous plaît.", mots: ["ちょっと", "まって", "ください。"], reponses: ["ちょっと まって ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "forme て de « いきます »", options: ["いって", "いいて", "いきて"], reponse: "いって" },
    { type: "dictee", audio: "パスポートを みせて ください。", traduction: "Montrez-moi votre passeport, s'il vous plaît.", reponses: ["パスポートを みせて ください。"] },
    { type: "traduction", sens: "fr-en", question: "Parlez lentement, s'il vous plaît.", reponses: ["ゆっくり はなして ください。 / ゆっくり話してください"] },
    { type: "ecoute", audio: "もう いちど いって ください。", traduction: "Répétez, s'il vous plaît.", options: ["もう いちど いって ください。", "ゆっくり はなして ください。", "すみません、 てつだって ください。"], reponse: "もう いちど いって ください。" },
    { type: "traduction", sens: "fr-en", question: "Attendez, s'il vous plaît.", reponses: ["まって ください。 / 待ってください"] },
    { type: "ordre", question: "Indiquez-moi le chemin, s'il vous plaît.", mots: ["みちを", "おしえて", "ください。"], reponses: ["みちを おしえて ください。"] },
    { type: "dictee", audio: "すみません、 てつだって ください。", traduction: "Excusez-moi, aidez-moi s'il vous plaît.", reponses: ["すみません、 てつだって ください。"] },
  ],
});
