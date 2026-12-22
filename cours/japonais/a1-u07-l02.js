Cours.lecon("japonais", {
  id: "a1-u07-l02",
  titre: "Tabemashita : le passé",
  objectifs: ["Raconter au passé", "Nier au passé", "Situer dans le temps"],
  vocabulaire: [
    { id: "ja.tabemashita", en: "たべました", rom: "tabemashita", fr: "ai mangé", exemple: { en: "もう ひるごはんを たべました。", rom: "mō hirugohan o tabemashita.", fr: "J'ai déjà déjeuné." } },
    { id: "ja.kino", en: "きのう", rom: "kinō", fr: "hier", exemple: { en: "きのう えいがを みました。", rom: "kinō eiga o mimashita.", fr: "Hier, j'ai vu un film." } },
    { id: "ja.deshita", en: "でした", rom: "deshita", fr: "était", exemple: { en: "きのうは やすみでした。", rom: "kinō wa yasumi deshita.", fr: "Hier, c'était jour de repos." } },
    { id: "ja.kaimasu", en: "かいます", rom: "kaimasu", fr: "acheter", exemple: { en: "あたらしい くつを かいました。", rom: "atarashii kutsu o kaimashita.", fr: "J'ai acheté de nouvelles chaussures." } },
    { id: "ja.senshu", en: "せんしゅう", rom: "senshū", fr: "la semaine dernière", exemple: { en: "せんしゅう おおさかに いきました。", rom: "senshū Ōsaka ni ikimashita.", fr: "Je suis allé à Osaka la semaine dernière." } },
    { id: "ja.mada", en: "まだ", rom: "mada", fr: "pas encore / encore", exemple: { en: "まだ たべていません。", rom: "mada tabete imasen.", fr: "Je n'ai pas encore mangé." } },
  ],
  grammaire: `## Quatre terminaisons, et c'est tout
| | Présent, futur | Passé |
|---|---|---|
| **+** | *たべ**ます*** | *たべ**ました*** (tabemashita) |
| **−** | *たべ**ません*** | *たべ**ませんでした*** (tabemasen deshita) |

## です au passé
| | Présent | Passé |
|---|---|---|
| **+** | *です* | ***でした*** (deshita) |
| **−** | *じゃないです* | ***じゃなかったです*** (ja nakatta desu) |

## Quand ?
*きのう* hier, *おととい* (ototoi) avant-hier, *せんげつ* (sengetsu) le mois dernier, *きょねん* (kyonen) l'an dernier

## Déjà, pas encore
- *もう たべました。* — J'ai **déjà** mangé.
- *まだです。* (mada desu) — **Pas encore.**`,
  romanisation: {"みました":"mimashita","でした":"deshita","パンを たべました。":"pan o tabemashita","わたしは パンを たべました。":"watashi wa pan o tabemashita","おおさかに いきませんでした。":"Ōsaka ni ikimasen deshita","おおさかへ いきませんでした。":"Ōsaka e ikimasen deshita"},
  exercices: [
    { type: "trous", question: "きのう えいがを ___。(みます)", indice: "ai vu", reponses: ["みました / 見ました"] },
    { type: "paires", paires: [["たべました", "ai mangé"], ["きのう", "hier"], ["でした", "était"], ["かいます", "acheter"], ["せんしゅう", "la semaine dernière"]] },
    { type: "trous", question: "きのうは やすみ___。", indice: "était", reponses: ["でした"] },
    { type: "ordre", question: "J'ai déjà déjeuné.", mots: ["もう", "ひるごはんを", "たべました。"], reponses: ["もう ひるごはんを たべました。"] },
    { type: "traduction", sens: "fr-en", question: "J'ai mangé du pain.", reponses: ["パンを たべました。 / パンを食べました / わたしは パンを たべました。"] },
    { type: "dictee", audio: "きのう えいがを みました。", traduction: "Hier, j'ai vu un film.", reponses: ["きのう えいがを みました。"] },
    { type: "traduction", sens: "fr-en", question: "Je ne suis pas allé à Osaka.", reponses: ["おおさかに いきませんでした。 / 大阪に行きませんでした / おおさかへ いきませんでした。"] },
    { type: "ecoute", audio: "あたらしい くつを かいました。", traduction: "J'ai acheté de nouvelles chaussures.", options: ["あたらしい くつを かいました。", "せんしゅう おおさかに いきました。", "きのうは やすみでした。"], reponse: "あたらしい くつを かいました。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« まだです »", options: ["Pas encore.", "Déjà.", "Jamais."], reponse: "Pas encore." },
    { type: "ordre", question: "Hier, c'était jour de repos.", mots: ["きのうは", "やすみでした。"], reponses: ["きのうは やすみでした。"] },
    { type: "dictee", audio: "せんしゅう おおさかに いきました。", traduction: "Je suis allé à Osaka la semaine dernière.", reponses: ["せんしゅう おおさかに いきました。"] },
  ],
});
