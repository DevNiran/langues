Cours.lecon("coreen", {
  id: "b1-u05-l02",
  titre: "Le causatif : faire faire",
  objectifs: ["Faire faire quelque chose", "Employer 게 하다", "Employer 시키다"],
  vocabulaire: [
    { id: "ko.meogida", en: "먹이다", rom: "meogida", fr: "faire manger / nourrir", exemple: { en: "아기에게 밥을 먹여요.", rom: "agiege babeul meogyeoyo.", fr: "Je donne à manger au bébé." } },
    { id: "ko.ge-hada", en: "〜게 하다", rom: "ge hada", fr: "faire faire / laisser", exemple: { en: "엄마가 숙제를 하게 했어요.", rom: "eommaga sukjereul hage haesseoyo.", fr: "Maman m'a fait faire mes devoirs." } },
    { id: "ko.ipida", en: "입히다", rom: "ipida", fr: "habiller (quelqu'un)", exemple: { en: "아이에게 코트를 입혔어요.", rom: "aiege koteureul ipyeosseoyo.", fr: "J'ai mis son manteau à l'enfant." } },
    { id: "ko.utgida", en: "웃기다", rom: "utgida", fr: "faire rire", exemple: { en: "그 친구는 항상 저를 웃겨요.", rom: "geu chinguneun hangsang jeoreul utgyeoyo.", fr: "Cet ami me fait toujours rire." } },
    { id: "ko.kkaeuda", en: "깨우다", rom: "kkaeuda", fr: "réveiller", exemple: { en: "일곱 시에 깨워 주세요.", rom: "ilgop sie kkaewo juseyo.", fr: "Réveillez-moi à sept heures." } },
    { id: "ko.sikida", en: "시키다", rom: "sikida", fr: "faire faire / commander", exemple: { en: "부장님이 일을 시켰어요.", rom: "bujangnimi ireul sikyeosseoyo.", fr: "Le chef m'a donné du travail à faire." } },
  ],
  grammaire: `## Un suffixe : 이, 히, 리, 기, 우
| Verbe | Faire… |
|---|---|
| *먹다* manger | *먹**이**다* nourrir |
| *입다* s'habiller | *입**히**다* habiller |
| *울다* pleurer | *울**리**다* faire pleurer |
| *웃다* rire | *웃**기**다* faire rire |
| *자다* dormir | *재**우**다* endormir |
| *깨다* se réveiller | *깨**우**다* réveiller |

## L'outil régulier : -게 하다
Il marche avec **tous** les verbes : faire faire, ou laisser faire.
- *가**게 했어요**.* (gage haesseoyo) — Je l'ai fait partir / laissé partir.
- *못 가**게 했어요**.* — Je l'ai empêché de partir.

## Quelle différence ?
- *아이에게 옷을 입**혔어요**.* — Je l'ai habillé **moi-même**.
- *아이에게 옷을 입**게 했어요**.* — Je lui ai dit de s'habiller, **il** l'a fait.

## 하다 → 시키다
*공부하다 → 공부**시키다*** (gongbusikida) faire étudier. Seul, *시키다* veut aussi dire **commander** un plat : *짜장면 시켰어요.*`,
  romanisation: {"입혔어요":"ipyeosseoyo","입었어요":"ibeosseoyo","입게 했어요":"ipge haesseoyo","게":"ge","깨워":"kkaewo","그 친구는 항상 저를 웃겨요.":"geu chinguneun hangsang jeoreul utgyeoyo.","그 친구는 항상 나를 웃겨요.":"geu chinguneun hangsang nareul utgyeoyo."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 재우다 »", options: ["endormir", "dormir", "se réveiller"], reponse: "endormir" },
    { type: "paires", paires: [["먹이다", "faire manger / nourrir"], ["〜게 하다", "faire faire / laisser"], ["입히다", "habiller (quelqu'un)"], ["웃기다", "faire rire"], ["깨우다", "réveiller"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous l'habillez vous-même :", options: ["입혔어요", "입었어요", "입게 했어요"], reponse: "입혔어요" },
    { type: "ordre", question: "Je donne à manger au bébé.", mots: ["아기에게", "밥을", "먹여요."], reponses: ["아기에게 밥을 먹여요."] },
    { type: "trous", question: "엄마가 숙제를 하___ 했어요.", indice: "(fait faire)", reponses: ["게"] },
    { type: "dictee", audio: "엄마가 숙제를 하게 했어요.", traduction: "Maman m'a fait faire mes devoirs.", reponses: ["엄마가 숙제를 하게 했어요."] },
    { type: "trous", question: "일곱 시에 ___ 주세요.", indice: "réveiller", reponses: ["깨워"] },
    { type: "ecoute", audio: "아이에게 코트를 입혔어요.", traduction: "J'ai mis son manteau à l'enfant.", options: ["아이에게 코트를 입혔어요.", "그 친구는 항상 저를 웃겨요.", "일곱 시에 깨워 주세요."], reponse: "아이에게 코트를 입혔어요." },
    { type: "traduction", sens: "fr-en", question: "Cet ami me fait toujours rire.", reponses: ["그 친구는 항상 저를 웃겨요. / 그 친구는 항상 나를 웃겨요."] },
    { type: "ordre", question: "Le chef m'a donné du travail à faire.", mots: ["부장님이", "일을", "시켰어요."], reponses: ["부장님이 일을 시켰어요."] },
    { type: "dictee", audio: "일곱 시에 깨워 주세요.", traduction: "Réveillez-moi à sept heures.", reponses: ["일곱 시에 깨워 주세요."] },
  ],
});
