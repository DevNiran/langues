Cours.lecon("anglais", {
  id: "c2-u02-l01",
  titre: "In hospital, in the hospital : l'article",
  objectifs: ["Sentir ce que change un article", "Distinguer le lieu et sa fonction", "Mettre the devant un nom propre"],
  vocabulaire: [
    { id: "en.in-hospital", en: "in hospital", fr: "hospitalisé", note: "Britannique ; les Américains disent in the hospital.", exemple: { en: "She's been in hospital for a week.", fr: "Elle est hospitalisée depuis une semaine." } },
    { id: "en.go-to-prison", en: "go to prison", fr: "aller en prison (être condamné)", exemple: { en: "He went to prison for fraud.", fr: "Il est allé en prison pour fraude." } },
    { id: "en.in-bed", en: "in bed", fr: "au lit", exemple: { en: "I stayed in bed all morning.", fr: "Je suis resté au lit toute la matinée." } },
    { id: "en.the-poor", en: "the poor", fr: "les pauvres", note: "Adjectif + the = toute la catégorie, sans -s.", exemple: { en: "The charity helps the poor.", fr: "L'association aide les pauvres." } },
    { id: "en.the-alps", en: "the Alps", fr: "les Alpes", exemple: { en: "We crossed the Alps by train.", fr: "Nous avons traversé les Alpes en train." } },
    { id: "en.by-hand", en: "by hand", fr: "à la main", exemple: { en: "This bag was made by hand.", fr: "Ce sac a été fait à la main." } },
  ],
  grammaire: `## Le lieu ou sa fonction ?
| Sans article : la fonction | Avec the : le bâtiment |
|---|---|
| *She's **in hospital**.* (malade) | *I work near **the hospital**.* |
| *He's **in prison**.* (condamné) | *We visited **the prison**.* |
| *They're **at school**.* (élèves) | *I'll meet you at **the school**.* |
| *I'm **in bed**.* (couché) | *She sat on **the bed**.* |

## Noms propres
| Avec the | Sans article |
|---|---|
| *the UK, the Netherlands* | *France, Italy* |
| *the Alps* (chaîne) | *Mont Blanc* (un sommet) |
| *the Thames* (fleuve) | *Lake Geneva* (lac) |
| *the British Museum* | *Oxford Street, Buckingham Palace* |

## Toute une catégorie
- *the rich, the poor, the elderly* : adjectif, verbe au pluriel — *The poor **are**…*
- ***The** tiger is in danger.* : l'espèce entière
- *play **the** piano* mais *play tennis*

## Sans rien, dans les couples figés
*by hand, day by day, face to face, from top to bottom*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Il est condamné :", options: ["He's in prison.", "He's in the prison to visit it.", "He's at the prison gate."], reponse: "He's in prison." },
    { type: "paires", paires: [["in hospital", "hospitalisé"], ["go to prison", "aller en prison (être condamné)"], ["in bed", "au lit"], ["the poor", "les pauvres"], ["the Alps", "les Alpes"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["We crossed the Alps.", "We crossed Alps.", "We visited the France."], reponse: "We crossed the Alps." },
    { type: "ordre", question: "Elle est hospitalisée depuis une semaine.", mots: ["She's", "been", "in", "hospital", "for", "a", "week."], reponses: ["She's been in hospital for a week."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle est hospitalisée. » (britannique)", options: ["She's in hospital.", "She's at the hospital's.", "She's in a hospital building."], reponse: "She's in hospital." },
    { type: "dictee", audio: "He went to prison for fraud.", traduction: "Il est allé en prison pour fraude.", reponses: ["He went to prison for fraud."] },
    { type: "trous", question: "___ poor need our help.", indice: "les", reponses: ["The"] },
    { type: "ecoute", audio: "I stayed in bed all morning.", traduction: "Je suis resté au lit toute la matinée.", options: ["I stayed in bed all morning.", "The charity helps the poor.", "We crossed the Alps by train."], reponse: "I stayed in bed all morning." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« jouer du piano »", options: ["play the piano", "play piano's", "play of piano"], reponse: "play the piano" },
    { type: "ordre", question: "Ce sac a été fait à la main.", mots: ["This", "bag", "was", "made", "by", "hand."], reponses: ["This bag was made by hand."] },
    { type: "dictee", audio: "We crossed the Alps by train.", traduction: "Nous avons traversé les Alpes en train.", reponses: ["We crossed the Alps by train."] },
  ],
});
