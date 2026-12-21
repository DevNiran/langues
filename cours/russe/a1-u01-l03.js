Cours.lecon("russe", {
  id: "a1-u01-l03",
  titre: "Le cyrillique 2 : les nouvelles lettres",
  objectifs: ["Lire les lettres propres au cyrillique : Б, Г, Д, Ж, З, И, Й, Л, П, Ф, Ц, Ч, Ш, Щ, Ы, Э, Ю, Я, Ё", "Comprendre le signe mou Ь et le signe dur Ъ", "Lire tout mot russe, lettre par lettre"],
  vocabulaire: [
    { id: "ru.da", en: "да", fr: "oui", note: "Д = d." },
    { id: "ru.net", en: "нет", fr: "non" },
    { id: "ru.dom", en: "дом", fr: "maison" },
    { id: "ru.brat", en: "брат", fr: "frère", note: "Б = b." },
    { id: "ru.gorod", en: "город", fr: "ville", note: "Г = g dur, comme dans « gare »." },
    { id: "ru.zhurnal", en: "журнал", fr: "magazine", note: "Ж = j de « jour »." },
    { id: "ru.zima", en: "зима", fr: "hiver", note: "З = z. И = i." },
    { id: "ru.lampa", en: "лампа", fr: "lampe", note: "Л = l. П = p." },
    { id: "ru.futbol", en: "футбол", fr: "football", note: "Ф = f." },
    { id: "ru.tsirk", en: "цирк", fr: "cirque", note: "Ц = ts." },
    { id: "ru.chay", en: "чай", fr: "thé", note: "Ч = tch. Й = i bref, comme dans « ail »." },
    { id: "ru.shkola", en: "школа", fr: "école", note: "Ш = ch de « chat »." },
    { id: "ru.borshch", en: "борщ", fr: "bortsch (soupe de betterave)", note: "Щ = ch mouillé et long, presque « chtch »." },
    { id: "ru.syn", en: "сын", fr: "fils", note: "Ы : un « i » prononcé loin dans la gorge, la langue reculée. Il n'existe pas en français." },
    { id: "ru.eto", en: "это", fr: "c'est / ceci", note: "Э = è, sans le « i » de Е.", exemple: { en: "Это мой дом.", fr: "C'est ma maison." } },
    { id: "ru.yubka", en: "юбка", fr: "jupe", note: "Ю = iou." },
    { id: "ru.ya", en: "я", fr: "je / moi", note: "Я = ia. Le pronom « je » est une seule lettre !" },
    { id: "ru.yolka", en: "ёлка", fr: "sapin (de Noël)", note: "Ё = io, toujours accentué. Souvent écrit sans ses points : « елка »." },
    { id: "ru.mat", en: "мать", fr: "mère", note: "Ь (signe mou) ne se prononce pas : il « mouille » la consonne d'avant, « mat' » avec un petit « i » en fin de bouche." },
  ],
  romanisation: {
    "Б": "b", "Г": "g", "Д": "d", "Ж": "zh", "З": "z", "И": "i", "Й": "y", "Л": "l", "П": "p", "Ф": "f",
    "Ц": "ts", "Ч": "ch", "Ш": "sh", "Щ": "shch", "Ы": "y", "Э": "e", "Ю": "yu", "Я": "ya", "Ё": "yo", "Ь": "(signe mou)", "Ъ": "(signe dur)",
  },
  grammaire: `## Les lettres nouvelles
| Lettre | Son | Exemple |
|---|---|---|
| Б б | b | *брат* (frère) |
| Г г | g (gare) | *город* (ville) |
| Д д | d | *дом* (maison) |
| Ж ж | j (jour) | *журнал* (magazine) |
| З з | z | *зима* (hiver) |
| И и | i | *зима* |
| Й й | i bref (ail) | *чай* (thé) |
| Л л | l | *лампа* (lampe) |
| П п | p | *лампа* |
| Ф ф | f | *футбол* |
| Ц ц | ts | *цирк* (cirque) |
| Ч ч | tch | *чай* |
| Ш ш | ch (chat) | *школа* (école) |
| Щ щ | ch long et mouillé | *борщ* |
| Ы ы | i « de gorge » | *сын* (fils) |
| Э э | è | *это* (c'est) |
| Ю ю | iou | *юбка* (jupe) |
| Я я | ia | *я* (je) |
| Ё ё | io | *ёлка* (sapin) |

## Les deux signes muets
- **Ь** (signe mou) : ne se prononce pas, il adoucit la consonne d'avant : *мать* (mère).
- **Ъ** (signe dur) : rare, il sépare une consonne de la voyelle qui suit : *объект* (objet).

## Voyelles « dures » et « molles »
Chaque voyelle a sa jumelle mouillée, avec un petit « i » devant :

| Dure | а | у | о | э | ы |
|---|---|---|---|---|---|
| Molle | я | ю | ё | е | и |

Avec ces 33 lettres, vous pouvez lire **n'importe quel mot russe**.`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "Ж", options: ["j (jour)", "k", "ch (chat)"], reponse: "j (jour)" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "Ч", options: ["tch", "ts", "ch"], reponse: "tch" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "Ш", options: ["ch (chat)", "tch", "ts"], reponse: "ch (chat)" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "Я", options: ["ia", "r", "iou"], reponse: "ia" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "П", options: ["p", "n", "l"], reponse: "p" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "школа", options: ["chkola", "tchkola", "skola"], reponse: "chkola" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "чай", options: ["tchaï", "tsaï", "chaï"], reponse: "tchaï" },
    { type: "qcm", sansRom: true, consigne: "Le signe Ь…", question: "мать", options: ["ne se prononce pas : il adoucit la consonne", "se lit « b »", "se lit « i » long"], reponse: "ne se prononce pas : il adoucit la consonne" },
    { type: "paires", paires: [["да", "oui"], ["нет", "non"], ["дом", "maison"], ["брат", "frère"], ["сын", "fils"]] },
    { type: "ecoute", sansRom: true, audio: "зима", traduction: "hiver", options: ["зима", "лампа", "юбка"], reponse: "зима" },
    { type: "dictee", audio: "да", traduction: "oui", reponses: ["да"], explication: "En lettres latines : « da »." },
    { type: "traduction", sens: "en-fr", question: "Это мой дом.", reponses: ["C'est ma maison. / Voici ma maison."] },
    { type: "ecoute", sansRom: true, audio: "город", traduction: "ville", options: ["город", "футбол", "цирк"], reponse: "город" },
    { type: "traduction", sens: "fr-en", question: "le thé", reponses: ["чай"] },
    { type: "dictee", audio: "нет", traduction: "non", reponses: ["нет"] },
    { type: "traduction", sens: "fr-en", question: "je", reponses: ["я"] },
    { type: "traduction", sens: "fr-en", question: "l'école", reponses: ["школа"] },
  ],
});
