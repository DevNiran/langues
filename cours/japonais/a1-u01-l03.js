Cours.lecon("japonais", {
  id: "a1-u01-l03",
  titre: "Hiragana 2 : ta, na, ha",
  objectifs: ["Lire les séries た, な et は", "Retenir les lectures chi, tsu et fu", "Lire une quinzaine de nouveaux mots"],
  vocabulaire: [
    { id: "ja.natsu", en: "なつ", rom: "natsu", fr: "été" },
    { id: "ja.hito", en: "ひと", rom: "hito", fr: "personne / quelqu'un" },
    { id: "ja.hana", en: "はな", rom: "hana", fr: "fleur", note: "Ici, は se lit « ha » : c'est un mot, pas la particule « wa »." },
    { id: "ja.neko", en: "ねこ", rom: "neko", fr: "chat", exemple: { en: "ねこと いぬ", rom: "neko to inu", fr: "le chat et le chien" } },
    { id: "ja.inu", en: "いぬ", rom: "inu", fr: "chien" },
    { id: "ja.te", en: "て", rom: "te", fr: "main" },
    { id: "ja.kuchi", en: "くち", rom: "kuchi", fr: "bouche" },
    { id: "ja.hoshi", en: "ほし", rom: "hoshi", fr: "étoile" },
    { id: "ja.fune", en: "ふね", rom: "fune", fr: "bateau" },
    { id: "ja.shita", en: "した", rom: "shita", fr: "dessous / en bas", note: "Le contraire de « うえ » (dessus)." },
    { id: "ja.nani", en: "なに", rom: "nani", fr: "quoi ?", exemple: { en: "これは なに？", rom: "kore wa nani?", fr: "C'est quoi, ça ?" } },
    { id: "ja.chikatetsu", en: "ちかてつ", rom: "chikatetsu", fr: "métro", note: "Mot à mot : « fer sous la terre ».", exemple: { en: "ちかてつは ここです。", rom: "chikatetsu wa koko desu.", fr: "Le métro est ici." } },
  ],
  romanisation: {
    "た": "ta", "ち": "chi", "つ": "tsu", "て": "te", "と": "to",
    "な": "na", "に": "ni", "ぬ": "nu", "ね": "ne", "の": "no",
    "ひ": "hi", "ふ": "fu", "へ": "he", "ほ": "ho",
    "これ": "kore",
  },
  grammaire: `## Trois nouvelles séries

| | a | i | u | e | o |
|---|---|---|---|---|---|
| t | *た* ta | *ち* **chi** | *つ* **tsu** | *て* te | *と* to |
| n | *な* na | *に* ni | *ぬ* nu | *ね* ne | *の* no |
| h | *は* ha | *ひ* hi | *ふ* **fu** | *へ* he | *ほ* ho |

## Les lectures irrégulières
- **ち** = « **tchi** » (romaji : chi).
- **つ** = « **tsu** », un t et un s collés : *なつ* (été).
- **ふ** = un **f** soufflé, lèvres presque fermées, sans toucher les dents : *ふね* (bateau).
- Le **h** est soufflé, comme en anglais : *ひと*, *ほし*.

## は et へ : deux lectures
- Dans un mot : **は** = « ha » (*はな*, fleur), **へ** = « he ».
- Comme particule : **は** = « **wa** », **へ** = « **e** ». Vous les reconnaîtrez à leur place dans la phrase.

## Signes qui se ressemblent
- **ぬ** (nu) et **め** (me, leçon suivante) : ぬ a une petite boucle en bas.
- **は**, **ほ** : ほ a un trait horizontal de plus en haut.
- **ね** (ne) : un chat (*ねこ*) qui enroule sa queue.

## Le petit mot と
**と** veut dire « et » entre deux noms : *ねこと いぬ* (le chat et le chien).`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "つ", options: ["tsu", "tu", "su"], reponse: "tsu" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "ち", options: ["chi", "ti", "shi"], reponse: "chi" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "ふ", options: ["fu", "hu", "pu"], reponse: "fu" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "ね", options: ["ne", "nu", "no"], reponse: "ne" },
    { type: "ecoute", sansRom: true, audio: "ねこ", traduction: "chat", options: ["ねこ", "いぬ", "はな"], reponse: "ねこ" },
    { type: "paires", paires: [["いぬ", "chien"], ["ほし", "étoile"], ["ふね", "bateau"], ["くち", "bouche"]] },
    { type: "dictee", audio: "なつ", traduction: "été", reponses: ["なつ"] },
    { type: "dictee", audio: "ひと", traduction: "personne", reponses: ["ひと"] },
    { type: "traduction", sens: "fr-en", question: "chat", reponses: ["ねこ"] },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "ちかてつ", options: ["chikatetsu", "tikatesu", "chikatesu"], reponse: "chikatetsu" },
    { type: "traduction", sens: "fr-en", question: "le chat et le chien", reponses: ["ねこと いぬ"] },
    { type: "trous", question: "うえ と ___ (dessus et dessous)", indice: "dessous", reponses: ["した"] },
    { type: "ecoute", sansRom: true, audio: "はな", traduction: "fleur", options: ["はな", "なつ", "ほし"], reponse: "はな" },
    { type: "dictee", audio: "ちかてつは ここです。", traduction: "Le métro est ici.", reponses: ["ちかてつは ここです。"] },
    { type: "traduction", sens: "fr-en", question: "main", reponses: ["て"] },
    { type: "traduction", sens: "en-fr", question: "これは なに？", reponses: ["C'est quoi, ça ? / Qu'est-ce que c'est ?"] },
  ],
});
