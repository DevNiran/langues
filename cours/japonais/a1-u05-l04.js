Cours.lecon("japonais", {
  id: "a1-u05-l04",
  titre: "Les prix",
  objectifs: ["Demander un prix", "Lire les centaines et les milliers", "Compter en dizaines de milliers"],
  vocabulaire: [
    { id: "ja.ikura", en: "いくら", rom: "ikura", fr: "combien (prix)", exemple: { en: "この くつは いくらですか。", rom: "kono kutsu wa ikura desu ka.", fr: "Combien coûtent ces chaussures ?" } },
    { id: "ja.en", en: "えん", rom: "en", fr: "yen", exemple: { en: "これは ごひゃくえんです。", rom: "kore wa gohyakuen desu.", fr: "Ça coûte cinq cents yens." } },
    { id: "ja.sen", en: "せん", rom: "sen", fr: "mille", exemple: { en: "せんえんで たりますか。", rom: "sen'en de tarimasu ka.", fr: "Est-ce que mille yens suffisent ?" } },
    { id: "ja.man", en: "まん", rom: "man", fr: "dix mille", exemple: { en: "ホテルは いちまんえんです。", rom: "hoteru wa ichiman'en desu.", fr: "L'hôtel coûte dix mille yens." } },
    { id: "ja.okane", en: "おかね", rom: "okane", fr: "argent", exemple: { en: "おかねが たりません。", rom: "okane ga tarimasen.", fr: "Je n'ai pas assez d'argent." } },
    { id: "ja.otsuri", en: "おつり", rom: "otsuri", fr: "monnaie (rendue)", exemple: { en: "おつりは さんびゃくえんです。", rom: "otsuri wa sanbyakuen desu.", fr: "Voici trois cents yens de monnaie." } },
  ],
  grammaire: `## Les centaines, trois pièges
| | |
|---|---|
| 100 | *ひゃく* hyaku |
| 300 | *さん**び**ゃく* sanbyaku |
| 600 | *ろっ**ぴ**ゃく* roppyaku |
| 800 | *はっ**ぴ**ゃく* happyaku |

## Les milliers, deux pièges
1 000 *せん* (sen), 3 000 *さん**ぜ**ん* (sanzen), 8 000 *はっせん* (hassen)

## Le japonais compte par dix mille
| | |
|---|---|
| 10 000 | *いちまん* (ichiman) |
| 100 000 | *じゅうまん* (jūman) = 10 × 10 000 |
| 1 000 000 | *ひゃくまん* (hyakuman) |

## Un prix entier
2 480 yens : *にせん よんひゃく はちじゅうえん* (nisen yonhyaku hachijū en)

## Payer
*カードで いいですか。* (kādo de ii desu ka) — Je peux payer par carte ? *げんきんで。* (genkin de) — En espèces.`,
  romanisation: {"さんびゃく":"sanbyaku","さんひゃく":"sanhyaku","さんぴゃく":"sanpyaku","じゅうまん":"jūman","ひゃくせん":"hyakusen","いちまん":"ichiman","いくらですか。":"ikura desu ka.","これは いくらですか。":"kore wa ikura desu ka.","いちまんえん":"ichiman'en","おかね":"okane"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "300", options: ["さんびゃく", "さんひゃく", "さんぴゃく"], reponse: "さんびゃく" },
    { type: "paires", paires: [["いくら", "combien (prix)"], ["えん", "yen"], ["せん", "mille"], ["まん", "dix mille"], ["おかね", "argent"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "100 000", options: ["じゅうまん", "ひゃくせん", "いちまん"], reponse: "じゅうまん" },
    { type: "ordre", question: "Combien coûtent ces chaussures ?", mots: ["この", "くつは", "いくらですか。"], reponses: ["この くつは いくらですか。"] },
    { type: "traduction", sens: "fr-en", question: "Combien ça coûte ?", reponses: ["いくらですか。 / これは いくらですか。"] },
    { type: "dictee", audio: "これは ごひゃくえんです。", traduction: "Ça coûte cinq cents yens.", reponses: ["これは ごひゃくえんです。"] },
    { type: "traduction", sens: "fr-en", question: "dix mille yens", reponses: ["いちまんえん / 一万円 / 1万円"] },
    { type: "ecoute", audio: "せんえんで たりますか。", traduction: "Est-ce que mille yens suffisent ?", options: ["せんえんで たりますか。", "ホテルは いちまんえんです。", "おかねが たりません。"], reponse: "せんえんで たりますか。" },
    { type: "trous", question: "___が たりません。", indice: "argent", reponses: ["おかね / お金"] },
    { type: "ordre", question: "Je n'ai pas assez d'argent.", mots: ["おかねが", "たりません。"], reponses: ["おかねが たりません。"] },
    { type: "dictee", audio: "ホテルは いちまんえんです。", traduction: "L'hôtel coûte dix mille yens.", reponses: ["ホテルは いちまんえんです。"] },
  ],
});
