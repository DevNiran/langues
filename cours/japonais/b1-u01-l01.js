Cours.lecon("japonais", {
  id: "b1-u01-l01",
  titre: "Passif et causatif",
  objectifs: ["Former le passif", "Exprimer un désagrément", "Faire faire quelque chose"],
  vocabulaire: [
    { id: "ja.homerareru", en: "褒められる", rom: "homerareru", fr: "être félicité", exemple: { en: "先生に褒められた。", rom: "sensei ni homerareta.", fr: "J'ai été félicité par le professeur." } },
    { id: "ja.nusumareru", en: "盗まれる", rom: "nusumareru", fr: "se faire voler", exemple: { en: "財布を盗まれました。", rom: "saifu o nusumaremashita.", fr: "On m'a volé mon portefeuille." } },
    { id: "ja.ame-ni-furareru", en: "雨に降られる", rom: "ame ni furareru", fr: "se faire surprendre par la pluie", exemple: { en: "帰りに雨に降られた。", rom: "kaeri ni ame ni furareta.", fr: "La pluie m'a surpris au retour." } },
    { id: "ja.tabesaseru", en: "食べさせる", rom: "tabesaseru", fr: "faire manger", exemple: { en: "子供に野菜を食べさせる。", rom: "kodomo ni yasai o tabesaseru.", fr: "Je fais manger des légumes aux enfants." } },
    { id: "ja.mataseru", en: "待たせる", rom: "mataseru", fr: "faire attendre", exemple: { en: "お待たせしました。", rom: "omatase shimashita.", fr: "Désolé de vous avoir fait attendre." } },
    { id: "ja.sasete-kudasai", en: "させてください", rom: "sasete kudasai", fr: "laissez-moi faire", exemple: { en: "私に払わせてください。", rom: "watashi ni harawasete kudasai.", fr: "Laissez-moi payer." } },
  ],
  grammaire: `## Les deux formes
| Groupe | Passif | Causatif |
|---|---|---|
| 1 : u → a + | *飲**まれる*** nomareru | *飲**ませる*** nomaseru |
| 2 : る → | *食べ**られる*** taberareru | *食べ**させる*** tabesaseru |
| する | *される* sareru | *させる* saseru |
| くる | *来られる* korareru | *来させる* kosaseru |

L'auteur de l'action prend *に*.

## Le passif « de désagrément »
On subit quelque chose, même avec un verbe sans objet :
- *隣の人に**騒がれた**。* (tonari no hito ni sawagareta) — Mon voisin a fait du bruit (et ça m'a gêné).
- *電車で足を**踏まれた**。* (densha de ashi o fumareta) — On m'a marché sur le pied dans le train.

## Forcer ou laisser ?
*食べさせる* veut dire les **deux** ; le contexte tranche.

## Les deux ensemble : être forcé de
*飲ま**される*** (nomasareru), *食べ**させられる*** (tabesaserareru) — on me force à boire, à manger.`,
  romanisation: {"に":"ni","食べさせる":"tabesaseru","食べられる":"taberareru","食べている":"tabete iru","財布を盗まれました。":"saifu o nusumaremashita","財布を盗まれた。":"saifu o nusumareta"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 盗まれた »", options: ["on m'a volé", "j'ai volé", "j'ai fait voler"], reponse: "on m'a volé" },
    { type: "paires", paires: [["褒められる", "être félicité"], ["盗まれる", "se faire voler"], ["雨に降られる", "se faire surprendre par la pluie"], ["食べさせる", "faire manger"], ["待たせる", "faire attendre"]] },
    { type: "trous", question: "先生___褒められた。", indice: "par", reponses: ["に"] },
    { type: "ordre", question: "La pluie m'a surpris au retour.", mots: ["帰りに", "雨に", "降られた。"], reponses: ["帰りに 雨に 降られた。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« faire manger »", options: ["食べさせる", "食べられる", "食べている"], reponse: "食べさせる" },
    { type: "dictee", audio: "子供に野菜を食べさせる。", traduction: "Je fais manger des légumes aux enfants.", reponses: ["子供に野菜を食べさせる。"] },
    { type: "traduction", sens: "fr-en", question: "On m'a volé mon portefeuille.", reponses: ["財布を盗まれました。 / 財布を盗まれた。 / さいふを ぬすまれました"] },
    { type: "ecoute", audio: "私に払わせてください。", traduction: "Laissez-moi payer.", options: ["私に払わせてください。", "先生に褒められた。", "財布を盗まれました。"], reponse: "私に払わせてください。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 食べさせられた »", options: ["on m'a forcé à manger", "j'ai fait manger", "j'ai pu manger"], reponse: "on m'a forcé à manger" },
    { type: "ordre", question: "On m'a volé mon portefeuille.", mots: ["財布を", "盗まれました。"], reponses: ["財布を 盗まれました。"] },
    { type: "dictee", audio: "先生に褒められた。", traduction: "J'ai été félicité par le professeur.", reponses: ["先生に褒められた。"] },
  ],
});
