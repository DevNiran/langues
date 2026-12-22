Cours.lecon("japonais", {
  id: "a1-u07-l01",
  titre: "Tabemasu : présent et négatif",
  objectifs: ["Conjuguer au présent poli", "Dire qu'on ne fait pas", "Placer le verbe à la fin"],
  vocabulaire: [
    { id: "ja.tabemasu", en: "たべます", rom: "tabemasu", fr: "manger", exemple: { en: "さかなを たべます。", rom: "sakana o tabemasu.", fr: "Je mange du poisson." } },
    { id: "ja.nomimasu", en: "のみます", rom: "nomimasu", fr: "boire", exemple: { en: "おちゃを のみます。", rom: "ocha o nomimasu.", fr: "Je bois du thé." } },
    { id: "ja.ikimasu", en: "いきます", rom: "ikimasu", fr: "aller", exemple: { en: "あした きょうとに いきます。", rom: "ashita Kyōto ni ikimasu.", fr: "Demain, je vais à Kyoto." } },
    { id: "ja.shimasu", en: "します", rom: "shimasu", fr: "faire", exemple: { en: "しゅくだいを します。", rom: "shukudai o shimasu.", fr: "Je fais mes devoirs." } },
    { id: "ja.mimasu", en: "みます", rom: "mimasu", fr: "regarder / voir", exemple: { en: "えいがを みます。", rom: "eiga o mimasu.", fr: "Je regarde un film." } },
    { id: "ja.mainichi", en: "まいにち", rom: "mainichi", fr: "tous les jours", exemple: { en: "まいにち にほんごを べんきょうします。", rom: "mainichi nihongo o benkyō shimasu.", fr: "J'étudie le japonais tous les jours." } },
  ],
  grammaire: `## Une seule forme pour toutes les personnes
*たべます* = je mange, tu manges, il mange, nous mangeons…

| | Affirmatif | Négatif |
|---|---|---|
| manger | *たべ**ます*** | *たべ**ません*** (tabemasen) |
| boire | *のみ**ます*** | *のみ**ません*** (nomimasen) |

## Présent = futur
*あした いき**ます**。* — J'**irai** demain.

## Le verbe toujours à la fin
| Qui | Quoi | Verbe |
|---|---|---|
| *わたしは* | *すしを* | *たべます。* |

## Fréquence
| Mot | Sens |
|---|---|
| *いつも* itsumo | toujours |
| *よく* yoku | souvent |
| *ときどき* tokidoki | parfois |
| *あまり* amari + **négatif** | pas beaucoup |
| *ぜんぜん* zenzen + **négatif** | pas du tout |`,
  romanisation: {"たべません":"tabemasen","のみます":"nomimasu","さかなを たべます。":"sakana o tabemasu","わたしは さかなを たべます。":"watashi wa sakana o tabemasu","コーヒーを のみません。":"kōhī o nomimasen","コーヒーは のみません。":"kōhī wa nomimasen"},
  exercices: [
    { type: "trous", question: "にくを ___。(manger, négatif)", indice: "ne mange pas", reponses: ["たべません / 食べません"] },
    { type: "paires", paires: [["たべます", "manger"], ["のみます", "boire"], ["いきます", "aller"], ["します", "faire"], ["みます", "regarder / voir"]] },
    { type: "trous", question: "おちゃを ___。", indice: "bois", reponses: ["のみます / 飲みます"] },
    { type: "ordre", question: "Demain, je vais à Kyoto.", mots: ["あした", "きょうとに", "いきます。"], reponses: ["あした きょうとに いきます。"] },
    { type: "traduction", sens: "fr-en", question: "Je mange du poisson.", reponses: ["さかなを たべます。 / 魚を食べます / わたしは さかなを たべます。"] },
    { type: "dictee", audio: "まいにち にほんごを べんきょうします。", traduction: "J'étudie le japonais tous les jours.", reponses: ["まいにち にほんごを べんきょうします。"] },
    { type: "traduction", sens: "fr-en", question: "Je ne bois pas de café.", reponses: ["コーヒーを のみません。 / コーヒーは のみません。 / コーヒーを飲みません / コーヒーは飲みません"] },
    { type: "ecoute", audio: "さかなを たべます。", traduction: "Je mange du poisson.", options: ["さかなを たべます。", "おちゃを のみます。", "しゅくだいを します。"], reponse: "さかなを たべます。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« あまり たべません »", options: ["Je ne mange pas beaucoup.", "Je mange trop.", "Je mange toujours."], reponse: "Je ne mange pas beaucoup." },
    { type: "ordre", question: "Je fais mes devoirs.", mots: ["しゅくだいを", "します。"], reponses: ["しゅくだいを します。"] },
    { type: "dictee", audio: "おちゃを のみます。", traduction: "Je bois du thé.", reponses: ["おちゃを のみます。"] },
  ],
});
