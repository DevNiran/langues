Cours.lecon("neerlandais", {
  id: "b2-u05-l01",
  titre: "Argumenter",
  objectifs: ["Enchaîner des arguments", "Placer le verbe après un connecteur", "Employer hoe… hoe"],
  vocabulaire: [
    { id: "nl.bovendien", en: "bovendien", fr: "de plus", exemple: { en: "Bovendien is het te ver.", fr: "De plus, c'est trop loin." } },
    { id: "nl.toch-b2-u05-l01", en: "toch", fr: "pourtant / quand même", exemple: { en: "Het regent, toch gaan we.", fr: "Il pleut, nous y allons quand même." } },
    { id: "nl.hoe-hoe", en: "hoe … hoe", fr: "plus … plus", exemple: { en: "Hoe meer ik lees, hoe meer ik leer.", fr: "Plus je lis, plus j'apprends." } },
    { id: "nl.zowel-als", en: "zowel … als", fr: "aussi bien … que", exemple: { en: "Zij spreekt zowel Frans als Duits.", fr: "Elle parle aussi bien français qu'allemand." } },
    { id: "nl.echter", en: "echter", fr: "cependant", exemple: { en: "Dit plan is echter te duur.", fr: "Ce plan est cependant trop cher." } },
    { id: "nl.dus", en: "dus", fr: "donc", exemple: { en: "Ik ben ziek, dus ik blijf thuis.", fr: "Je suis malade, donc je reste à la maison." } },
  ],
  grammaire: `## L'ordre après le connecteur
| Type | Verbe | Exemples |
|---|---|---|
| adverbes | **juste après** | *daarom, bovendien, toch, daarna* |
| subordonnants | **à la fin** | *omdat, hoewel, terwijl* |
| coordonnants | ordre normal | *en, maar, want, of, dus* |

## Les doubles
| Néerlandais | Français |
|---|---|
| *hoe… hoe* | plus… plus |
| *niet alleen… maar ook* | non seulement… mais aussi |
| *of… of* | soit… soit |
| *noch… noch* | ni… ni |
| *weliswaar… maar* | certes… mais |

*Hoe langer ik **wacht**, hoe kwader ik **word**.* : verbe à la fin des **deux** côtés.

## Echter
Se place **dans** la phrase, après le verbe : *Dat is **echter** niet waar.*`,
  exercices: [
    { type: "trous", question: "Hoe meer, ___ beter.", indice: "plus (mieux)", reponses: ["hoe"] },
    { type: "paires", paires: [["bovendien", "de plus"], ["toch", "pourtant / quand même"], ["hoe … hoe", "plus … plus"], ["zowel … als", "aussi bien … que"], ["echter", "cependant"]] },
    { type: "trous", question: "Niet alleen duur, ___ ook lelijk.", indice: "mais", reponses: ["maar"] },
    { type: "ordre", question: "De plus, c'est trop loin.", mots: ["Bovendien", "is", "het", "te", "ver."], reponses: ["Bovendien is het te ver."] },
    { type: "trous", question: "Het regent, ___ gaan we.", indice: "quand même", reponses: ["toch"] },
    { type: "dictee", audio: "Het regent, toch gaan we.", traduction: "Il pleut, nous y allons quand même.", reponses: ["Het regent, toch gaan we."] },
    { type: "traduction", sens: "fr-en", question: "De plus, c'est trop cher.", reponses: ["Bovendien is het te duur. / Bovendien is dat te duur."] },
    { type: "ecoute", audio: "Hoe meer ik lees, hoe meer ik leer.", traduction: "Plus je lis, plus j'apprends.", options: ["Hoe meer ik lees, hoe meer ik leer.", "Zij spreekt zowel Frans als Duits.", "Dit plan is echter te duur."], reponse: "Hoe meer ik lees, hoe meer ik leer." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ni… ni »", options: ["noch… noch", "nog… nog", "niet… niet"], reponse: "noch… noch" },
    { type: "ordre", question: "Je suis malade, donc je reste à la maison.", mots: ["Ik", "ben", "ziek,", "dus", "ik", "blijf", "thuis."], reponses: ["Ik ben ziek, dus ik blijf thuis."] },
    { type: "dictee", audio: "Dit plan is echter te duur.", traduction: "Ce plan est cependant trop cher.", reponses: ["Dit plan is echter te duur."] },
  ],
});
