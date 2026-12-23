Cours.lecon("japonais", {
  id: "b1-u01-l02",
  titre: "Le causatif : 〜させる",
  objectifs: ["Faire faire quelque chose", "Laisser faire", "Dire qu'on est forcé"],
  vocabulaire: [
    { id: "ja.tabesaseru", en: "食べさせる", rom: "tabesaseru", fr: "faire manger", exemple: { en: "子供に野菜を食べさせる。", rom: "kodomo ni yasai o tabesaseru.", fr: "Je fais manger des légumes aux enfants." } },
    { id: "ja.mataseru", en: "待たせる", rom: "mataseru", fr: "faire attendre", exemple: { en: "お待たせしました。", rom: "omatase shimashita.", fr: "Désolé de vous avoir fait attendre." } },
    { id: "ja.sasete-kudasai", en: "させてください", rom: "sasete kudasai", fr: "laissez-moi faire", exemple: { en: "私に払わせてください。", rom: "watashi ni harawasete kudasai.", fr: "Laissez-moi payer." } },
    { id: "ja.warawaseru", en: "笑わせる", rom: "warawaseru", fr: "faire rire", exemple: { en: "彼はいつもみんなを笑わせる。", rom: "kare wa itsumo minna o warawaseru.", fr: "Il fait toujours rire tout le monde." } },
    { id: "ja.narawaseru", en: "習わせる", rom: "narawaseru", fr: "faire apprendre", exemple: { en: "娘にピアノを習わせている。", rom: "musume ni piano o narawasete iru.", fr: "Je fais apprendre le piano à ma fille." } },
    { id: "ja.nomasareru", en: "飲まされる", rom: "nomasareru", fr: "être forcé à boire", exemple: { en: "昨日上司に飲まされた。", rom: "kinō jōshi ni nomasareta.", fr: "Hier, mon chef m'a forcé à boire." } },
  ],
  grammaire: `## Former le causatif
| Groupe | Règle | Exemple |
|---|---|---|
| 1 | u → **a + せる** | *飲む → 飲**ませる*** nomaseru |
| 2 | る → **させる** | *食べ**させる*** tabesaseru |
| する | | *させる* saseru |
| くる | | *来させる* kosaseru |

La personne qui agit prend *に* s'il y a déjà un *を*, sinon *を* : *子供**を**行かせる* (kodomo o ikaseru).

## Forcer ou laisser ?
*食べさせる* veut dire les **deux** ; le contexte tranche. Pour « laisser », on ajoute souvent *あげる / くれる* : *行か**せてくれた*** (ikasete kureta) — il m'a laissé partir.

## Demander la permission, très poliment
*〜させてください* : *今日は早く帰ら**せてください**。* (kyō wa hayaku kaerasete kudasai) — Permettez-moi de rentrer tôt aujourd'hui.

## Causatif + passif : être forcé de
*飲ま**される*** (nomasareru), *食べ**させられる*** (tabesaserareru) — on me force à boire, à manger.`,
  romanisation: {"食べさせる":"tabesaseru","食べられる":"taberareru","食べている":"tabete iru","飲ませる":"nomaseru","飲まれる":"nomareru","飲める":"nomeru","に":"ni","私に払わせてください。":"watashi ni harawasete kudasai.","払わせてください。":"harawasete kudasai."},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« faire manger »", options: ["食べさせる", "食べられる", "食べている"], reponse: "食べさせる" },
    { type: "paires", paires: [["食べさせる", "faire manger"], ["待たせる", "faire attendre"], ["させてください", "laissez-moi faire"], ["笑わせる", "faire rire"], ["習わせる", "faire apprendre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« 食べさせられた »", options: ["on m'a forcé à manger", "j'ai fait manger", "j'ai pu manger"], reponse: "on m'a forcé à manger" },
    { type: "ordre", question: "Je fais manger des légumes aux enfants.", mots: ["子供", "に", "野菜", "を", "食べさせる。"], reponses: ["子供 に 野菜 を 食べさせる。"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "causatif de « 飲む »", options: ["飲ませる", "飲まれる", "飲める"], reponse: "飲ませる" },
    { type: "dictee", audio: "私に払わせてください。", traduction: "Laissez-moi payer.", reponses: ["私に払わせてください。"] },
    { type: "trous", question: "娘___ピアノを習わせている。", indice: "à (ma fille)", reponses: ["に"] },
    { type: "ecoute", audio: "彼はいつもみんなを笑わせる。", traduction: "Il fait toujours rire tout le monde.", options: ["彼はいつもみんなを笑わせる。", "娘にピアノを習わせている。", "昨日上司に飲まされた。"], reponse: "彼はいつもみんなを笑わせる。" },
    { type: "traduction", sens: "fr-en", question: "Laissez-moi payer.", reponses: ["私に払わせてください。 / 払わせてください。"] },
    { type: "ordre", question: "Hier, mon chef m'a forcé à boire.", mots: ["昨日", "上司", "に", "飲まされた。"], reponses: ["昨日 上司 に 飲まされた。"] },
    { type: "dictee", audio: "娘にピアノを習わせている。", traduction: "Je fais apprendre le piano à ma fille.", reponses: ["娘にピアノを習わせている。"] },
  ],
});
