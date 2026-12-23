Cours.lecon("japonais", {
  id: "a2-u11-l03",
  titre: "だれか, だれも, だれでも",
  objectifs: ["Dire quelqu'un, quelque chose", "Dire personne, rien", "Dire n'importe qui"],
  vocabulaire: [
    { id: "ja.dareka", en: "だれか", rom: "dareka", fr: "quelqu'un", exemple: { en: "だれか いますか。", rom: "dareka imasu ka.", fr: "Il y a quelqu'un ?" } },
    { id: "ja.dare-mo", en: "だれも", rom: "dare mo", fr: "personne (+ négation)", exemple: { en: "へやに だれも いません。", rom: "heya ni dare mo imasen.", fr: "Il n'y a personne dans la pièce." } },
    { id: "ja.nanika", en: "なにか", rom: "nanika", fr: "quelque chose", exemple: { en: "なにか のみますか。", rom: "nanika nomimasu ka.", fr: "Vous buvez quelque chose ?" } },
    { id: "ja.nani-mo", en: "なにも", rom: "nani mo", fr: "rien (+ négation)", exemple: { en: "きょうは なにも しません。", rom: "kyō wa nani mo shimasen.", fr: "Aujourd'hui, je ne fais rien." } },
    { id: "ja.dokoka", en: "どこか", rom: "dokoka", fr: "quelque part", exemple: { en: "どこかで あいましたか。", rom: "dokoka de aimashita ka.", fr: "On s'est déjà vus quelque part ?" } },
    { id: "ja.itsu-demo", en: "いつでも", rom: "itsu demo", fr: "n'importe quand", exemple: { en: "いつでも きて ください。", rom: "itsu demo kite kudasai.", fr: "Venez n'importe quand." } },
    { id: "ja.minna", en: "みんな", rom: "minna", fr: "tous / tout le monde", exemple: { en: "みんな げんきです。", rom: "minna genki desu.", fr: "Tout le monde va bien." } },
  ],
  grammaire: `## Un mot de question + か, も, でも
| | + *か* | + *も* (négation) | + *でも* |
|---|---|---|---|
| *だれ* | quelqu'un | personne | n'importe qui |
| *なに* | quelque chose | rien | n'importe quoi (*なんでも*) |
| *どこ* | quelque part | nulle part | n'importe où |
| *いつ* | un jour | (*いつも* : toujours) | n'importe quand |

## も veut un verbe négatif
*だれも い**ません**。 なにも たべ**ません**でした。*

## Attention à la question
- ***だれか** きましたか。* — Quelqu'un est venu ? (oui / non)
- ***だれが** きましたか。* — Qui est venu ?

## Tous, chaque
- *みんな* : tout le monde ; *ぜんぶ* (zenbu) : tout (choses)
- *ひとりひとり* (hitorihitori) : chacun`,
  romanisation: {"だれも":"dare mo","なにか":"nanika","きょうは なにも しません。":"kyō wa nani mo shimasen.","きょう なにも しません。":"kyō nani mo shimasen."},
  exercices: [
    { type: "trous", question: "へやに ___ いません。", indice: "personne", reponses: ["だれも / 誰も"] },
    { type: "paires", paires: [["だれか", "quelqu'un"], ["だれも", "personne (+ négation)"], ["なにか", "quelque chose"], ["なにも", "rien (+ négation)"], ["どこか", "quelque part"]] },
    { type: "trous", question: "___ のみますか。", indice: "quelque chose", reponses: ["なにか / 何か"] },
    { type: "ordre", question: "Il n'y a personne dans la pièce.", mots: ["へやに", "だれも", "いません。"], reponses: ["へやに だれも いません。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« だれが きましたか »", options: ["Qui est venu ?", "Quelqu'un est venu ?", "Personne n'est venu ?"], reponse: "Qui est venu ?" },
    { type: "dictee", audio: "きょうは なにも しません。", traduction: "Aujourd'hui, je ne fais rien.", reponses: ["きょうは なにも しません。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« いつでも »", options: ["n'importe quand", "jamais", "un jour"], reponse: "n'importe quand" },
    { type: "ecoute", audio: "いつでも きて ください。", traduction: "Venez n'importe quand.", options: ["いつでも きて ください。", "だれか いますか。", "なにか のみますか。"], reponse: "いつでも きて ください。" },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, je ne fais rien.", reponses: ["きょうは なにも しません。 / きょう なにも しません。 / 今日は何もしません。"] },
    { type: "ordre", question: "Vous buvez quelque chose ?", mots: ["なにか", "のみますか。"], reponses: ["なにか のみますか。"] },
    { type: "dictee", audio: "だれか いますか。", traduction: "Il y a quelqu'un ?", reponses: ["だれか いますか。"] },
  ],
});
