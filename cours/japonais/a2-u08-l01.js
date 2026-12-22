Cours.lecon("japonais", {
  id: "a2-u08-l01",
  titre: "Les relatives",
  objectifs: ["Placer une relative", "Marquer son sujet", "Décrire une personne ou un objet"],
  vocabulaire: [
    { id: "ja.watashi-ga-katta-hon", en: "わたしが かった ほん", rom: "watashi ga katta hon", fr: "le livre que j'ai acheté", exemple: { en: "これは わたしが かった ほんです。", rom: "kore wa watashi ga katta hon desu.", fr: "C'est le livre que j'ai acheté." } },
    { id: "ja.megane-o-kakete-iru-hito", en: "めがねを かけている ひと", rom: "megane o kakete iru hito", fr: "la personne qui porte des lunettes", exemple: { en: "めがねを かけている ひとは だれ？", rom: "megane o kakete iru hito wa dare?", fr: "Qui est la personne à lunettes ?" } },
    { id: "ja.sunde-iru-tokoro", en: "すんでいる ところ", rom: "sunde iru tokoro", fr: "l'endroit où j'habite", exemple: { en: "すんでいる ところは しずかです。", rom: "sunde iru tokoro wa shizuka desu.", fr: "L'endroit où j'habite est calme." } },
    { id: "ja.toki", en: "とき", rom: "toki", fr: "quand / le moment où", exemple: { en: "こどもの とき、 いなかに すんでいた。", rom: "kodomo no toki, inaka ni sunde ita.", fr: "Quand j'étais enfant, j'habitais à la campagne." } },
    { id: "ja.mae-ni", en: "まえに", rom: "mae ni", fr: "avant (de)", exemple: { en: "ねる まえに ほんを よむ。", rom: "neru mae ni hon o yomu.", fr: "Je lis avant de dormir." } },
    { id: "ja.ato-de", en: "あとで", rom: "ato de", fr: "après (avoir)", exemple: { en: "たべた あとで さんぽする。", rom: "tabeta ato de sanpo suru.", fr: "Je me promène après avoir mangé." } },
  ],
  grammaire: `## Tout passe devant le nom
| Japonais | Français |
|---|---|
| ***わたしが かった** ほん* | le livre **que j'ai acheté** |
| ***あそこに いる** ひと* | la personne **qui est là-bas** |
| ***きのう いった** みせ* | le magasin **où je suis allé hier** |

**Ni « qui », ni « que », ni « où »** : le verbe en forme **neutre**, collé au nom.

## Le sujet prend が (ou の)
*はは**が** つくった ケーキ* (haha ga tsukutta kēki) — jamais *は* dans une relative.

## Une astuce de lecture
Cherchez le **nom** juste après un verbe neutre : tout ce qui précède le décrit.

## Quand, avant, après
| | |
|---|---|
| *いく **とき*** | au moment d'y aller |
| *いっ**た とき*** | quand j'y suis allé |
| *ね**る まえに*** | toujours forme du dictionnaire |
| *たべ**た あとで*** | toujours passé |`,
  romanisation: {"が":"ga","の":"no","まえ":"mae","ははが つくった ケーキ":"haha ga tsukutta kēki","ケーキ つくった はは":"kēki tsukutta haha","ははは ケーキを つくった":"haha wa kēki o tsukutta","これは わたしが かった ほんです。":"kore wa watashi ga katta hon desu","わたしが かった ほんです。":"watashi ga katta hon desu"},
  exercices: [
    { type: "trous", question: "わたし___ かった ほん", indice: "(sujet)", reponses: ["が / の"] },
    { type: "paires", paires: [["わたしが かった ほん", "le livre que j'ai acheté"], ["めがねを かけている ひと", "la personne qui porte des lunettes"], ["すんでいる ところ", "l'endroit où j'habite"], ["とき", "quand / le moment où"], ["まえに", "avant (de)"]] },
    { type: "trous", question: "ねる ___に ほんを よむ。", indice: "avant", reponses: ["まえ / 前"] },
    { type: "ordre", question: "C'est le livre que j'ai acheté.", mots: ["これは", "わたしが", "かった", "ほんです。"], reponses: ["これは わたしが かった ほんです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le gâteau que ma mère a fait »", options: ["ははが つくった ケーキ", "ケーキ つくった はは", "ははは ケーキを つくった"], reponse: "ははが つくった ケーキ" },
    { type: "dictee", audio: "めがねを かけている ひとは だれ？", traduction: "Qui est la personne à lunettes ?", reponses: ["めがねを かけている ひとは だれ？"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« たべた あとで »", options: ["après avoir mangé", "avant de manger", "en mangeant"], reponse: "après avoir mangé" },
    { type: "ecoute", audio: "すんでいる ところは しずかです。", traduction: "L'endroit où j'habite est calme.", options: ["すんでいる ところは しずかです。", "こどもの とき、 いなかに すんでいた。", "ねる まえに ほんを よむ。"], reponse: "すんでいる ところは しずかです。" },
    { type: "traduction", sens: "fr-en", question: "C'est le livre que j'ai acheté.", reponses: ["これは わたしが かった ほんです。 / これは私が買った本です / わたしが かった ほんです。"] },
    { type: "ordre", question: "Je me promène après avoir mangé.", mots: ["たべた", "あとで", "さんぽする。"], reponses: ["たべた あとで さんぽする。"] },
    { type: "dictee", audio: "ねる まえに ほんを よむ。", traduction: "Je lis avant de dormir.", reponses: ["ねる まえに ほんを よむ。"] },
  ],
});
