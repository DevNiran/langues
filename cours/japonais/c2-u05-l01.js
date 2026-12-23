Cours.lecon("japonais", {
  id: "c2-u05-l01",
  titre: "草, ダジャレ, ツッコミ",
  objectifs: ["Lire les messages et commentaires", "Comprendre le duo comique", "Sentir l'ironie polie"],
  vocabulaire: [
    { id: "ja.kusa", en: "草", rom: "kusa", fr: "mdr (herbe)", note: "De w (warai, rire) : wwww ressemble à de l'herbe.", exemple: { en: "それは草。", rom: "sore wa kusa.", fr: "Mort de rire." } },
    { id: "ja.ryo", en: "りょ", rom: "ryo", fr: "OK (abrégé)", exemple: { en: "りょ！すぐ行く。", rom: "ryo! sugu iku.", fr: "OK ! J'arrive tout de suite." } },
    { id: "ja.dajare", en: "ダジャレ", rom: "dajare", fr: "jeu de mots, calembour", exemple: { en: "父はダジャレが大好きだ。", rom: "chichi wa dajare ga daisuki da.", fr: "Mon père adore les calembours." } },
    { id: "ja.nande-ya-nen-c2-u05-l01", en: "なんでやねん", rom: "nande ya nen", fr: "mais pourquoi donc !", note: "Réplique du tsukkomi, en dialecte d'Osaka.", exemple: { en: "なんでやねん！", rom: "nande ya nen!", fr: "Mais n'importe quoi !" } },
    { id: "ja.kuki-ga-yomenai", en: "空気が読めない", rom: "kūki ga yomenai", fr: "ne pas sentir l'ambiance", exemple: { en: "彼は空気が読めない。", rom: "kare wa kūki ga yomenai.", fr: "Il ne sent pas l'ambiance." } },
    { id: "ja.sasuga", en: "さすが", rom: "sasuga", fr: "bravo, je m'y attendais de ta part", exemple: { en: "さすが先生ですね。", rom: "sasuga sensei desu ne.", fr: "On reconnaît bien là un professeur." } },
    { id: "ja.kekko-desu", en: "結構です", rom: "kekkō desu", fr: "non merci, ou très bien", exemple: { en: "もう結構です。", rom: "mō kekkō desu.", fr: "Non merci, ça suffit." } },
  ],
  grammaire: `## Écrire vite
| Écrit | Vient de | Sens |
|---|---|---|
| *w, 草* | 笑い | rire |
| *りょ, り* | 了解 (ryōkai) | compris |
| *おつ* | お疲れさま | bon travail |
| *あけおめ* | あけましておめでとう | bonne année |
| *ワンチャン* | one chance | avec un peu de chance |
| *それな* | — | carrément |

## Le manzai : ボケ et ツッコミ
Le *ボケ* (boke) dit une absurdité ; le *ツッコミ* (tsukkomi) le reprend. Les amis jouent sans cesse à ce duo : reprendre quelqu'un avec *なんでやねん* est amical.

## Les calembours
- *布団が吹っ飛んだ。* (futon ga futtonda) — Le futon s'est envolé.
- *アルミ缶の上にあるミカン。* (arumi kan no ue ni aru mikan) — La mandarine posée sur la canette en aluminium.

## L'ironie polie
- *ずいぶんお元気なお子さんですね。* (zuibun ogenki na okosan desu ne) — Votre enfant est bien vif ! (= il fait du bruit)
- *考えておきます。* (kangaete okimasu) — J'y réfléchirai. (= non)
- *いいご趣味ですね。* (ii goshumi desu ne) — Vous avez de drôles de goûts. (selon le ton)

## Prudence
*了解* à un supérieur est jugé trop sec : dites *承知しました* (shōchi shimashita).`,
  romanisation: {"承知しました":"shōchi shimashita","りょ":"ryo","それな":"sore na","空気":"kūki","父はダジャレが大好きだ。":"chichi wa dajare ga daisuki da.","父はダジャレが大好きです。":"chichi wa dajare ga daisuki desu."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 草 » dans un commentaire :", options: ["ça fait rire", "c'est écologique", "c'est ennuyeux"], reponse: "ça fait rire" },
    { type: "paires", paires: [["草", "mdr (herbe)"], ["りょ", "OK (abrégé)"], ["ダジャレ", "jeu de mots, calembour"], ["なんでやねん", "mais pourquoi donc !"], ["空気が読めない", "ne pas sentir l'ambiance"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Un client dit « 考えておきます ». Il pense sans doute :", options: ["non", "oui", "demain"], reponse: "non" },
    { type: "ordre", question: "Mort de rire.", mots: ["それ", "は", "草。"], reponses: ["それ は 草。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À son supérieur, on répond", options: ["承知しました", "りょ", "それな"], reponse: "承知しました" },
    { type: "dictee", audio: "りょ！すぐ行く。", traduction: "OK ! J'arrive tout de suite.", reponses: ["りょ！すぐ行く。"] },
    { type: "trous", question: "彼は___が読めない。", indice: "l'air, l'ambiance", reponses: ["空気"] },
    { type: "ecoute", audio: "父はダジャレが大好きだ。", traduction: "Mon père adore les calembours.", options: ["父はダジャレが大好きだ。", "彼は空気が読めない。", "さすが先生ですね。"], reponse: "父はダジャレが大好きだ。" },
    { type: "traduction", sens: "fr-en", question: "Mon père adore les calembours.", reponses: ["父はダジャレが大好きだ。 / 父はダジャレが大好きです。"] },
    { type: "ordre", question: "Non merci, ça suffit.", mots: ["もう", "結構", "です。"], reponses: ["もう 結構 です。"] },
    { type: "dictee", audio: "さすが先生ですね。", traduction: "On reconnaît bien là un professeur.", reponses: ["さすが先生ですね。"] },
  ],
});
