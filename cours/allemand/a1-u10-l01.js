Cours.lecon("allemand", {
  id: "a1-u10-l01",
  titre: "Mit dem Bus : le datif",
  objectifs: ["Découvrir le datif", "L'employer après mit, bei, zu", "Dire comment on se déplace"],
  vocabulaire: [
    { id: "de.mit-dem-bus", en: "mit dem Bus", fr: "en bus", exemple: { en: "Ich fahre mit dem Bus.", fr: "J'y vais en bus." } },
    { id: "de.zu", en: "zu", fr: "vers / chez", exemple: { en: "Ich gehe zum Arzt.", fr: "Je vais chez le médecin." } },
    { id: "de.bei", en: "bei", fr: "chez", exemple: { en: "Sie wohnt bei ihren Eltern.", fr: "Elle habite chez ses parents." } },
    { id: "de.von", en: "von", fr: "de / de la part de", exemple: { en: "Das Geschenk ist von meiner Tante.", fr: "Le cadeau est de ma tante." } },
    { id: "de.nach", en: "nach", fr: "à (ville, pays) / après", exemple: { en: "Der Zug fährt nach München.", fr: "Le train va à Munich." } },
    { id: "de.zu-fu", en: "zu Fuß", fr: "à pied", exemple: { en: "Wir gehen zu Fuß.", fr: "Nous y allons à pied." } },
  ],
  grammaire: `## Le datif
| | Nominatif | Datif |
|---|---|---|
| masculin | *der, ein* | ***dem, einem*** |
| neutre | *das, ein* | ***dem, einem*** |
| féminin | *die, eine* | ***der, einer*** |
| pluriel | *die* | ***den** + n* |

## Toujours suivies du datif
***aus, bei, mit, nach, seit, von, zu***

Contractions : *zu dem = **zum**, zu der = **zur**, bei dem = **beim**, von dem = **vom***

## Aller à…
| Destination | Mot |
|---|---|
| ville, pays | *nach Berlin* |
| personne, lieu précis | *zum Arzt, zur Post* |
| la maison | ***nach** Hause* (j'y vais) / ***zu** Hause* (j'y suis) |`,
  exercices: [
    { type: "trous", question: "Ich fahre mit ___ Bus. (der)", indice: "le", reponses: ["dem"] },
    { type: "paires", paires: [["mit dem Bus", "en bus"], ["zu", "vers / chez"], ["bei", "chez"], ["von", "de / de la part de"], ["nach", "à (ville, pays) / après"]] },
    { type: "trous", question: "Ich fahre mit ___ Bahn. (die)", indice: "la", reponses: ["der"] },
    { type: "ordre", question: "J'y vais en bus.", mots: ["Ich", "fahre", "mit", "dem", "Bus."], reponses: ["Ich fahre mit dem Bus."] },
    { type: "trous", question: "Ich gehe ___ Arzt.", indice: "chez le", reponses: ["zum"] },
    { type: "dictee", audio: "Ich gehe zum Arzt.", traduction: "Je vais chez le médecin.", reponses: ["Ich gehe zum Arzt."] },
    { type: "traduction", sens: "fr-en", question: "Nous y allons à pied.", reponses: ["Wir gehen zu Fuß."] },
    { type: "ecoute", audio: "Sie wohnt bei ihren Eltern.", traduction: "Elle habite chez ses parents.", options: ["Sie wohnt bei ihren Eltern.", "Das Geschenk ist von meiner Tante.", "Der Zug fährt nach München."], reponse: "Sie wohnt bei ihren Eltern." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis à la maison. »", options: ["Ich bin zu Hause.", "Ich bin nach Hause.", "Ich bin in Hause."], reponse: "Ich bin zu Hause." },
    { type: "ordre", question: "Nous y allons à pied.", mots: ["Wir", "gehen", "zu", "Fuß."], reponses: ["Wir gehen zu Fuß."] },
    { type: "dictee", audio: "Der Zug fährt nach München.", traduction: "Le train va à Munich.", reponses: ["Der Zug fährt nach München."] },
  ],
});
