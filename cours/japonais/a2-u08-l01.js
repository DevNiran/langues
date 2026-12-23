Cours.lecon("japonais", {
  id: "a2-u08-l01",
  titre: "Les relatives",
  objectifs: ["Placer une relative", "Marquer son sujet", "Décrire une personne ou un objet"],
  vocabulaire: [
    { id: "ja.watashi-ga-katta-hon", en: "わたしが かった ほん", rom: "watashi ga katta hon", fr: "le livre que j'ai acheté", exemple: { en: "これは わたしが かった ほんです。", rom: "kore wa watashi ga katta hon desu.", fr: "C'est le livre que j'ai acheté." } },
    { id: "ja.megane-o-kakete-iru-hito", en: "めがねを かけている ひと", rom: "megane o kakete iru hito", fr: "la personne qui porte des lunettes", exemple: { en: "めがねを かけている ひとは だれ？", rom: "megane o kakete iru hito wa dare?", fr: "Qui est la personne à lunettes ?" } },
    { id: "ja.sunde-iru-tokoro", en: "すんでいる ところ", rom: "sunde iru tokoro", fr: "l'endroit où j'habite", exemple: { en: "すんでいる ところは しずかです。", rom: "sunde iru tokoro wa shizuka desu.", fr: "L'endroit où j'habite est calme." } },
    { id: "ja.tsukuru", en: "つくる", rom: "tsukuru", fr: "fabriquer / préparer", exemple: { en: "ははが つくった ケーキです。", rom: "haha ga tsukutta kēki desu.", fr: "C'est un gâteau que ma mère a fait." } },
    { id: "ja.shitte-iru-hito", en: "しっている ひと", rom: "shitte iru hito", fr: "quelqu'un que je connais", exemple: { en: "しっている ひとが いません。", rom: "shitte iru hito ga imasen.", fr: "Il n'y a personne que je connaisse." } },
    { id: "ja.utau", en: "うたう", rom: "utau", fr: "chanter", exemple: { en: "うたっている ひとは ゆうめいです。", rom: "utatte iru hito wa yūmei desu.", fr: "La personne qui chante est célèbre." } },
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

## Avec un adjectif
- en い : *えきから **ちかい** ホテル* (eki kara chikai hoteru) — un hôtel proche de la gare
- en な : *わたしが **すきな** うた* (watashi ga suki na uta) — la chanson que j'aime`,
  romanisation: {"が":"ga","の":"no","よんだ ほん":"yonda hon","ほんを よんだ":"hon o yonda","よみました ほん":"yomimashita hon","これは わたしが かった ほんです。":"kore wa watashi ga katta hon desu.","わたしが かった ほんです。":"watashi ga katta hon desu."},
  exercices: [
    { type: "trous", question: "はは___ つくった ケーキ", indice: "(sujet)", reponses: ["が / の"] },
    { type: "paires", paires: [["わたしが かった ほん", "le livre que j'ai acheté"], ["めがねを かけている ひと", "la personne qui porte des lunettes"], ["すんでいる ところ", "l'endroit où j'habite"], ["つくる", "fabriquer / préparer"], ["しっている ひと", "quelqu'un que je connais"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le livre que j'ai lu »", options: ["よんだ ほん", "ほんを よんだ", "よみました ほん"], reponse: "よんだ ほん" },
    { type: "ordre", question: "C'est le livre que j'ai acheté.", mots: ["これは", "わたしが", "かった", "ほんです。"], reponses: ["これは わたしが かった ほんです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« あそこに いる ひと »", options: ["la personne qui est là-bas", "il y a une personne là-bas", "je suis là-bas"], reponse: "la personne qui est là-bas" },
    { type: "dictee", audio: "めがねを かけている ひとは だれ？", traduction: "Qui est la personne à lunettes ?", reponses: ["めがねを かけている ひとは だれ？"] },
    { type: "traduction", sens: "fr-en", question: "C'est le livre que j'ai acheté.", reponses: ["これは わたしが かった ほんです。 / これは私が買った本です / わたしが かった ほんです。"] },
    { type: "ecoute", audio: "すんでいる ところは しずかです。", traduction: "L'endroit où j'habite est calme.", options: ["すんでいる ところは しずかです。", "ははが つくった ケーキです。", "しっている ひとが いません。"], reponse: "すんでいる ところは しずかです。" },
    { type: "ordre", question: "La personne qui chante est célèbre.", mots: ["うたっている", "ひとは", "ゆうめいです。"], reponses: ["うたっている ひとは ゆうめいです。"] },
    { type: "dictee", audio: "しっている ひとが いません。", traduction: "Il n'y a personne que je connaisse.", reponses: ["しっている ひとが いません。"] },
  ],
});
