Cours.lecon("neerlandais", {
  id: "b1-u01-l02",
  titre: "Toen, als, wanneer : les trois « quand »",
  objectifs: ["Choisir toen ou als", "Réserver wanneer aux questions", "Raconter avec nadat"],
  vocabulaire: [
    { id: "nl.toen", en: "toen", fr: "quand (passé) / alors", exemple: { en: "Toen ik jong was, woonde ik hier.", fr: "Quand j'étais jeune, j'habitais ici." } },
    { id: "nl.nadat", en: "nadat", fr: "après que", exemple: { en: "Nadat hij gegeten had, sliep hij.", fr: "Après avoir mangé, il dormit." } },
    { id: "nl.elke-keer-als", en: "elke keer als", fr: "chaque fois que", exemple: { en: "Elke keer als hij belt, slaap ik.", fr: "Chaque fois qu'il appelle, je dors." } },
    { id: "nl.terwijl", en: "terwijl", fr: "pendant que, tandis que", exemple: { en: "Terwijl ik kook, dek jij de tafel.", fr: "Pendant que je cuisine, tu mets la table." } },
    { id: "nl.ooit", en: "ooit", fr: "un jour, déjà (jamais)", exemple: { en: "Ben je ooit in Parijs geweest?", fr: "Es-tu déjà allé à Paris ?" } },
    { id: "nl.de-jeugd", en: "de jeugd", fr: "la jeunesse", exemple: { en: "In mijn jeugd was er geen internet.", fr: "Dans ma jeunesse, il n'y avait pas internet." } },
  ],
  grammaire: `## Le test
| Mot | Emploi | Exemple |
|---|---|---|
| **toen** | un moment ou une période du **passé** | *Toen ik tien was…* |
| **als** | présent, futur, répétition | *Als ik tijd heb…* |
| **wanneer** | question, directe ou non | *Wanneer kom je?* |

## Toen a deux vies
- « quand » : verbe à la **fin** — *Toen ik thuis**kwam**, …*
- « alors » : verbe **juste après** — *Toen **ging** ik naar bed.*

## Nadat recule d'un temps
*Nadat hij **gegeten had**, **ging** hij weg.*

## Pendant : terwijl ou tijdens ?
***terwijl** we eten* (+ phrase) ; ***tijdens** het eten* (+ nom)`,
  exercices: [
    { type: "trous", question: "___ ik jong was, woonde ik hier.", indice: "quand", reponses: ["Toen"] },
    { type: "paires", paires: [["toen", "quand (passé) / alors"], ["nadat", "après que"], ["elke keer als", "chaque fois que"], ["terwijl", "pendant que, tandis que"], ["ooit", "un jour, déjà (jamais)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ___ kom je? »", options: ["Wanneer", "Toen", "Als"], reponse: "Wanneer" },
    { type: "ordre", question: "Quand j'étais jeune, j'habitais ici.", mots: ["Toen", "ik", "jong", "was,", "woonde", "ik", "hier."], reponses: ["Toen ik jong was, woonde ik hier."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ___ ik tijd heb, bel ik je. »", options: ["Als", "Toen", "Dan"], reponse: "Als" },
    { type: "dictee", audio: "Nadat hij gegeten had, sliep hij.", traduction: "Après avoir mangé, il dormit.", reponses: ["Nadat hij gegeten had, sliep hij."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Toen ging ik naar bed. »", options: ["Alors je suis allé au lit.", "Quand j'irai au lit.", "Quand vas-tu au lit ?"], reponse: "Alors je suis allé au lit." },
    { type: "ecoute", audio: "Elke keer als hij belt, slaap ik.", traduction: "Chaque fois qu'il appelle, je dors.", options: ["Elke keer als hij belt, slaap ik.", "Terwijl ik kook, dek jij de tafel.", "Ben je ooit in Parijs geweest?"], reponse: "Elke keer als hij belt, slaap ik." },
    { type: "trous", question: "___ het eten praat niemand.", indice: "pendant (+ nom)", reponses: ["Tijdens"] },
    { type: "ordre", question: "Dans ma jeunesse, il n'y avait pas internet.", mots: ["In", "mijn", "jeugd", "was", "er", "geen", "internet."], reponses: ["In mijn jeugd was er geen internet."] },
    { type: "dictee", audio: "Ben je ooit in Parijs geweest?", traduction: "Es-tu déjà allé à Paris ?", reponses: ["Ben je ooit in Parijs geweest?"] },
  ],
});
