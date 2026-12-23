Cours.lecon("neerlandais", {
  id: "a2-u09-l02",
  titre: "Iemand, niets, alles, men",
  objectifs: ["Dire quelqu'un, personne", "Dire quelque chose, rien, tout", "Traduire « on »"],
  vocabulaire: [
    { id: "nl.iemand", en: "iemand", fr: "quelqu'un", exemple: { en: "Er staat iemand voor de deur.", fr: "Il y a quelqu'un devant la porte." } },
    { id: "nl.niemand", en: "niemand", fr: "personne", exemple: { en: "Niemand weet het.", fr: "Personne ne le sait." } },
    { id: "nl.iets", en: "iets", fr: "quelque chose", exemple: { en: "Wil je iets drinken?", fr: "Tu veux boire quelque chose ?" } },
    { id: "nl.niets", en: "niets", fr: "rien", note: "À l'oral : niks.", exemple: { en: "Ik heb niets gezien.", fr: "Je n'ai rien vu." } },
    { id: "nl.alles", en: "alles", fr: "tout", exemple: { en: "Alles is klaar.", fr: "Tout est prêt." } },
    { id: "nl.iedereen", en: "iedereen", fr: "tout le monde", exemple: { en: "Iedereen is er al.", fr: "Tout le monde est déjà là." } },
    { id: "nl.ergens", en: "ergens", fr: "quelque part", exemple: { en: "Mijn sleutels liggen hier ergens.", fr: "Mes clés sont quelque part par ici." } },
    { id: "nl.een-paar", en: "een paar", fr: "quelques", exemple: { en: "Ik blijf een paar dagen.", fr: "Je reste quelques jours." } },
  ],
  grammaire: `## Avec n-, c'est non
| Oui | Non |
|---|---|
| *iemand* quelqu'un | ***n**iemand* personne |
| *iets* quelque chose | ***n**iets* rien |
| *ergens* quelque part | ***n**ergens* nulle part |
| *ooit* un jour | ***n**ooit* jamais |

**Une seule négation** : *Ik zie niemand.* — Je **ne** vois personne.

## Chaque et tous
- *elk* / *ieder* devant *het* ; *elk**e*** / *ieder**e*** devant *de* : *elk jaar, elke dag*
- *alle* + pluriel : *alle kinderen*

## On : trois façons
| Forme | Emploi |
|---|---|
| ***je*** | courant : ***Je** mag hier niet roken.* |
| ***ze*** | « les gens » : ***Ze** zeggen dat…* |
| ***men*** | écrit, soutenu |

« On y va » = ***We** gaan.*

## Quelque chose de + adjectif : -s
*iets leuk**s***, *niets bijzonder**s*** (rien de spécial)`,
  exercices: [
    { type: "trous", question: "Ik heb ___ gezien.", indice: "rien", reponses: ["niets / niks"] },
    { type: "paires", paires: [["iemand", "quelqu'un"], ["niemand", "personne"], ["iets", "quelque chose"], ["niets", "rien"], ["alles", "tout"]] },
    { type: "trous", question: "Er staat ___ voor de deur.", indice: "quelqu'un", reponses: ["iemand"] },
    { type: "ordre", question: "Il y a quelqu'un devant la porte.", mots: ["Er", "staat", "iemand", "voor", "de", "deur."], reponses: ["Er staat iemand voor de deur."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« quelque chose de sympa »", options: ["iets leuks", "iets leuk", "iets van leuk"], reponse: "iets leuks" },
    { type: "dictee", audio: "Niemand weet het.", traduction: "Personne ne le sait.", reponses: ["Niemand weet het."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« chaque jour »", options: ["elke dag", "elk dag", "alle dag"], reponse: "elke dag" },
    { type: "ecoute", audio: "Wil je iets drinken?", traduction: "Tu veux boire quelque chose ?", options: ["Wil je iets drinken?", "Ik heb niets gezien.", "Alles is klaar."], reponse: "Wil je iets drinken?" },
    { type: "traduction", sens: "fr-en", question: "Personne ne le sait.", reponses: ["Niemand weet het. / Niemand weet dat."] },
    { type: "ordre", question: "Je reste quelques jours.", mots: ["Ik", "blijf", "een", "paar", "dagen."], reponses: ["Ik blijf een paar dagen."] },
    { type: "dictee", audio: "Mijn sleutels liggen hier ergens.", traduction: "Mes clés sont quelque part par ici.", reponses: ["Mijn sleutels liggen hier ergens."] },
  ],
});
