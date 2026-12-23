Cours.lecon("neerlandais", {
  id: "b2-u05-l01",
  titre: "Bovendien, toch, echter",
  objectifs: ["Enchaîner des arguments", "Placer le verbe après un connecteur", "Conclure"],
  vocabulaire: [
    { id: "nl.bovendien", en: "bovendien", fr: "de plus", exemple: { en: "Bovendien is het te ver.", fr: "De plus, c'est trop loin." } },
    { id: "nl.toch-b2-u05-l01", en: "toch", fr: "pourtant / quand même", exemple: { en: "Het regent, toch gaan we.", fr: "Il pleut, nous y allons quand même." } },
    { id: "nl.echter", en: "echter", fr: "cependant", exemple: { en: "Dit plan is echter te duur.", fr: "Ce plan est cependant trop cher." } },
    { id: "nl.dus", en: "dus", fr: "donc", exemple: { en: "Ik ben ziek, dus ik blijf thuis.", fr: "Je suis malade, donc je reste à la maison." } },
    { id: "nl.daarentegen", en: "daarentegen", fr: "en revanche", exemple: { en: "Zijn broer daarentegen is heel stil.", fr: "Son frère, en revanche, est très silencieux." } },
    { id: "nl.kortom", en: "kortom", fr: "bref", exemple: { en: "Kortom, we doen het niet.", fr: "Bref, nous ne le faisons pas." } },
  ],
  grammaire: `## L'ordre après le connecteur
| Type | Verbe | Exemples |
|---|---|---|
| adverbes | **juste après** | *daarom, bovendien, toch, daarna* |
| subordonnants | **à la fin** | *omdat, hoewel, terwijl* |
| coordonnants | ordre normal | *en, maar, want, of, dus* |

## Echter, daarentegen
Se placent **dans** la phrase, après le verbe : *Dat is **echter** niet waar.* À l'oral : *maar*.

## Un plan en cinq étapes
| Étape | Mots |
|---|---|
| commencer | *om te beginnen, ten eerste* |
| ajouter | *bovendien, daarnaast* |
| opposer | *toch, daarentegen* |
| illustrer | *bijvoorbeeld, zoals* |
| conclure | *dus, kortom, al met al* |

## Mais corrigé
*niet rood, **maar** blauw* : un seul mot, *maar*, pour « mais » et « mais plutôt ».`,
  exercices: [
    { type: "trous", question: "Het regent, ___ gaan we.", indice: "quand même", reponses: ["toch"] },
    { type: "paires", paires: [["bovendien", "de plus"], ["toch", "pourtant / quand même"], ["echter", "cependant"], ["dus", "donc"], ["daarentegen", "en revanche"]] },
    { type: "traduction", sens: "fr-en", question: "De plus, c'est trop cher.", reponses: ["Bovendien is het te duur. / Bovendien is dat te duur."] },
    { type: "ordre", question: "De plus, c'est trop loin.", mots: ["Bovendien", "is", "het", "te", "ver."], reponses: ["Bovendien is het te ver."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Bovendien »", options: ["is het te ver", "het is te ver", "het te ver is"], reponse: "is het te ver" },
    { type: "dictee", audio: "Het regent, toch gaan we.", traduction: "Il pleut, nous y allons quand même.", reponses: ["Het regent, toch gaan we."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Où placer « echter » ?", options: ["Dat is echter niet waar.", "Dat echter is waar niet.", "Is dat niet waar echter."], reponse: "Dat is echter niet waar." },
    { type: "ecoute", audio: "Dit plan is echter te duur.", traduction: "Ce plan est cependant trop cher.", options: ["Dit plan is echter te duur.", "Ik ben ziek, dus ik blijf thuis.", "Zijn broer daarentegen is heel stil."], reponse: "Dit plan is echter te duur." },
    { type: "trous", question: "Ik ben ziek, ___ ik blijf thuis.", indice: "donc", reponses: ["dus"] },
    { type: "ordre", question: "Bref, nous ne le faisons pas.", mots: ["Kortom,", "we", "doen", "het", "niet."], reponses: ["Kortom, we doen het niet."] },
    { type: "dictee", audio: "Zijn broer daarentegen is heel stil.", traduction: "Son frère, en revanche, est très silencieux.", reponses: ["Zijn broer daarentegen is heel stil."] },
  ],
});
