Cours.lecon("neerlandais", {
  id: "b1-u02-l01",
  titre: "Wachten op",
  objectifs: ["Associer verbe et préposition", "Former erop et waarop", "Séparer waar et la préposition"],
  vocabulaire: [
    { id: "nl.wachten-op", en: "wachten op", fr: "attendre", exemple: { en: "Ik wacht op de bus.", fr: "J'attends le bus." } },
    { id: "nl.denken-aan", en: "denken aan", fr: "penser à", exemple: { en: "Zij denkt vaak aan hem.", fr: "Elle pense souvent à lui." } },
    { id: "nl.luisteren-naar", en: "luisteren naar", fr: "écouter", exemple: { en: "Luister naar mij!", fr: "Écoute-moi !" } },
    { id: "nl.zich-interesseren-voor", en: "zich interesseren voor", fr: "s'intéresser à", exemple: { en: "Hij interesseert zich voor kunst.", fr: "Il s'intéresse à l'art." } },
    { id: "nl.waarop", en: "waarop", fr: "sur quoi / qu'est-ce que", exemple: { en: "Waar wacht je nog op?", fr: "Qu'est-ce que tu attends encore ?" } },
    { id: "nl.trots-zijn-op", en: "trots zijn op", fr: "être fier de", exemple: { en: "Ik ben trots op je.", fr: "Je suis fier de toi." } },
  ],
  grammaire: `## À apprendre ensemble
| Verbe | Sens |
|---|---|
| *wachten **op*** | attendre |
| *kijken **naar*** | regarder |
| *zoeken **naar*** | chercher |
| *houden **van*** | aimer |
| *praten **over / met*** | parler de / avec |
| *dromen **van*** | rêver de |
| *bang zijn **voor*** | avoir peur de |
| *vragen **om*** | demander (qqch) |
| *zorgen **voor*** | s'occuper de |

## Chose ou personne
| | Chose | Personne |
|---|---|---|
| reprise | ***erop, eraan, ernaar*** | *op hem, aan haar* |
| question | ***waarop?*** | *op wie?* |

## La séparation, très naturelle
***Waar** denk je **aan**?* — ***Waar** kijk je **naar**?* — *Ik denk **er** vaak **aan**.*`,
  exercices: [
    { type: "trous", question: "Ik wacht ___ de bus.", indice: "préposition", reponses: ["op"] },
    { type: "paires", paires: [["wachten op", "attendre"], ["denken aan", "penser à"], ["luisteren naar", "écouter"], ["zich interesseren voor", "s'intéresser à"], ["waarop", "sur quoi / qu'est-ce que"]] },
    { type: "trous", question: "Luister ___ mij!", indice: "préposition", reponses: ["naar"] },
    { type: "ordre", question: "J'attends le bus.", mots: ["Ik", "wacht", "op", "de", "bus."], reponses: ["Ik wacht op de bus."] },
    { type: "trous", question: "Waar denk je ___?", indice: "préposition", reponses: ["aan"] },
    { type: "dictee", audio: "Zij denkt vaak aan hem.", traduction: "Elle pense souvent à lui.", reponses: ["Zij denkt vaak aan hem."] },
    { type: "traduction", sens: "fr-en", question: "Je suis fier de toi.", reponses: ["Ik ben trots op je. / Ik ben trots op jou."] },
    { type: "ecoute", audio: "Luister naar mij!", traduction: "Écoute-moi !", options: ["Luister naar mij!", "Hij interesseert zich voor kunst.", "Waar wacht je nog op?"], reponse: "Luister naar mij!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Qui attends-tu ? »", options: ["Op wie wacht je?", "Waarop wacht je?", "Wie wacht je?"], reponse: "Op wie wacht je?" },
    { type: "ordre", question: "Je suis fier de toi.", mots: ["Ik", "ben", "trots", "op", "je."], reponses: ["Ik ben trots op je."] },
    { type: "dictee", audio: "Waar wacht je nog op?", traduction: "Qu'est-ce que tu attends encore ?", reponses: ["Waar wacht je nog op?"] },
  ],
});
