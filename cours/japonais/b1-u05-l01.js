Cours.lecon("japonais", {
  id: "b1-u05-l01",
  titre: "Premier keigo",
  objectifs: ["Élever l'autre", "S'abaisser", "Comprendre les verbes spéciaux"],
  vocabulaire: [
    { id: "ja.irassharu", en: "いらっしゃる", rom: "irassharu", fr: "être / aller / venir (respectueux)", exemple: { en: "社長はいらっしゃいますか。", rom: "shachō wa irasshaimasu ka.", fr: "Le président est-il là ?" } },
    { id: "ja.meshiagaru", en: "召し上がる", rom: "meshiagaru", fr: "manger / boire (respectueux)", exemple: { en: "どうぞ、召し上がってください。", rom: "dōzo, meshiagatte kudasai.", fr: "Je vous en prie, servez-vous." } },
    { id: "ja.mairimasu", en: "参ります", rom: "mairimasu", fr: "aller / venir (humble)", exemple: { en: "フランスから参りました。", rom: "furansu kara mairimashita.", fr: "Je viens de France." } },
    { id: "ja.moshimasu", en: "申します", rom: "mōshimasu", fr: "s'appeler / dire (humble)", exemple: { en: "デュポンと申します。", rom: "Dyupon to mōshimasu.", fr: "Je m'appelle Dupont." } },
    { id: "ja.omachi-kudasai", en: "お待ちください", rom: "omachi kudasai", fr: "veuillez patienter", exemple: { en: "少々お待ちください。", rom: "shōshō omachi kudasai.", fr: "Veuillez patienter un instant." } },
    { id: "ja.omochi-shimasu", en: "お持ちします", rom: "omochi shimasu", fr: "je vous le porte (humble)", exemple: { en: "お荷物をお持ちします。", rom: "onimotsu o omochi shimasu.", fr: "Je porte vos bagages." } },
  ],
  grammaire: `## Deux mouvements
| | Pour qui ? | Modèle |
|---|---|---|
| **respect** (sonkeigo) | ce que fait **l'autre** | *お + radical + に なる* |
| **modestie** (kenjōgo) | ce que **je** fais pour lui | *お + radical + する* |

- *お待ち**になります*** (omachi ni narimasu) — vous attendez
- *お待ち**します*** (omachi shimasu) — je vous attends

## Les verbes spéciaux
| Neutre | Respect | Modestie |
|---|---|---|
| *行く, 来る, いる* | *いらっしゃる* | *参る* (いる → *おる*) |
| *食べる, 飲む* | *召し上がる* | *いただく* |
| *言う* | *おっしゃる* | *申す* |
| *する* | *なさる* | *いたす* |
| *見る* | *ご覧になる* | *拝見する* |

## L'erreur classique
Ne jamais employer le **respect** pour soi : *私は召し上がります* ✘ → *私は**いただきます*** ✔`,
  romanisation: {"デュポンと申します":"Dyupon to mōshimasu","デュポンとおっしゃいます":"Dyupon to osshaimasu","デュポンがいらっしゃいます":"Dyupon ga irasshaimasu","召し上がる":"meshiagaru","いただく":"itadaku","参る":"mairu","ください":"kudasai","少々お待ちください。":"shōshō omachi kudasai"},
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour dire votre nom :", options: ["デュポンと申します", "デュポンとおっしゃいます", "デュポンがいらっしゃいます"], reponse: "デュポンと申します" },
    { type: "paires", paires: [["いらっしゃる", "être / aller / venir (respectueux)"], ["召し上がる", "manger / boire (respectueux)"], ["参ります", "aller / venir (humble)"], ["申します", "s'appeler / dire (humble)"], ["お待ちください", "veuillez patienter"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "respectueux de « 食べる »", options: ["召し上がる", "いただく", "参る"], reponse: "召し上がる" },
    { type: "ordre", question: "Je vous en prie, servez-vous.", mots: ["どうぞ、", "召し上がって", "ください。"], reponses: ["どうぞ、 召し上がって ください。"] },
    { type: "trous", question: "少々お待ち___。", indice: "veuillez", reponses: ["ください"] },
    { type: "dictee", audio: "社長はいらっしゃいますか。", traduction: "Le président est-il là ?", reponses: ["社長はいらっしゃいますか。"] },
    { type: "traduction", sens: "fr-en", question: "Veuillez patienter un instant.", reponses: ["少々お待ちください。 / しょうしょう おまちください"] },
    { type: "ecoute", audio: "フランスから参りました。", traduction: "Je viens de France.", options: ["フランスから参りました。", "デュポンと申します。", "少々お待ちください。"], reponse: "フランスから参りました。" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« おっしゃる »", options: ["dire (l'autre)", "dire (moi)", "regarder"], reponse: "dire (l'autre)" },
    { type: "ordre", question: "Veuillez patienter un instant.", mots: ["少々", "お待ちください。"], reponses: ["少々 お待ちください。"] },
    { type: "dictee", audio: "デュポンと申します。", traduction: "Je m'appelle Dupont.", reponses: ["デュポンと申します。"] },
  ],
});
