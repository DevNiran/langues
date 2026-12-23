Cours.lecon("neerlandais", {
  id: "a2-u04-l02",
  titre: "Ik vergis me : les verbes réfléchis",
  objectifs: ["Conjuguer un verbe réfléchi", "Placer le pronom", "Retenir ceux qui diffèrent du français"],
  vocabulaire: [
    { id: "nl.zich-wassen", en: "zich wassen", fr: "se laver", exemple: { en: "Hij wast zich met koud water.", fr: "Il se lave à l'eau froide." } },
    { id: "nl.zich-voelen", en: "zich voelen", fr: "se sentir", exemple: { en: "Hoe voel je je vandaag?", fr: "Comment te sens-tu aujourd'hui ?" } },
    { id: "nl.zich-haasten", en: "zich haasten", fr: "se dépêcher", exemple: { en: "We moeten ons haasten.", fr: "Nous devons nous dépêcher." } },
    { id: "nl.zich-herinneren", en: "zich herinneren", fr: "se souvenir de", exemple: { en: "Ik herinner me zijn naam niet.", fr: "Je ne me souviens pas de son nom." } },
    { id: "nl.zich-vervelen", en: "zich vervelen", fr: "s'ennuyer", exemple: { en: "De kinderen vervelen zich.", fr: "Les enfants s'ennuient." } },
    { id: "nl.elkaar", en: "elkaar", fr: "l'un l'autre", exemple: { en: "Wij helpen elkaar.", fr: "Nous nous entraidons." } },
  ],
  grammaire: `## Le pronom
| | |
|---|---|
| ik | *was **me*** |
| jij | *wast **je*** |
| u | *wast **u / zich*** |
| hij, zij | *wast **zich*** |
| wij | *wassen **ons*** |
| jullie | *wassen **je*** |
| zij | *wassen **zich*** |

Il vient juste **après** le verbe : *Ik herinner **me** dat niet.*

## Pas les mêmes qu'en français
| Français | Néerlandais |
|---|---|
| se lever | *opstaan* |
| s'appeler | *heten* |
| se marier | *trouwen* |
| se réveiller | *wakker worden* |
| avoir honte | *zich schamen* |

## Zich ou elkaar ?
- *Zij wassen **zich**.* — chacun se lave
- *Zij helpen **elkaar**.* — l'un aide l'autre

## Au parfait : hebben
*Ik **heb** me vergist.* — Je me suis trompé.`,
  exercices: [
    { type: "trous", question: "Hij wast ___.", indice: "se", reponses: ["zich"] },
    { type: "paires", paires: [["zich wassen", "se laver"], ["zich voelen", "se sentir"], ["zich haasten", "se dépêcher"], ["zich herinneren", "se souvenir de"], ["zich vervelen", "s'ennuyer"]] },
    { type: "trous", question: "We moeten ___ haasten.", indice: "nous", reponses: ["ons"] },
    { type: "ordre", question: "Il se lave à l'eau froide.", mots: ["Hij", "wast", "zich", "met", "koud", "water."], reponses: ["Hij wast zich met koud water."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je me lève. »", options: ["Ik sta op.", "Ik sta me op.", "Ik hef me."], reponse: "Ik sta op." },
    { type: "dictee", audio: "Hoe voel je je vandaag?", traduction: "Comment te sens-tu aujourd'hui ?", reponses: ["Hoe voel je je vandaag?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ils s'aident (l'un l'autre). »", options: ["Zij helpen elkaar.", "Zij helpen zich.", "Zij helpen hun."], reponse: "Zij helpen elkaar." },
    { type: "ecoute", audio: "We moeten ons haasten.", traduction: "Nous devons nous dépêcher.", options: ["We moeten ons haasten.", "Ik herinner me zijn naam niet.", "De kinderen vervelen zich."], reponse: "We moeten ons haasten." },
    { type: "traduction", sens: "fr-en", question: "Je me suis trompé.", reponses: ["Ik heb me vergist."] },
    { type: "ordre", question: "Nous nous entraidons.", mots: ["Wij", "helpen", "elkaar."], reponses: ["Wij helpen elkaar."] },
    { type: "dictee", audio: "De kinderen vervelen zich.", traduction: "Les enfants s'ennuient.", reponses: ["De kinderen vervelen zich."] },
  ],
});
