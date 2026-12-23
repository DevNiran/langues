Cours.lecon("italien", {
  id: "a2-u10-l03",
  titre: "Perché, quindi, però : relier ses idées",
  objectifs: ["Donner une raison", "Donner une conséquence", "Opposer"],
  vocabulaire: [
    { id: "it.perche-a2-u10-l03", en: "perché", fr: "parce que / pourquoi", exemple: { en: "Resto a casa perché sono stanco.", fr: "Je reste à la maison parce que je suis fatigué." } },
    { id: "it.quindi", en: "quindi", fr: "donc", exemple: { en: "Sono stanco, quindi resto a casa.", fr: "Je suis fatigué, donc je reste à la maison." } },
    { id: "it.pero", en: "però", fr: "mais / par contre", exemple: { en: "È bello, però costa troppo.", fr: "C'est beau, mais ça coûte trop cher." } },
    { id: "it.siccome", en: "siccome", fr: "comme / puisque", note: "Toujours en tête de phrase.", exemple: { en: "Siccome piove, prendo l'ombrello.", fr: "Comme il pleut, je prends le parapluie." } },
    { id: "it.invece", en: "invece", fr: "par contre / au contraire", exemple: { en: "Io lavoro, lui invece dorme.", fr: "Moi, je travaille ; lui, par contre, dort." } },
    { id: "it.anche", en: "anche", fr: "aussi", exemple: { en: "Vengo anch'io!", fr: "Je viens aussi !" } },
    { id: "it.oppure", en: "oppure", fr: "ou bien", exemple: { en: "Mangiamo qui oppure usciamo?", fr: "On mange ici ou bien on sort ?" } },
  ],
  grammaire: `## La cause
| Mot | Place |
|---|---|
| *perché* | au milieu : *…**perché** piove* |
| *siccome* | au début : ***Siccome** piove, …* |
| *a causa di* + nom | *a causa della pioggia* |
| *grazie a* + nom | *grazie a te* |

## La conséquence
*quindi*, *allora*, *perciò*, *così* : *Piove, **così** resto a casa.*

## Mais
- *ma* : le plus simple, en tête
- *però* : plus souple, peut finir la phrase — *È caro, **però**!*
- *invece* : contraste entre deux personnes ou deux choses

## Anche : devant le mot
***Anche** Luca viene.* (Luca aussi) ; *Luca parla **anche** russo.* (le russe aussi). « Non plus » = ***neanche** io*.`,
  exercices: [
    { type: "trous", question: "Sono stanco, ___ resto a casa.", indice: "donc", reponses: ["quindi / perciò / così / allora"] },
    { type: "paires", paires: [["perché", "parce que / pourquoi"], ["quindi", "donc"], ["però", "mais / par contre"], ["siccome", "comme / puisque"], ["invece", "par contre / au contraire"]] },
    { type: "trous", question: "___ piove, prendo l'ombrello.", indice: "comme", reponses: ["Siccome"] },
    { type: "ordre", question: "Je reste à la maison parce que je suis fatigué.", mots: ["Resto", "a", "casa", "perché", "sono", "stanco."], reponses: ["Resto a casa perché sono stanco."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« à cause de la pluie »", options: ["a causa della pioggia", "perché la pioggia", "grazie di pioggia"], reponse: "a causa della pioggia" },
    { type: "dictee", audio: "Sono stanco, quindi resto a casa.", traduction: "Je suis fatigué, donc je reste à la maison.", reponses: ["Sono stanco, quindi resto a casa."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Moi non plus. »", options: ["Neanch'io.", "Anch'io non.", "Anche io no più."], reponse: "Neanch'io." },
    { type: "ecoute", audio: "È bello, però costa troppo.", traduction: "C'est beau, mais ça coûte trop cher.", options: ["È bello, però costa troppo.", "Siccome piove, prendo l'ombrello.", "Io lavoro, lui invece dorme."], reponse: "È bello, però costa troppo." },
    { type: "traduction", sens: "fr-en", question: "C'est beau, mais ça coûte trop cher.", reponses: ["È bello, però costa troppo. / È bello, ma costa troppo."] },
    { type: "ordre", question: "On mange ici ou bien on sort ?", mots: ["Mangiamo", "qui", "oppure", "usciamo?"], reponses: ["Mangiamo qui oppure usciamo?"] },
    { type: "dictee", audio: "Io lavoro, lui invece dorme.", traduction: "Moi, je travaille ; lui, par contre, dort.", reponses: ["Io lavoro, lui invece dorme."] },
  ],
});
