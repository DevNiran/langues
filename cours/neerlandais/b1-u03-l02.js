Cours.lecon("neerlandais", {
  id: "b1-u03-l02",
  titre: "Als ik rijk was… : l'hypothèse",
  objectifs: ["Imaginer l'irréel", "Choisir les temps", "Se mettre à la place de l'autre"],
  vocabulaire: [
    { id: "nl.als-ik-jou-was", en: "als ik jou was", fr: "si j'étais toi", exemple: { en: "Als ik jou was, zou ik wachten.", fr: "Si j'étais toi, j'attendrais." } },
    { id: "nl.rijk", en: "rijk", fr: "riche", exemple: { en: "Als ik rijk was, kocht ik een boot.", fr: "Si j'étais riche, j'achèterais un bateau." } },
    { id: "nl.stel-dat", en: "stel dat", fr: "imagine que, suppose que", exemple: { en: "Stel dat je de loterij wint!", fr: "Imagine que tu gagnes à la loterie !" } },
    { id: "nl.in-jouw-plaats", en: "in jouw plaats", fr: "à ta place", exemple: { en: "In jouw plaats zou ik niets zeggen.", fr: "À ta place, je ne dirais rien." } },
    { id: "nl.de-droom", en: "de droom", fr: "le rêve", exemple: { en: "Een huis aan zee is mijn droom.", fr: "Une maison au bord de la mer, c'est mon rêve." } },
    { id: "nl.anders", en: "anders", fr: "sinon, autrement", exemple: { en: "Schiet op, anders missen we de trein.", fr: "Dépêche-toi, sinon on rate le train." } },
  ],
  grammaire: `## Als + imparfait, comme en français
| Forme | Exemple |
|---|---|
| imparfait + **zou** | *Als ik tijd **had**, **zou** ik **komen**.* |
| deux imparfaits, courant | *Als ik tijd **had**, **kwam** ik.* |

## Réel ou irréel ?
| Possible | Imaginé |
|---|---|
| *Als ik tijd **heb**, **kom** ik.* | *Als ik tijd **had**, **zou** ik komen.* |

## Si j'étais toi
***Als ik jou was**, …* (*jou*, pas « jij ») ; à une personne vouvoyée : *Als ik **u** was…*

## Sans als : le verbe en tête
***Had** ik tijd, dan zou ik komen.*

## Poser la question
*Wat **zou** je **doen** als je een miljoen **won**?* — Que ferais-tu si tu gagnais un million ?`,
  exercices: [
    { type: "trous", question: "Als ik tijd ___, zou ik komen.", indice: "avais", reponses: ["had"] },
    { type: "paires", paires: [["als ik jou was", "si j'étais toi"], ["rijk", "riche"], ["stel dat", "imagine que, suppose que"], ["in jouw plaats", "à ta place"], ["de droom", "le rêve"]] },
    { type: "traduction", sens: "fr-en", question: "Si j'étais toi, j'attendrais.", reponses: ["Als ik jou was, zou ik wachten. / Als ik jou was, wachtte ik."] },
    { type: "ordre", question: "Si j'étais toi, j'attendrais.", mots: ["Als", "ik", "jou", "was,", "zou", "ik", "wachten."], reponses: ["Als ik jou was, zou ik wachten."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Si j'étais riche »", options: ["Als ik rijk was", "Als ik rijk zou", "Of ik rijk was"], reponse: "Als ik rijk was" },
    { type: "dictee", audio: "Als ik rijk was, kocht ik een boot.", traduction: "Si j'étais riche, j'achèterais un bateau.", reponses: ["Als ik rijk was, kocht ik een boot."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Had ik tijd, … »", options: ["Si j'avais le temps…", "J'avais le temps…", "As-tu le temps ?"], reponse: "Si j'avais le temps…" },
    { type: "ecoute", audio: "Stel dat je de loterij wint!", traduction: "Imagine que tu gagnes à la loterie !", options: ["Stel dat je de loterij wint!", "In jouw plaats zou ik niets zeggen.", "Een huis aan zee is mijn droom."], reponse: "Stel dat je de loterij wint!" },
    { type: "trous", question: "Schiet op, ___ missen we de trein.", indice: "sinon", reponses: ["anders"] },
    { type: "ordre", question: "Dépêche-toi, sinon on rate le train.", mots: ["Schiet", "op,", "anders", "missen", "we", "de", "trein."], reponses: ["Schiet op, anders missen we de trein."] },
    { type: "dictee", audio: "Een huis aan zee is mijn droom.", traduction: "Une maison au bord de la mer, c'est mon rêve.", reponses: ["Een huis aan zee is mijn droom."] },
  ],
});
