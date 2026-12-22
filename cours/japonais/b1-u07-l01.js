Cours.lecon("japonais", {
  id: "b1-u07-l01",
  titre: "Les onomatopées",
  objectifs: ["Comprendre les onomatopées courantes", "Les employer avec する", "Décrire une sensation"],
  vocabulaire: [
    { id: "ja.dokidoki", en: "ドキドキ", rom: "dokidoki", fr: "cœur qui bat", exemple: { en: "試験の前はドキドキする。", rom: "shiken no mae wa dokidoki suru.", fr: "Avant un examen, j'ai le cœur qui bat." } },
    { id: "ja.pekopeko", en: "ぺこぺこ", rom: "pekopeko", fr: "mort de faim", exemple: { en: "おなかがぺこぺこだ。", rom: "onaka ga pekopeko da.", fr: "J'ai une faim de loup." } },
    { id: "ja.wakuwaku", en: "わくわく", rom: "wakuwaku", fr: "tout excité", exemple: { en: "旅行の前はわくわくする。", rom: "ryokō no mae wa wakuwaku suru.", fr: "Je suis tout excité avant un voyage." } },
    { id: "ja.nikoniko", en: "にこにこ", rom: "nikoniko", fr: "tout sourire", exemple: { en: "赤ちゃんがにこにこしている。", rom: "akachan ga nikoniko shite iru.", fr: "Le bébé est tout sourire." } },
    { id: "ja.fuwafuwa", en: "ふわふわ", rom: "fuwafuwa", fr: "tout doux / moelleux", exemple: { en: "このパンはふわふわです。", rom: "kono pan wa fuwafuwa desu.", fr: "Ce pain est tout moelleux." } },
    { id: "ja.perapera", en: "ぺらぺら", rom: "perapera", fr: "couramment (langue)", exemple: { en: "彼女は英語がぺらぺらです。", rom: "kanojo wa eigo ga perapera desu.", fr: "Elle parle anglais couramment." } },
  ],
  grammaire: `## Trois familles
| | Imite | Exemple |
|---|---|---|
| *giongo* | un bruit | *ワンワン* (wanwan) ouaf |
| *gitaigo* | un aspect muet | *きらきら* (kirakira) ça scintille |
| *gijōgo* | un sentiment | *いらいら* (iraira) irrité |

Ce n'est pas enfantin : on les emploie partout, même chez le médecin.

## Avec les douleurs
| | |
|---|---|
| *ずきずき* zukizuki | élancement |
| *ちくちく* chikuchiku | picotement |
| *がんがん* gangan | mal de tête violent |

## La grammaire
- + *する* : *ドキドキ**する***
- + *です / だ* : *ぺこぺこ**だ***
- + verbe : *雨が**ざあざあ**降る* (zāzā furu) il pleut à verse

## Le son donne le sens
Consonne **voisée** = plus gros, plus lourd : *きらきら* scintille, *ぎらぎら* éblouit ; *とんとん* toc toc, *どんどん* boum boum.`,
  romanisation: {"ふわふわ":"fuwafuwa","いらいら":"iraira","がんがん":"gangan","ぺらぺら":"perapera","おなかがぺこぺこだ。":"onaka ga pekopeko da","おなかがぺこぺこです。":"onaka ga pekopeko desu","おなかが ぺこぺこ。":"onaka ga pekopeko"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« おなかがぺこぺこ »", options: ["J'ai très faim.", "J'ai mal au ventre.", "J'ai trop mangé."], reponse: "J'ai très faim." },
    { type: "paires", paires: [["ドキドキ", "cœur qui bat"], ["ぺこぺこ", "mort de faim"], ["わくわく", "tout excité"], ["にこにこ", "tout sourire"], ["ふわふわ", "tout doux / moelleux"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour un oreiller moelleux", options: ["ふわふわ", "いらいら", "がんがん"], reponse: "ふわふわ" },
    { type: "ordre", question: "Avant un examen, j'ai le cœur qui bat.", mots: ["試験の", "前は", "ドキドキする。"], reponses: ["試験の 前は ドキドキする。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« いらいら »", options: ["irrité", "endormi", "joyeux"], reponse: "irrité" },
    { type: "dictee", audio: "旅行の前はわくわくする。", traduction: "Je suis tout excité avant un voyage.", reponses: ["旅行の前はわくわくする。"] },
    { type: "trous", question: "彼女は英語が___です。", indice: "couramment", reponses: ["ぺらぺら / ペラペラ"] },
    { type: "ecoute", audio: "赤ちゃんがにこにこしている。", traduction: "Le bébé est tout sourire.", options: ["赤ちゃんがにこにこしている。", "このパンはふわふわです。", "彼女は英語がぺらぺらです。"], reponse: "赤ちゃんがにこにこしている。" },
    { type: "traduction", sens: "fr-en", question: "J'ai une faim de loup.", reponses: ["おなかがぺこぺこだ。 / おなかがぺこぺこです。 / おなかが ぺこぺこ。"] },
    { type: "ordre", question: "Elle parle anglais couramment.", mots: ["彼女は", "英語が", "ぺらぺらです。"], reponses: ["彼女は 英語が ぺらぺらです。"] },
    { type: "dictee", audio: "このパンはふわふわです。", traduction: "Ce pain est tout moelleux.", reponses: ["このパンはふわふわです。"] },
  ],
});
