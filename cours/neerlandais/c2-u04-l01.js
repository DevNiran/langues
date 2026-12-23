Cours.lecon("neerlandais", {
  id: "c2-u04-l01",
  titre: "Hij wordt : d, t ou dt ?",
  objectifs: ["Maîtriser d, t et dt", "Utiliser l'astuce de lopen", "Distinguer présent et participe"],
  vocabulaire: [
    { id: "nl.hij-wordt", en: "hij wordt", fr: "il devient", exemple: { en: "Hij wordt morgen dertig.", fr: "Il aura trente ans demain." } },
    { id: "nl.de-fout", en: "de fout", fr: "la faute", exemple: { en: "Er staat een fout in de tekst.", fr: "Il y a une faute dans le texte." } },
    { id: "nl.het-gebeurt", en: "het gebeurt", fr: "ça arrive", exemple: { en: "Het gebeurt elke dag.", fr: "Ça arrive tous les jours." } },
    { id: "nl.is-gebeurd", en: "is gebeurd", fr: "est arrivé", exemple: { en: "Het is gisteren gebeurd.", fr: "C'est arrivé hier." } },
    { id: "nl.antwoorden", en: "antwoorden", fr: "répondre", exemple: { en: "Zij antwoordt nooit op tijd.", fr: "Elle ne répond jamais à temps." } },
    { id: "nl.de-spelling", en: "de spelling", fr: "l'orthographe", exemple: { en: "De spelling is best moeilijk.", fr: "L'orthographe est assez difficile." } },
  ],
  grammaire: `## La règle
| Forme | Règle | Exemple |
|---|---|---|
| *ik* | radical | *ik wor**d*** |
| *jij, hij* | radical + t | *hij wor**dt*** |
| *… jij ?* | radical | *wor**d** jij?* |
| imparfait | radical + -de / -te | *hij antwoor**dde*** |
| participe | -d / -t, jamais **dt** | *gebeur**d**, gewerk**t*** |

## L'astuce : remplacez par lopen
*Hij loop**t*** → *hij word**t*** ; *ik loop* → *ik wor**d*** ; *loop jij?* → *wor**d** jij?*

## Même son, sens différent
*Het **gebeurt** vaak* (présent) / *Het is **gebeurd*** (participe)

## Et avec je, jouw ?
- *Wor**d** je moe?* — *je* = tu, sujet : pas de -t
- *Wor**dt** je broer moe?* — *je* = ton : le sujet est *je broer*, donc **-dt**

Les natifs s'y trompent aussi : c'est **la** dictée nationale.`,
  exercices: [
    { type: "trous", question: "Hij wor___ dertig.", indice: "terminaison", reponses: ["dt"] },
    { type: "paires", paires: [["hij wordt", "il devient"], ["de fout", "la faute"], ["het gebeurt", "ça arrive"], ["is gebeurd", "est arrivé"], ["antwoorden", "répondre"]] },
    { type: "trous", question: "Ik wor___ moe.", indice: "terminaison", reponses: ["d"] },
    { type: "ordre", question: "Il aura trente ans demain.", mots: ["Hij", "wordt", "morgen", "dertig."], reponses: ["Hij wordt morgen dertig."] },
    { type: "trous", question: "Het is gebeur___.", indice: "terminaison", reponses: ["d"] },
    { type: "dictee", audio: "Er staat een fout in de tekst.", traduction: "Il y a une faute dans le texte.", reponses: ["Er staat een fout in de tekst."] },
    { type: "trous", question: "Het gebeur___ vaak.", indice: "terminaison", reponses: ["t"] },
    { type: "ecoute", audio: "Het gebeurt elke dag.", traduction: "Ça arrive tous les jours.", options: ["Het gebeurt elke dag.", "Het is gisteren gebeurd.", "Zij antwoordt nooit op tijd."], reponse: "Het gebeurt elke dag." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ___ je broer ook leraar? »", options: ["Wordt", "Word", "Wort"], reponse: "Wordt" },
    { type: "ordre", question: "L'orthographe est assez difficile.", mots: ["De", "spelling", "is", "best", "moeilijk."], reponses: ["De spelling is best moeilijk."] },
    { type: "dictee", audio: "Zij antwoordt nooit op tijd.", traduction: "Elle ne répond jamais à temps.", reponses: ["Zij antwoordt nooit op tijd."] },
  ],
});
