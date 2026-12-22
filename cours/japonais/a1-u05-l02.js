Cours.lecon("japonais", {
  id: "a1-u05-l02",
  titre: "L'âge et les prix",
  objectifs: ["Demander et dire l'âge", "Demander un prix", "Compter jusqu'à 10 000"],
  vocabulaire: [
    { id: "ja.nansai", en: "なんさい", rom: "nansai", fr: "quel âge", exemple: { en: "おとうとさんは なんさいですか。", rom: "otōto-san wa nansai desu ka.", fr: "Quel âge a votre petit frère ?" } },
    { id: "ja.hatachi", en: "はたち", rom: "hatachi", fr: "vingt ans", note: "Lecture irrégulière !", exemple: { en: "わたしは はたちです。", rom: "watashi wa hatachi desu.", fr: "J'ai vingt ans." } },
    { id: "ja.ikura", en: "いくら", rom: "ikura", fr: "combien (prix)", exemple: { en: "この くつは いくらですか。", rom: "kono kutsu wa ikura desu ka.", fr: "Combien coûtent ces chaussures ?" } },
    { id: "ja.en", en: "えん", rom: "en", fr: "yen", exemple: { en: "これは ごひゃくえんです。", rom: "kore wa gohyakuen desu.", fr: "Ça coûte cinq cents yens." } },
    { id: "ja.sen", en: "せん", rom: "sen", fr: "mille", exemple: { en: "せんえんで たりますか。", rom: "sen'en de tarimasu ka.", fr: "Est-ce que mille yens suffisent ?" } },
    { id: "ja.man", en: "まん", rom: "man", fr: "dix mille", exemple: { en: "ホテルは いちまんえんです。", rom: "hoteru wa ichiman'en desu.", fr: "L'hôtel coûte dix mille yens." } },
  ],
  grammaire: `## L'âge : nombre + さい
| Âge | Lecture |
|---|---|
| 1 | *いっさい* issai |
| 8 | *はっさい* hassai |
| 10 | *じゅっさい* jussai |
| 20 | ***はたち*** hatachi |
| 25 | *にじゅうごさい* nijūgosai |

Plus poli : *おいくつですか。* (oikutsu desu ka)

## Les centaines, trois pièges
300 *さん**び**ゃく* (sanbyaku), 600 *ろっ**ぴ**ゃく* (roppyaku), 800 *はっ**ぴ**ゃく* (happyaku)

## Les milliers
3 000 *さん**ぜ**ん* (sanzen), 8 000 *はっせん* (hassen)

## Le japonais compte par dix mille
| | |
|---|---|
| 10 000 | *いちまん* (ichiman) |
| 100 000 | *じゅうまん* (jūman) = 10 × 10 000 |
| 1 000 000 | *ひゃくまん* (hyakuman) |`,
  romanisation: {"はたち":"hatachi","にじゅう":"nijū","にさい":"nisai","さんびゃく":"sanbyaku","さんひゃく":"sanhyaku","さんぴゃく":"sanpyaku","いくらですか。":"ikura desu ka","これは いくらですか。":"kore wa ikura desu ka","いちまんえん":"ichiman'en","なんさい":"nansai"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« vingt ans »", options: ["はたち", "にじゅう", "にさい"], reponse: "はたち" },
    { type: "paires", paires: [["なんさい", "quel âge"], ["はたち", "vingt ans"], ["いくら", "combien (prix)"], ["えん", "yen"], ["せん", "mille"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "300", options: ["さんびゃく", "さんひゃく", "さんぴゃく"], reponse: "さんびゃく" },
    { type: "ordre", question: "Combien coûtent ces chaussures ?", mots: ["この", "くつは", "いくらですか。"], reponses: ["この くつは いくらですか。"] },
    { type: "traduction", sens: "fr-en", question: "Combien ça coûte ?", reponses: ["いくらですか。 / これは いくらですか。"] },
    { type: "dictee", audio: "おとうとさんは なんさいですか。", traduction: "Quel âge a votre petit frère ?", reponses: ["おとうとさんは なんさいですか。"] },
    { type: "traduction", sens: "fr-en", question: "dix mille yens", reponses: ["いちまんえん / 一万円 / 1万円"] },
    { type: "ecoute", audio: "わたしは はたちです。", traduction: "J'ai vingt ans.", options: ["わたしは はたちです。", "これは ごひゃくえんです。", "せんえんで たりますか。"], reponse: "わたしは はたちです。" },
    { type: "trous", question: "おとうとさんは ___ですか。", indice: "quel âge", reponses: ["なんさい / 何歳"] },
    { type: "ordre", question: "Est-ce que mille yens suffisent ?", mots: ["せんえんで", "たりますか。"], reponses: ["せんえんで たりますか。"] },
    { type: "dictee", audio: "これは ごひゃくえんです。", traduction: "Ça coûte cinq cents yens.", reponses: ["これは ごひゃくえんです。"] },
  ],
});
