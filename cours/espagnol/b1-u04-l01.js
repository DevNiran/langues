Cours.lecon("espagnol", {
  id: "b1-u04-l01",
  titre: "Le récit complet",
  objectifs: ["Former le plus-que-parfait", "Relier les étapes d'un récit", "Donner du rythme"],
  vocabulaire: [
    { id: "es.habia-salido", en: "había salido", fr: "était sorti", exemple: { en: "Cuando llegué, ya había salido.", fr: "Quand je suis arrivé, il était déjà sorti." } },
    { id: "es.al-principio", en: "al principio", fr: "au début", exemple: { en: "Al principio no entendía nada.", fr: "Au début, je ne comprenais rien." } },
    { id: "es.luego", en: "luego", fr: "ensuite", exemple: { en: "Luego fuimos a cenar.", fr: "Ensuite, nous sommes allés dîner." } },
    { id: "es.al-final", en: "al final", fr: "finalement", exemple: { en: "Al final todo salió bien.", fr: "Finalement, tout s'est bien passé." } },
    { id: "es.sin-embargo", en: "sin embargo", fr: "cependant", exemple: { en: "Sin embargo, no dijo nada.", fr: "Cependant, il n'a rien dit." } },
    { id: "es.darse-cuenta-de", en: "darse cuenta de", fr: "se rendre compte de", exemple: { en: "Me di cuenta de mi error.", fr: "Je me suis rendu compte de mon erreur." } },
  ],
  grammaire: `## Le passé du passé
*había, habías, había, habíamos, habíais, habían* + participe : *Ya **habían cenado**.*

## Trois temps pour raconter
| Rôle | Temps | Exemple |
|---|---|---|
| décor | imparfait | *Era de noche.* |
| événement | indefinido | *Oí un ruido.* |
| avant | plus-que-parfait | *Alguien **había entrado**.* |

## Les connecteurs
*primero, luego, después, entonces, mientras tanto* (pendant ce temps), *al final*`,
  exercices: [
    { type: "trous", question: "Cuando llegué, ellos ya ___ comido.", indice: "avaient", reponses: ["habían"] },
    { type: "paires", paires: [["había salido", "était sorti"], ["al principio", "au début"], ["luego", "ensuite"], ["al final", "finalement"], ["sin embargo", "cependant"]] },
    { type: "trous", question: "Me di ___ de mi error.", indice: "compte", reponses: ["cuenta"] },
    { type: "ordre", question: "Quand je suis arrivé, il était déjà sorti.", mots: ["Cuando", "llegué,", "ya", "había", "salido."], reponses: ["Cuando llegué, ya había salido."] },
    { type: "traduction", sens: "fr-en", question: "Le train était déjà parti.", reponses: ["El tren ya había salido."] },
    { type: "dictee", audio: "Al principio no entendía nada.", traduction: "Au début, je ne comprenais rien.", reponses: ["Al principio no entendía nada."] },
    { type: "traduction", sens: "fr-en", question: "Finalement, tout s'est bien passé.", reponses: ["Al final todo salió bien. / Al final, todo fue bien."] },
    { type: "ecoute", audio: "Luego fuimos a cenar.", traduction: "Ensuite, nous sommes allés dîner.", options: ["Luego fuimos a cenar.", "Al final todo salió bien.", "Sin embargo, no dijo nada."], reponse: "Luego fuimos a cenar." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le décor d'un récit :", options: ["Era de noche.", "Fue de noche siempre.", "Será de noche."], reponse: "Era de noche." },
    { type: "ordre", question: "Je me suis rendu compte de mon erreur.", mots: ["Me", "di", "cuenta", "de", "mi", "error."], reponses: ["Me di cuenta de mi error."] },
    { type: "dictee", audio: "Sin embargo, no dijo nada.", traduction: "Cependant, il n'a rien dit.", reponses: ["Sin embargo, no dijo nada."] },
  ],
});
