Cours.lecon("japonais", {
  id: "a1-u10-l01",
  titre: "Adjectifs en い",
  objectifs: ["Décrire avec un adjectif en い", "Le mettre au négatif et au passé", "Donner son impression"],
  vocabulaire: [
    { id: "ja.oishii", en: "おいしい", rom: "oishii", fr: "bon / délicieux", exemple: { en: "この ラーメンは おいしいです。", rom: "kono rāmen wa oishii desu.", fr: "Ces rāmen sont délicieux." } },
    { id: "ja.takai", en: "たかい", rom: "takai", fr: "cher / haut", exemple: { en: "その とけいは たかいですね。", rom: "sono tokei wa takai desu ne.", fr: "Cette montre est chère, dites donc." } },
    { id: "ja.yasui", en: "やすい", rom: "yasui", fr: "bon marché", exemple: { en: "ここの やさいは やすいです。", rom: "koko no yasai wa yasui desu.", fr: "Les légumes d'ici sont bon marché." } },
    { id: "ja.okii", en: "おおきい", rom: "ōkii", fr: "grand / gros", exemple: { en: "おおきい いぬが すきです。", rom: "ōkii inu ga suki desu.", fr: "J'aime les gros chiens." } },
    { id: "ja.atsui", en: "あつい", rom: "atsui", fr: "chaud", exemple: { en: "きのうは あつかったです。", rom: "kinō wa atsukatta desu.", fr: "Hier, il faisait chaud." } },
    { id: "ja.ii", en: "いい", rom: "ii", fr: "bien / bon", exemple: { en: "きょうは てんきが いいです。", rom: "kyō wa tenki ga ii desu.", fr: "Il fait beau aujourd'hui." } },
  ],
  grammaire: `## L'adjectif se conjugue !
On touche au **い** final, jamais à *です* :
| | Forme | Exemple |
|---|---|---|
| présent | **-い**です | *たか**い**です* |
| négatif | **-くない**です | *たか**くない**です* (takakunai) |
| passé | **-かった**です | *たか**かった**です* (takakatta) |
| passé négatif | **-くなかった**です | *たか**くなかった**です* |

**Faux** : *たかいでした*.

## Devant un nom : tel quel
*たかい ほん* (takai hon) — un livre cher

## Le seul irrégulier : いい
*いい → **よくない** → **よかった*** (yokatta)

## Des paires
| | |
|---|---|
| *おおきい* ōkii grand | *ちいさい* chiisai petit |
| *あたらしい* atarashii neuf | *ふるい* furui vieux |
| *むずかしい* muzukashii difficile | *やさしい* yasashii facile, gentil |
| *あつい* atsui chaud | *さむい* samui froid |`,
  romanisation: {"くない":"kunai","かった":"katta","よかった":"yokatta","いかった":"ikatta","いいでした":"ii deshita","おいしいです。":"oishii desu","たかくないです。":"takakunai desu","たかく ありません。":"takaku arimasen"},
  exercices: [
    { type: "trous", question: "この ほんは たか___です。(négatif)", indice: "n'est pas cher", reponses: ["くない"] },
    { type: "paires", paires: [["おいしい", "bon / délicieux"], ["たかい", "cher / haut"], ["やすい", "bon marché"], ["おおきい", "grand / gros"], ["あつい", "chaud"]] },
    { type: "trous", question: "きのうは あつ___です。(passé)", indice: "faisait chaud", reponses: ["かった"] },
    { type: "ordre", question: "Ces rāmen sont délicieux.", mots: ["この", "ラーメンは", "おいしいです。"], reponses: ["この ラーメンは おいしいです。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "passé de « いい »", options: ["よかった", "いかった", "いいでした"], reponse: "よかった" },
    { type: "dictee", audio: "その とけいは たかいですね。", traduction: "Cette montre est chère, dites donc.", reponses: ["その とけいは たかいですね。"] },
    { type: "traduction", sens: "fr-en", question: "C'est délicieux.", reponses: ["おいしいです。 / 美味しいです"] },
    { type: "ecoute", audio: "ここの やさいは やすいです。", traduction: "Les légumes d'ici sont bon marché.", options: ["ここの やさいは やすいです。", "おおきい いぬが すきです。", "きょうは てんきが いいです。"], reponse: "ここの やさいは やすいです。" },
    { type: "traduction", sens: "fr-en", question: "Ce n'est pas cher.", reponses: ["たかくないです。 / 高くないです / たかく ありません。 / 高くありません"] },
    { type: "ordre", question: "Il fait beau aujourd'hui.", mots: ["きょうは", "てんきが", "いいです。"], reponses: ["きょうは てんきが いいです。"] },
    { type: "dictee", audio: "おおきい いぬが すきです。", traduction: "J'aime les gros chiens.", reponses: ["おおきい いぬが すきです。"] },
  ],
});
