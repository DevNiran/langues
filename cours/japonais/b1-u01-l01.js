Cours.lecon("japonais", {
  id: "b1-u01-l01",
  titre: "Le passif : 〜られる",
  objectifs: ["Former le passif", "Dire par qui", "Exprimer un désagrément"],
  vocabulaire: [
    { id: "ja.homerareru", en: "褒められる", rom: "homerareru", fr: "être félicité", exemple: { en: "先生に褒められた。", rom: "sensei ni homerareta.", fr: "J'ai été félicité par le professeur." } },
    { id: "ja.nusumareru", en: "盗まれる", rom: "nusumareru", fr: "se faire voler", exemple: { en: "財布を盗まれました。", rom: "saifu o nusumaremashita.", fr: "On m'a volé mon portefeuille." } },
    { id: "ja.ame-ni-furareru", en: "雨に降られる", rom: "ame ni furareru", fr: "se faire surprendre par la pluie", exemple: { en: "帰りに雨に降られた。", rom: "kaeri ni ame ni furareta.", fr: "La pluie m'a surpris au retour." } },
    { id: "ja.iwareru", en: "言われる", rom: "iwareru", fr: "s'entendre dire", exemple: { en: "母に早く寝ろと言われた。", rom: "haha ni hayaku nero to iwareta.", fr: "Ma mère m'a dit d'aller vite me coucher." } },
    { id: "ja.taterareru", en: "建てられる", rom: "taterareru", fr: "être construit", exemple: { en: "この寺は八世紀に建てられた。", rom: "kono tera wa hasseiki ni taterareta.", fr: "Ce temple a été construit au VIIIᵉ siècle." } },
    { id: "ja.shirarete-iru", en: "知られている", rom: "shirarete iru", fr: "être connu", exemple: { en: "この歌は世界中で知られている。", rom: "kono uta wa sekaijū de shirarete iru.", fr: "Cette chanson est connue dans le monde entier." } },
  ],
  grammaire: `## Former le passif
| Groupe | Règle | Exemple |
|---|---|---|
| 1 | u → **a + れる** | *飲む → 飲**まれる*** nomareru |
| 2 | る → **られる** | *食べ**られる*** taberareru |
| する | | *される* sareru |
| くる | | *来られる* korareru |

L'auteur de l'action prend *に* : *先生**に** 褒められた。* Pour une œuvre ou une invention, *によって* : *漱石**によって**書かれた小説* (Sōseki ni yotte kakareta shōsetsu).

## Le passif « de désagrément »
On subit quelque chose, même avec un verbe sans objet :
- *隣の人に**騒がれた**。* (tonari no hito ni sawagareta) — Mon voisin a fait du bruit (et ça m'a gêné).
- *電車で足を**踏まれた**。* (densha de ashi o fumareta) — On m'a marché sur le pied dans le train.

La chose touchée **garde を** : c'est **moi** la victime, pas mon pied.

## Le passif neutre
Pour les faits et l'histoire : *建てられた* construit, *使われている* (tsukawarete iru) utilisé, *知られている* connu.`,
  romanisation: {"飲まれる":"nomareru","飲める":"nomeru","飲ませる":"nomaseru","に":"ni","財布を盗まれました。":"saifu o nusumaremashita.","財布を盗まれた。":"saifu o nusumareta."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 盗まれた »", options: ["on m'a volé", "j'ai volé", "j'ai fait voler"], reponse: "on m'a volé" },
    { type: "paires", paires: [["褒められる", "être félicité"], ["盗まれる", "se faire voler"], ["雨に降られる", "se faire surprendre par la pluie"], ["言われる", "s'entendre dire"], ["建てられる", "être construit"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "passif de « 飲む »", options: ["飲まれる", "飲める", "飲ませる"], reponse: "飲まれる" },
    { type: "ordre", question: "J'ai été félicité par le professeur.", mots: ["先生", "に", "褒められた。"], reponses: ["先生 に 褒められた。"] },
    { type: "trous", question: "先生___褒められた。", indice: "par", reponses: ["に"] },
    { type: "dictee", audio: "財布を盗まれました。", traduction: "On m'a volé mon portefeuille.", reponses: ["財布を盗まれました。"] },
    { type: "traduction", sens: "fr-en", question: "On m'a volé mon portefeuille.", reponses: ["財布を盗まれました。 / 財布を盗まれた。 / さいふを ぬすまれました"] },
    { type: "ecoute", audio: "帰りに雨に降られた。", traduction: "La pluie m'a surpris au retour.", options: ["帰りに雨に降られた。", "母に早く寝ろと言われた。", "この寺は八世紀に建てられた。"], reponse: "帰りに雨に降られた。" },
    { type: "ordre", question: "Cette chanson est connue dans le monde entier.", mots: ["この", "歌", "は", "世界中", "で", "知られている。"], reponses: ["この 歌 は 世界中 で 知られている。"] },
    { type: "dictee", audio: "この寺は八世紀に建てられた。", traduction: "Ce temple a été construit au VIIIᵉ siècle.", reponses: ["この寺は八世紀に建てられた。"] },
  ],
});
