Cours.lecon("japonais", {
  id: "a2-u08-l02",
  titre: "とき, まえに, あとで : quand, avant, après",
  objectifs: ["Dire « quand » avec とき", "Dire « avant de »", "Dire « après avoir »"],
  vocabulaire: [
    { id: "ja.toki", en: "とき", rom: "toki", fr: "quand / le moment où", exemple: { en: "こどもの とき、 いなかに すんでいた。", rom: "kodomo no toki, inaka ni sunde ita.", fr: "Quand j'étais enfant, j'habitais à la campagne." } },
    { id: "ja.mae-ni", en: "まえに", rom: "mae ni", fr: "avant (de)", exemple: { en: "ねる まえに ほんを よむ。", rom: "neru mae ni hon o yomu.", fr: "Je lis avant de dormir." } },
    { id: "ja.ato-de", en: "あとで", rom: "ato de", fr: "après (avoir)", exemple: { en: "たべた あとで さんぽする。", rom: "tabeta ato de sanpo suru.", fr: "Je me promène après avoir mangé." } },
    { id: "ja.aida", en: "あいだ", rom: "aida", fr: "pendant (que)", exemple: { en: "なつやすみの あいだ、 はたらいた。", rom: "natsuyasumi no aida, hataraita.", fr: "J'ai travaillé pendant les vacances d'été." } },
    { id: "ja.nagara", en: "〜ながら", rom: "nagara", fr: "tout en", exemple: { en: "おんがくを ききながら はしる。", rom: "ongaku o kikinagara hashiru.", fr: "Je cours en écoutant de la musique." } },
    { id: "ja.te-kara", en: "〜てから", rom: "te kara", fr: "après avoir, puis", exemple: { en: "てを あらってから たべて。", rom: "te o aratte kara tabete.", fr: "Mange après t'être lavé les mains." } },
  ],
  grammaire: `## Quand, avant, après
| Sens | Modèle | Exemple |
|---|---|---|
| quand | verbe neutre + **とき** | *ひまな **とき*** quand j'ai le temps |
| avant de | **dictionnaire** + **まえに** | *ね**る** まえに* |
| après avoir | **passé** + **あとで** | *たべ**た** あとで* |
| après quoi | て + **から** | *たべ**てから*** |

Avec un nom, on ajoute **の** : *しごと**の** まえに* (shigoto no mae ni), *しごと**の** あとで*.

## Toujours le dictionnaire avant まえに
Même au passé : *きのう、 ね**る** まえに でんわした。* — Hier, j'ai téléphoné avant de dormir.

## とき : présent ou passé ?
- *にほんに **いく** とき、 かばんを かった。* — acheté **avant** de partir
- *にほんに **いった** とき、 かばんを かった。* — acheté **là-bas**

## En même temps : ながら
radical en ます + **ながら** : *のみ**ながら** はなす* (nominagara hanasu) — parler en buvant. Une seule personne fait les deux actions.`,
  romanisation: {"まえに":"mae ni","たべた あとで":"tabeta ato de","たべる あとで":"taberu ato de","たべて あとで":"tabete ato de","の":"no","おんがくを ききながら はしる。":"ongaku o kikinagara hashiru.","おんがくを ききながら はしります。":"ongaku o kikinagara hashirimasu."},
  exercices: [
    { type: "trous", question: "ねる ___ ほんを よむ。", indice: "avant de", reponses: ["まえに / 前に"] },
    { type: "paires", paires: [["とき", "quand / le moment où"], ["まえに", "avant (de)"], ["あとで", "après (avoir)"], ["あいだ", "pendant (que)"], ["〜ながら", "tout en"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« après avoir mangé »", options: ["たべた あとで", "たべる あとで", "たべて あとで"], reponse: "たべた あとで" },
    { type: "ordre", question: "Quand j'étais enfant, j'habitais à la campagne.", mots: ["こどもの", "とき、", "いなかに", "すんでいた。"], reponses: ["こどもの とき、 いなかに すんでいた。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« にほんに いった とき、 かばんを かった。 » Le sac a été acheté", options: ["au Japon", "avant le départ", "en rentrant"], reponse: "au Japon" },
    { type: "dictee", audio: "ねる まえに ほんを よむ。", traduction: "Je lis avant de dormir.", reponses: ["ねる まえに ほんを よむ。"] },
    { type: "trous", question: "こども___ とき、 いなかに すんでいた。", indice: "(après un nom)", reponses: ["の"] },
    { type: "ecoute", audio: "たべた あとで さんぽする。", traduction: "Je me promène après avoir mangé.", options: ["たべた あとで さんぽする。", "なつやすみの あいだ、 はたらいた。", "おんがくを ききながら はしる。"], reponse: "たべた あとで さんぽする。" },
    { type: "traduction", sens: "fr-en", question: "Je cours en écoutant de la musique.", reponses: ["おんがくを ききながら はしる。 / おんがくを ききながら はしります。 / 音楽を聞きながら走る / 音楽を聞きながら走ります"] },
    { type: "ordre", question: "Mange après t'être lavé les mains.", mots: ["てを", "あらってから", "たべて。"], reponses: ["てを あらってから たべて。"] },
    { type: "dictee", audio: "おんがくを ききながら はしる。", traduction: "Je cours en écoutant de la musique.", reponses: ["おんがくを ききながら はしる。"] },
  ],
});
