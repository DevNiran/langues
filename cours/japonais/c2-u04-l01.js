Cours.lecon("japonais", {
  id: "c2-u04-l01",
  titre: "Kanji rares et noms propres",
  objectifs: ["Lire des noms de famille", "Comprendre les lectures irrégulières", "Demander une lecture"],
  vocabulaire: [
    { id: "ja.furigana", en: "振り仮名", rom: "furigana", fr: "petits kana de lecture", exemple: { en: "名前に振り仮名をつけてください。", rom: "namae ni furigana o tsukete kudasai.", fr: "Ajoutez la lecture en kana à votre nom." } },
    { id: "ja.takanashi", en: "小鳥遊", rom: "Takanashi", fr: "Takanashi (nom de famille)", note: "« les petits oiseaux jouent » : donc pas de faucon (taka nashi).", exemple: { en: "小鳥遊さんは珍しい名字です。", rom: "Takanashi-san wa mezurashii myōji desu.", fr: "Takanashi est un nom rare." } },
    { id: "ja.ateji", en: "当て字", rom: "ateji", fr: "kanji choisis pour le son", exemple: { en: "「寿司」は当て字です。", rom: "\"sushi\" wa ateji desu.", fr: "« 寿司 » est un ateji." } },
    { id: "ja.nan-to-oyomi-shimasu-ka", en: "何とお読みしますか", rom: "nan to oyomi shimasu ka", fr: "comment cela se lit-il ?", exemple: { en: "お名前は何とお読みしますか。", rom: "onamae wa nan to oyomi shimasu ka.", fr: "Comment se lit votre nom ?" } },
    { id: "ja.kyo-c2-u04-l01", en: "今日", rom: "kyō", fr: "aujourd'hui (kanji)", note: "Deux kanji, une seule lecture.", exemple: { en: "今日はいい天気だ。", rom: "kyō wa ii tenki da.", fr: "Il fait beau aujourd'hui." } },
    { id: "ja.otona", en: "大人", rom: "otona", fr: "adulte", exemple: { en: "もう大人だから大丈夫。", rom: "mō otona da kara daijōbu.", fr: "Je suis adulte maintenant, ça va." } },
  ],
  grammaire: `## Quand le mot entier a sa lecture (jukujikun)
| Écrit | Lecture | Sens |
|---|---|---|
| *今日* | kyō | aujourd'hui |
| *明日* | ashita | demain |
| *大人* | otona | adulte |
| *土産* | miyage | souvenir |
| *紅葉* | momiji | érable, feuillage d'automne |
| *田舎* | inaka | campagne |

## Des noms de famille
| Fréquents | Pièges |
|---|---|
| *佐藤* Satō, *鈴木* Suzuki | *東* Higashi ou Azuma |
| *高橋* Takahashi, *田中* Tanaka | *服部* Hattori |
| *渡辺* Watanabe (plusieurs graphies) | *長谷川* Hasegawa |

## Les prénoms
*翔* peut se lire Shō, Kakeru, Tsubasa… **Même les Japonais demandent** : les formulaires ont une case *フリガナ*.

## Lieux
*大阪* Ōsaka, *札幌* Sapporo (d'origine aïnoue), *九十九里* Kujūkuri

## La phrase qui sauve
*お名前は何とお読みしますか。* — jamais impoli !`,
  romanisation: {"振り仮名":"furigana","お名前は何とお読みしますか。":"onamae wa nan to oyomi shimasu ka","お名前は何と読みますか。":"onamae wa nan to yomimasu ka"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 大人 » se lit", options: ["otona", "daijin", "ōhito"], reponse: "otona" },
    { type: "paires", paires: [["振り仮名", "petits kana de lecture"], ["小鳥遊", "Takanashi (nom de famille)"], ["当て字", "kanji choisis pour le son"], ["何とお読みしますか", "comment cela se lit-il ?"], ["今日", "aujourd'hui (kanji)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 紅葉 » (érable) se lit", options: ["momiji", "benihana", "aka-ha"], reponse: "momiji" },
    { type: "ordre", question: "Ajoutez la lecture en kana à votre nom.", mots: ["名前に", "振り仮名を", "つけて", "ください。"], reponses: ["名前に 振り仮名を つけて ください。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour savoir lire un nom, on demande", options: ["la furigana", "la clé", "l'âge"], reponse: "la furigana" },
    { type: "dictee", audio: "小鳥遊さんは珍しい名字です。", traduction: "Takanashi est un nom rare.", reponses: ["小鳥遊さんは珍しい名字です。"] },
    { type: "trous", question: "名前に___をつけてください。", indice: "lecture en kana", reponses: ["振り仮名 / ふりがな / フリガナ"] },
    { type: "ecoute", audio: "お名前は何とお読みしますか。", traduction: "Comment se lit votre nom ?", options: ["お名前は何とお読みしますか。", "今日はいい天気だ。", "もう大人だから大丈夫。"], reponse: "お名前は何とお読みしますか。" },
    { type: "traduction", sens: "fr-en", question: "Comment se lit votre nom ?", reponses: ["お名前は何とお読みしますか。 / お名前は何と読みますか。"] },
    { type: "ordre", question: "Je suis adulte maintenant, ça va.", mots: ["もう", "大人だから", "大丈夫。"], reponses: ["もう 大人だから 大丈夫。"] },
    { type: "dictee", audio: "今日はいい天気だ。", traduction: "Il fait beau aujourd'hui.", reponses: ["今日はいい天気だ。"] },
  ],
});
