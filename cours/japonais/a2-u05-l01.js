Cours.lecon("japonais", {
  id: "a2-u05-l01",
  titre: "Permissions et obligations",
  objectifs: ["Demander la permission", "Dire ce qui est interdit", "Dire ce qu'il faut faire"],
  vocabulaire: [
    { id: "ja.te-mo-ii", en: "〜てもいい", rom: "te mo ii", fr: "pouvoir / avoir le droit de", exemple: { en: "しゃしんを とっても いいですか。", rom: "shashin o totte mo ii desu ka.", fr: "Puis-je prendre une photo ?" } },
    { id: "ja.te-wa-ikenai", en: "〜てはいけない", rom: "te wa ikenai", fr: "ne pas avoir le droit de", exemple: { en: "ここで たばこを すっては いけません。", rom: "koko de tabako o sutte wa ikemasen.", fr: "Il est interdit de fumer ici." } },
    { id: "ja.nakereba-naranai", en: "〜なければならない", rom: "nakereba naranai", fr: "devoir", exemple: { en: "はやく おきなければ なりません。", rom: "hayaku okinakereba narimasen.", fr: "Je dois me lever tôt." } },
    { id: "ja.nakute-mo-ii", en: "〜なくてもいい", rom: "nakute mo ii", fr: "ne pas être obligé de", exemple: { en: "あしたは こなくても いいです。", rom: "ashita wa konakute mo ii desu.", fr: "Demain, vous n'êtes pas obligé de venir." } },
    { id: "ja.kutsu-o-nugu", en: "くつを ぬぐ", rom: "kutsu o nugu", fr: "enlever ses chaussures", exemple: { en: "ここで くつを ぬいで ください。", rom: "koko de kutsu o nuide kudasai.", fr: "Enlevez vos chaussures ici, s'il vous plaît." } },
    { id: "ja.dame", en: "だめ", rom: "dame", fr: "interdit / non", exemple: { en: "さわっちゃ だめ！", rom: "sawatcha dame!", fr: "Interdit de toucher !" } },
  ],
  grammaire: `## Quatre modèles
| Sens | Modèle | Exemple |
|---|---|---|
| permis | て + **も いい** | *たべて**も いい**です* |
| interdit | て + **は いけない** | *たべて**は いけません*** |
| obligé | ない → **なければ ならない** | *たべ**なければ なりません*** |
| pas obligé | ない → **なくても いい** | *たべ**なくても いい**です* |

L'obligation est une **double négation** : « si on ne mange pas, ça ne va pas ».

## À l'oral, on raccourcit
| Long | Court |
|---|---|
| *〜なければ* | *〜**なきゃ*** (nakya) : *いか**なきゃ**！* |
| *〜ては* | *〜**ちゃ*** (cha) : *たべ**ちゃ** だめ* |

## Au Japon
*どそくきんし* (dosoku kinshi) : interdit de marcher avec ses chaussures. *たちいりきんし* : entrée interdite.`,
  romanisation: {"も":"mo","いけません":"ikemasen","いけない":"ikenai","たべても いいですか。":"tabete mo ii desu ka"},
  exercices: [
    { type: "trous", question: "しゃしんを とって___ いいですか。", indice: "(permission)", reponses: ["も"] },
    { type: "paires", paires: [["〜てもいい", "pouvoir / avoir le droit de"], ["〜てはいけない", "ne pas avoir le droit de"], ["〜なければならない", "devoir"], ["〜なくてもいい", "ne pas être obligé de"], ["くつを ぬぐ", "enlever ses chaussures"]] },
    { type: "trous", question: "すっては ___。", indice: "interdit", reponses: ["いけません / いけない"] },
    { type: "ordre", question: "Puis-je prendre une photo ?", mots: ["しゃしんを", "とっても", "いいですか。"], reponses: ["しゃしんを とっても いいですか。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« いかなきゃ！ »", options: ["Il faut que j'y aille !", "Je n'y vais pas !", "J'y suis allé !"], reponse: "Il faut que j'y aille !" },
    { type: "dictee", audio: "ここで たばこを すっては いけません。", traduction: "Il est interdit de fumer ici.", reponses: ["ここで たばこを すっては いけません。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« こなくても いい »", options: ["pas obligé de venir", "interdit de venir", "obligé de venir"], reponse: "pas obligé de venir" },
    { type: "ecoute", audio: "はやく おきなければ なりません。", traduction: "Je dois me lever tôt.", options: ["はやく おきなければ なりません。", "あしたは こなくても いいです。", "ここで くつを ぬいで ください。"], reponse: "はやく おきなければ なりません。" },
    { type: "traduction", sens: "fr-en", question: "Puis-je manger ?", reponses: ["たべても いいですか。 / 食べてもいいですか"] },
    { type: "ordre", question: "Enlevez vos chaussures ici, s'il vous plaît.", mots: ["ここで", "くつを", "ぬいで", "ください。"], reponses: ["ここで くつを ぬいで ください。"] },
    { type: "dictee", audio: "あしたは こなくても いいです。", traduction: "Demain, vous n'êtes pas obligé de venir.", reponses: ["あしたは こなくても いいです。"] },
  ],
});
