Cours.lecon("italien", {
  id: "c1-u03-l01",
  titre: "La mise en relief",
  objectifs: ["Déplacer un élément", "Reprendre avec un pronom", "Employer la phrase clivée"],
  vocabulaire: [
    { id: "it.e-marco-che", en: "è Marco che", fr: "c'est Marco qui", exemple: { en: "È Marco che cucina.", fr: "C'est Marco qui cuisine." } },
    { id: "it.sono-io", en: "sono io", fr: "c'est moi", exemple: { en: "Sono io che pago stasera.", fr: "C'est moi qui paie ce soir." } },
    { id: "it.quanto-a", en: "quanto a", fr: "quant à", exemple: { en: "Quanto a me, non ci vado.", fr: "Quant à moi, je n'y vais pas." } },
    { id: "it.proprio", en: "proprio", fr: "vraiment / justement", exemple: { en: "È proprio quello che cercavo.", fr: "C'est justement ce que je cherchais." } },
    { id: "it.addirittura", en: "addirittura", fr: "même / carrément", exemple: { en: "Ha addirittura pianto.", fr: "Il a même pleuré." } },
    { id: "it.mica-tanto", en: "mica tanto", fr: "pas tant que ça", exemple: { en: "Bello? Mica tanto.", fr: "Beau ? Pas tant que ça." } },
  ],
  grammaire: `## Trois procédés
| Procédé | Exemple |
|---|---|
| à gauche, avec pronom | *Il caffè **lo** prendo io.* |
| à droite, avec pronom | ***Lo** prendi, il caffè?* |
| clivée | ***È** Anna **che** ha chiamato.* |

## Le sujet à la fin
C'est la place de la nouveauté : *Ha chiamato **Anna**.* (Qui ? Anna.) — *Pago **io**.* (C'est moi qui paie.)

## C'est moi
*Sono **io**, sei **tu**, è **lui*** : le verbe s'accorde — « è io » est faux.

## C'è… che
***C'è** una cosa **che** non capisco.*`,
  exercices: [
    { type: "trous", question: "Il pane ___ compro io.", indice: "le (reprise)", reponses: ["lo"] },
    { type: "paires", paires: [["è Marco che", "c'est Marco qui"], ["sono io", "c'est moi"], ["quanto a", "quant à"], ["proprio", "vraiment / justement"], ["addirittura", "même / carrément"]] },
    { type: "trous", question: "___ io che pago.", indice: "c'est", reponses: ["Sono"] },
    { type: "ordre", question: "C'est Marco qui cuisine.", mots: ["È", "Marco", "che", "cucina."], reponses: ["È Marco che cucina."] },
    { type: "traduction", sens: "fr-en", question: "C'est moi qui paie.", reponses: ["Pago io. / Sono io che pago."] },
    { type: "dictee", audio: "Sono io che pago stasera.", traduction: "C'est moi qui paie ce soir.", reponses: ["Sono io che pago stasera."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ha chiamato Anna. » insiste sur", options: ["Anna", "l'appel", "personne"], reponse: "Anna" },
    { type: "ecoute", audio: "Quanto a me, non ci vado.", traduction: "Quant à moi, je n'y vais pas.", options: ["Quanto a me, non ci vado.", "È proprio quello che cercavo.", "Ha addirittura pianto."], reponse: "Quanto a me, non ci vado." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« addirittura »", options: ["carrément", "directement à droite", "durement"], reponse: "carrément" },
    { type: "ordre", question: "Beau ? Pas tant que ça.", mots: ["Bello?", "Mica", "tanto."], reponses: ["Bello? Mica tanto."] },
    { type: "dictee", audio: "Ha addirittura pianto.", traduction: "Il a même pleuré.", reponses: ["Ha addirittura pianto."] },
  ],
});
