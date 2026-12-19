Cours.lecon("japonais", {
  id: "a1-u01-l04",
  titre: "Hiragana 3 : ma, ya, ra, wa, n",
  objectifs: ["Lire les séries ま, や, ら et わ", "Lire ん et を", "Connaître les 46 hiragana de base"],
  vocabulaire: [
    { id: "ja.yama", en: "やま", rom: "yama", fr: "montagne" },
    { id: "ja.mimi", en: "みみ", rom: "mimi", fr: "oreille" },
    { id: "ja.me", en: "め", rom: "me", fr: "œil" },
    { id: "ja.yuki", en: "ゆき", rom: "yuki", fr: "neige", note: "C'est aussi un prénom courant : Yuki." },
    { id: "ja.yoru", en: "よる", rom: "yoru", fr: "nuit / soir" },
    { id: "ja.haru", en: "はる", rom: "haru", fr: "printemps" },
    { id: "ja.watashi", en: "わたし", rom: "watashi", fr: "je / moi", note: "On l'omet souvent quand c'est évident.", exemple: { en: "わたしは アンナです。", rom: "watashi wa Anna desu.", fr: "Je suis Anna." } },
    { id: "ja.nihon", en: "にほん", rom: "nihon", fr: "Japon", exemple: { en: "ここは にほんです。", rom: "koko wa nihon desu.", fr: "Ici, c'est le Japon." } },
    { id: "ja.hon", en: "ほん", rom: "hon", fr: "livre", exemple: { en: "ほんを よみます。", rom: "hon o yomimasu.", fr: "Je lis un livre." } },
    { id: "ja.kuruma", en: "くるま", rom: "kuruma", fr: "voiture" },
    { id: "ja.mise", en: "みせ", rom: "mise", fr: "magasin" },
    { id: "ja.sakana", en: "さかな", rom: "sakana", fr: "poisson" },
  ],
  romanisation: {
    "ま": "ma", "み": "mi", "む": "mu", "め": "me", "も": "mo",
    "や": "ya", "ゆ": "yu", "よ": "yo",
    "ら": "ra", "り": "ri", "る": "ru", "れ": "re", "ろ": "ro",
    "わ": "wa", "を": "o", "ん": "n",
    "みせは ここです。": "mise wa koko desu.", "アンナです。": "Anna desu.", "わたしは アンナです。": "watashi wa Anna desu.",
  },
  grammaire: `## Les dernières séries

| | a | i | u | e | o |
|---|---|---|---|---|---|
| m | *ま* ma | *み* mi | *む* mu | *め* me | *も* mo |
| y | *や* ya | | *ゆ* yu | | *よ* yo |
| r | *ら* ra | *り* ri | *る* ru | *れ* re | *ろ* ro |
| w | *わ* wa | | | | *を* o |
| | *ん* n | | | | |

Avec ces signes, vous connaissez **les 46 hiragana de base**.

## Le r japonais
Ni r français, ni r anglais : la langue **touche une fois** le palais, juste derrière les dents, comme un « d » très léger. *くるま* sonne entre « kouruma » et « kouduma ».

## ん : le seul signe sans voyelle
**ん** se lit « n » et compte pour une syllabe entière : *ほん* = ho-n (2 temps), *にほん* = ni-ho-n (3 temps). Il n'y a **pas de nasale** : on dit bien le n.

## を : la particule de l'objet
**を** se lit « **o** » et ne sert qu'à marquer l'objet d'un verbe : *ほんを よみます* (je lis un livre).

## Signes qui se ressemblent
- **る** (ru) a une boucle en bas, **ろ** (ro) n'en a pas.
- **れ**, **わ**, **ね** : même début, mais une fin différente.
- **め** (me) : sans boucle ; **ぬ** (nu) : avec boucle.`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "る", options: ["ru", "ro", "re"], reponse: "ru", explication: "る a une petite boucle en bas ; ろ n'en a pas." },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "め", options: ["me", "nu", "mu"], reponse: "me" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce signe ?", question: "ん", options: ["n", "so", "nu"], reponse: "n" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit la particule を ?", question: "を", options: ["o", "wo-ra", "wa"], reponse: "o" },
    { type: "ecoute", sansRom: true, audio: "やま", traduction: "montagne", options: ["やま", "ゆき", "よる"], reponse: "やま" },
    { type: "paires", paires: [["ゆき", "neige"], ["はる", "printemps"], ["くるま", "voiture"], ["さかな", "poisson"]] },
    { type: "dictee", audio: "ほん", traduction: "livre", reponses: ["ほん"] },
    { type: "dictee", audio: "にほん", traduction: "Japon", reponses: ["にほん"] },
    { type: "traduction", sens: "fr-en", question: "je / moi", reponses: ["わたし"] },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "くるま", options: ["kuruma", "kuroma", "kurema"], reponse: "kuruma" },
    { type: "traduction", sens: "fr-en", question: "Je suis Anna.", reponses: ["わたしは アンナです。 / アンナです。"] },
    { type: "trous", question: "ここは ___です。 (le Japon)", indice: "Japon", reponses: ["にほん"] },
    { type: "ecoute", sansRom: true, audio: "みみ", traduction: "oreille", options: ["みみ", "みせ", "め"], reponse: "みみ" },
    { type: "dictee", audio: "みせは ここです。", traduction: "Le magasin est ici.", reponses: ["みせは ここです。"] },
    { type: "traduction", sens: "fr-en", question: "poisson", reponses: ["さかな"] },
    { type: "traduction", sens: "en-fr", question: "ほんを よみます。", reponses: ["Je lis un livre. / Je lis des livres."] },
  ],
});
