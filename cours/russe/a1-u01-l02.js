Cours.lecon("russe", {
  id: "a1-u01-l02",
  titre: "Le cyrillique 1 : lettres amies et faux amis",
  objectifs: ["Lire les 5 lettres qui se lisent comme en français : А, К, М, О, Т", "Ne plus se faire piéger par В, Н, Р, С, У, Х, Е", "Lire vos premiers mots russes"],
  vocabulaire: [
    { id: "ru.kot", en: "кот", fr: "chat (mâle)", note: "К, О, Т : trois lettres « amies », qui se lisent comme en français." },
    { id: "ru.mama", en: "мама", fr: "maman" },
    { id: "ru.tam", en: "там", fr: "là-bas" },
    { id: "ru.tak", en: "так", fr: "ainsi / comme ça" },
    { id: "ru.nos", en: "нос", fr: "nez", note: "Faux ami : Н se lit « n », С se lit « s »." },
    { id: "ru.rot", en: "рот", fr: "bouche", note: "Faux ami : Р se lit « r » roulé." },
    { id: "ru.vot", en: "вот", fr: "voici / voilà", note: "Faux ami : В se lit « v »." },
    { id: "ru.sok", en: "сок", fr: "jus" },
    { id: "ru.utro", en: "утро", fr: "matin", note: "Faux ami : У se lit « ou »." },
    { id: "ru.mekh", en: "мех", fr: "fourrure", note: "Faux ami : Х se lit « kh », un « r » raclé doux. Е se lit « ié »." },
    { id: "ru.metro", en: "метро", fr: "métro", exemple: { en: "Вот метро.", fr: "Voici le métro." } },
    { id: "ru.restoran", en: "ресторан", fr: "restaurant" },
    { id: "ru.teatr", en: "театр", fr: "théâtre" },
    { id: "ru.kakao", en: "какао", fr: "cacao / chocolat chaud" },
  ],
  romanisation: { "А": "a", "К": "k", "М": "m", "О": "o", "Т": "t", "В": "v", "Н": "n", "Р": "r", "С": "s", "У": "u", "Х": "kh", "Е": "ye" },
  grammaire: `## 5 lettres amies
Elles ressemblent aux nôtres **et** se lisent pareil :

| Lettre | Son | Exemple |
|---|---|---|
| А а | a | *мама* (maman) |
| К к | k | *кот* (chat) |
| М м | m | *мама* |
| О о | o | *кот* |
| Т т | t | *там* (là-bas) |

## 7 faux amis
Ils ressemblent à nos lettres, mais se lisent **autrement** : c'est le piège principal du cyrillique.

| Lettre | Ressemble à | Se lit | Exemple |
|---|---|---|---|
| В в | B | **v** | *вот* (voici) |
| Н н | H | **n** | *нос* (nez) |
| Р р | P | **r** roulé | *рот* (bouche) |
| С с | C | **s** | *сок* (jus) |
| У у | y | **ou** | *утро* (matin) |
| Х х | X | **kh** (r raclé doux) | *мех* (fourrure) |
| Е е | E | **ié** | *метро* |

## Lire des mots internationaux
Beaucoup de mots se devinent une fois lus : *метро*, *ресторан*, *театр*, *какао*. Lisez lettre par lettre : р-е-с-т-о-р-а-н → « restoran ».`,
  exercices: [
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "В", options: ["v", "b", "f"], reponse: "v" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "Н", options: ["n", "h", "i"], reponse: "n" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "Р", options: ["r", "p", "b"], reponse: "r" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "С", options: ["s", "k", "ts"], reponse: "s" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "У", options: ["ou", "i", "u"], reponse: "ou" },
    { type: "qcm", sansRom: true, consigne: "Quel son fait cette lettre ?", question: "Х", options: ["kh (r raclé)", "ks", "ch"], reponse: "kh (r raclé)" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "ресторан", options: ["restoran", "pectopah", "restopan"], reponse: "restoran" },
    { type: "qcm", sansRom: true, consigne: "Comment se lit ce mot ?", question: "нос", options: ["nos", "hoc", "noc"], reponse: "nos" },
    { type: "paires", paires: [["кот", "chat"], ["нос", "nez"], ["рот", "bouche"], ["сок", "jus"]] },
    { type: "ecoute", sansRom: true, audio: "метро", traduction: "métro", options: ["метро", "мех", "утро"], reponse: "метро" },
    { type: "dictee", audio: "мама", traduction: "maman", reponses: ["мама"], explication: "En lettres latines : « mama »." },
    { type: "traduction", sens: "en-fr", question: "Вот метро.", reponses: ["Voici le métro. / Voilà le métro."] },
    { type: "ecoute", sansRom: true, audio: "театр", traduction: "théâtre", options: ["театр", "там", "так"], reponse: "театр" },
    { type: "traduction", sens: "fr-en", question: "là-bas", reponses: ["там"] },
    { type: "dictee", audio: "кот", traduction: "chat", reponses: ["кот"] },
    { type: "traduction", sens: "fr-en", question: "le matin", reponses: ["утро"] },
  ],
});
