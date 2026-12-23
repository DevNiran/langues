Cours.lecon("espagnol", {
  id: "a2-u11-l02",
  titre: "Antes, después, mientras",
  objectifs: ["Dire avant et après", "Dire pendant que", "Raconter dans l'ordre"],
  vocabulaire: [
    { id: "es.antes-de", en: "antes de", fr: "avant (de)", exemple: { en: "Lávate las manos antes de comer.", fr: "Lave-toi les mains avant de manger." } },
    { id: "es.despues-de", en: "después de", fr: "après", exemple: { en: "Después de cenar vemos una película.", fr: "Après le dîner, nous regardons un film." } },
    { id: "es.mientras", en: "mientras", fr: "pendant que", exemple: { en: "Mientras cocino, escucho la radio.", fr: "Pendant que je cuisine, j'écoute la radio." } },
    { id: "es.luego-a2-u11-l02", en: "luego", fr: "ensuite / plus tard", exemple: { en: "Primero comemos y luego salimos.", fr: "D'abord on mange, ensuite on sort." } },
    { id: "es.por-fin", en: "por fin", fr: "enfin", exemple: { en: "¡Por fin has llegado!", fr: "Te voilà enfin !" } },
    { id: "es.hasta", en: "hasta", fr: "jusqu'à", exemple: { en: "Trabajo hasta las seis.", fr: "Je travaille jusqu'à six heures." } },
  ],
  grammaire: `## Avant, après
| Avec… | Avant | Après |
|---|---|---|
| un nom | ***antes de** la cena* | ***después de** la cena* |
| un verbe | ***antes de** cenar* | ***después de** cenar* |

L'infinitif suffit : « après **avoir dîné** » = *después de **cenar***.

## Pendant
- *mientras* + phrase : *mientras como*
- *durante* + nom : *durante la comida*

## Raconter
| Étape | Mot |
|---|---|
| d'abord | *primero* |
| ensuite | *luego, después* |
| à la fin | *al final* |
| enfin (soulagement) | *por fin* |

## Al + infinitif : en faisant, au moment de
***Al llegar**, me llamó.* — En arrivant, il m'a appelé.`,
  exercices: [
    { type: "trous", question: "Lávate las manos ___ de comer.", indice: "avant", reponses: ["antes"] },
    { type: "paires", paires: [["antes de", "avant (de)"], ["después de", "après"], ["mientras", "pendant que"], ["luego", "ensuite / plus tard"], ["por fin", "enfin"]] },
    { type: "trous", question: "Trabajo ___ las seis.", indice: "jusqu'à", reponses: ["hasta"] },
    { type: "ordre", question: "Lave-toi les mains avant de manger.", mots: ["Lávate", "las", "manos", "antes", "de", "comer."], reponses: ["Lávate las manos antes de comer."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« après avoir dîné »", options: ["después de cenar", "después cenado", "después de he cenado"], reponse: "después de cenar" },
    { type: "dictee", audio: "Después de cenar vemos una película.", traduction: "Après le dîner, nous regardons un film.", reponses: ["Después de cenar vemos una película."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Al llegar, me llamó. »", options: ["En arrivant, il m'a appelé.", "Il m'a appelé pour arriver.", "Il est arrivé sans m'appeler."], reponse: "En arrivant, il m'a appelé." },
    { type: "ecoute", audio: "Mientras cocino, escucho la radio.", traduction: "Pendant que je cuisine, j'écoute la radio.", options: ["Mientras cocino, escucho la radio.", "Primero comemos y luego salimos.", "¡Por fin has llegado!"], reponse: "Mientras cocino, escucho la radio." },
    { type: "traduction", sens: "fr-en", question: "Pendant que je cuisine, j'écoute la radio.", reponses: ["Mientras cocino, escucho la radio. / Mientras cocino escucho la radio."] },
    { type: "ordre", question: "Je travaille jusqu'à six heures.", mots: ["Trabajo", "hasta", "las", "seis."], reponses: ["Trabajo hasta las seis."] },
    { type: "dictee", audio: "¡Por fin has llegado!", traduction: "Te voilà enfin !", reponses: ["¡Por fin has llegado!"] },
  ],
});
