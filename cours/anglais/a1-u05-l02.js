Cours.lecon("anglais", {
  id: "a1-u05-l02",
  titre: "He works : le -s de la 3e personne",
  objectifs: ["Ajouter le -s avec he, she, it", "Connaître les cas en -es et -ies", "Prononcer ce -s"],
  vocabulaire: [
    { id: "en.he-works", en: "he works", fr: "il travaille", exemple: { en: "He works in a bank.", fr: "Il travaille dans une banque." } },
    { id: "en.she-lives", en: "she lives", fr: "elle habite", exemple: { en: "She lives near the station.", fr: "Elle habite près de la gare." } },
    { id: "en.goes", en: "goes", fr: "va (il / elle)", note: "Go → goes : on ajoute -es.", exemple: { en: "He goes to school by bus.", fr: "Il va à l'école en bus." } },
    { id: "en.does", en: "does", fr: "fait (il / elle)", note: "Se prononce « daz ».", exemple: { en: "She does her homework at night.", fr: "Elle fait ses devoirs le soir." } },
    { id: "en.has", en: "has", fr: "a (il / elle)", note: "Have → has : irrégulier.", exemple: { en: "My brother has a dog.", fr: "Mon frère a un chien." } },
    { id: "en.watches", en: "watches", fr: "regarde (il / elle)", exemple: { en: "She watches television every evening.", fr: "Elle regarde la télévision tous les soirs." } },
    { id: "en.studies", en: "studies", fr: "étudie (il / elle)", note: "Study → studies.", exemple: { en: "Tom studies French.", fr: "Tom étudie le français." } },
    { id: "en.it-rains", en: "it rains", fr: "il pleut", exemple: { en: "It rains a lot in England.", fr: "Il pleut beaucoup en Angleterre." } },
  ],
  grammaire: `## He, she, it : on ajoute -s
*I work* → *he works*. C'est la seule terminaison du présent, et l'oubli le plus fréquent.
| Le verbe finit par… | On ajoute | Exemple |
|---|---|---|
| cas général | -s | *lives* |
| s, sh, ch, x, o | -es | *watches*, *goes* |
| consonne + y | -ies | *studies* |

Mais voyelle + y : simple -s, comme *plays*. Un seul verbe vraiment irrégulier : *have* → *has*.

## La prononciation
- « s » après p, t, k, f : *works*
- « z » dans la plupart des cas : *lives*, *goes*
- « iz » après s, sh, ch : *watches*`,
  exercices: [
    { type: "trous", question: "She ___ in a bank.", indice: "travaille", reponses: ["works"] },
    { type: "paires", paires: [["he works", "il travaille"], ["she lives", "elle habite"], ["goes", "va (il / elle)"], ["does", "fait (il / elle)"], ["has", "a (il / elle)"]] },
    { type: "trous", question: "Tom ___ French.", indice: "étudie", reponses: ["studies"] },
    { type: "ordre", question: "Il travaille dans une banque.", mots: ["He", "works", "in", "a", "bank."], reponses: ["He works in a bank."] },
    { type: "trous", question: "My sister ___ a car.", indice: "a", reponses: ["has"] },
    { type: "dictee", audio: "She lives near the station.", traduction: "Elle habite près de la gare.", reponses: ["She lives near the station."] },
    { type: "traduction", sens: "fr-en", question: "Il habite à Londres.", reponses: ["He lives in London."] },
    { type: "ecoute", audio: "He goes to school by bus.", traduction: "Il va à l'école en bus.", options: ["He goes to school by bus.", "She does her homework at night.", "My brother has a dog."], reponse: "He goes to school by bus." },
    { type: "traduction", sens: "fr-en", question: "Elle va à l'école en bus.", reponses: ["She goes to school by bus. / She goes to school by the bus."] },
    { type: "ordre", question: "Il pleut beaucoup en Angleterre.", mots: ["It", "rains", "a", "lot", "in", "England."], reponses: ["It rains a lot in England."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "She ___ television every evening.", options: ["watches", "watch", "watchs"], reponse: "watches", explication: "Après ch, on ajoute -es." },
    { type: "dictee", audio: "She watches television every evening.", traduction: "Elle regarde la télévision tous les soirs.", reponses: ["She watches television every evening."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mes parents travaillent. »", options: ["My parents work.", "My parents works.", "My parents are work."], reponse: "My parents work.", explication: "My parents = they : pas de -s." },
  ],
});
