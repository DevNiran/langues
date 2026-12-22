Cours.lecon("russe", {
  id: "c1-u01-l01",
  titre: "Le russe des médias",
  objectifs: ["Lire un titre de presse", "Connaître le vocabulaire politique et économique", "Repérer les tournures"],
  vocabulaire: [
    { id: "ru.pravitelstvo", en: "правительство", fr: "gouvernement", exemple: { en: "Правительство приняло новый закон.", fr: "Le gouvernement a adopté une nouvelle loi." } },
    { id: "ru.vybory", en: "выборы", fr: "élections", note: "Toujours au pluriel.", exemple: { en: "Выборы пройдут в сентябре.", fr: "Les élections auront lieu en septembre." } },
    { id: "ru.povysheniye", en: "повышение", fr: "augmentation", exemple: { en: "Повышение цен беспокоит людей.", fr: "La hausse des prix inquiète les gens." } },
    { id: "ru.po-slovam", en: "по словам", fr: "selon", exemple: { en: "По словам министра, всё готово.", fr: "Selon le ministre, tout est prêt." } },
    { id: "ru.soobshchat", en: "сообщать", fr: "annoncer / informer", exemple: { en: "Об этом сообщает газета.", fr: "C'est ce que rapporte le journal." } },
    { id: "ru.v-svyazi-s", en: "в связи с", fr: "en raison de", exemple: { en: "В связи с погодой рейс отменён.", fr: "En raison de la météo, le vol est annulé." } },
  ],
  grammaire: `## Le style de la presse
| Tournure | Exemple |
|---|---|
| verbe + nom abstrait | *принять решение* (prendre une décision) |
| passif en **-ся** | *Обсужда**ется** новый закон.* |
| participes | *документ, **подписанный** президентом* |
| chaînes de génitifs | *повышение уровня жизни населения* |

Pour une chaîne de génitifs, traduisez de gauche à droite avec « de » : l'élévation **du** niveau **de** vie **de** la population.

## Citer
- *по словам* + génitif — selon les mots de
- *по данным* + génitif — d'après les données de
- *как сообщает…* — comme le rapporte…
- *якобы* — soi-disant

## Vocabulaire
| Politique | Économie |
|---|---|
| *закон* loi | *рынок* marché |
| *власть* pouvoir | *налог* impôt |
| *страна* pays | *зарплата* salaire |
| *договор* traité, contrat | *безработица* chômage |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« якобы »", options: ["soi-disant", "selon la loi", "bientôt"], reponse: "soi-disant" },
    { type: "paires", paires: [["правительство", "gouvernement"], ["выборы", "élections"], ["повышение", "augmentation"], ["по словам", "selon"], ["сообщать", "annoncer / informer"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« принять решение »", options: ["prendre une décision", "accepter un invité", "refuser"], reponse: "prendre une décision" },
    { type: "ordre", question: "Le gouvernement a adopté une nouvelle loi.", mots: ["Правительство", "приняло", "новый", "закон."], reponses: ["Правительство приняло новый закон."] },
    { type: "trous", question: "По ___ министра, всё готово.", indice: "selon (les mots)", reponses: ["словам"] },
    { type: "dictee", audio: "Выборы пройдут в сентябре.", traduction: "Les élections auront lieu en septembre.", reponses: ["Выборы пройдут в сентябре."] },
    { type: "trous", question: "___ пройдут в сентябре.", indice: "élections", reponses: ["Выборы"] },
    { type: "ecoute", audio: "Повышение цен беспокоит людей.", traduction: "La hausse des prix inquiète les gens.", options: ["Повышение цен беспокоит людей.", "По словам министра, всё готово.", "Об этом сообщает газета."], reponse: "Повышение цен беспокоит людей." },
    { type: "traduction", sens: "fr-en", question: "Le gouvernement a adopté une loi.", reponses: ["Правительство приняло закон."] },
    { type: "ordre", question: "En raison de la météo, le vol est annulé.", mots: ["В", "связи", "с", "погодой", "рейс", "отменён."], reponses: ["В связи с погодой рейс отменён."] },
    { type: "dictee", audio: "Об этом сообщает газета.", traduction: "C'est ce que rapporte le journal.", reponses: ["Об этом сообщает газета."] },
  ],
});
