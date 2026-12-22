Cours.lecon("italien", {
  id: "a1-u12-l01",
  titre: "Lo, la, li, le",
  objectifs: ["Remplacer un complément", "Choisir lo, la, li, le", "Placer le pronom"],
  vocabulaire: [
    { id: "it.lo", en: "lo", fr: "le", exemple: { en: "Il film? Lo guardo stasera.", fr: "Le film ? Je le regarde ce soir." } },
    { id: "it.la", en: "la", fr: "la", exemple: { en: "Conosci Anna? Sì, la conosco.", fr: "Tu connais Anna ? Oui, je la connais." } },
    { id: "it.li", en: "li", fr: "les (masculin)", exemple: { en: "I biglietti? Li compro io.", fr: "Les billets ? C'est moi qui les achète." } },
    { id: "it.le", en: "le", fr: "les (féminin)", exemple: { en: "Le chiavi? Non le trovo.", fr: "Les clés ? Je ne les trouve pas." } },
    { id: "it.conoscere", en: "conoscere", fr: "connaître", exemple: { en: "Non lo conosco bene.", fr: "Je ne le connais pas bien." } },
    { id: "it.guardare", en: "guardare", fr: "regarder", exemple: { en: "Mi guarda sempre.", fr: "Il me regarde toujours." } },
  ],
  grammaire: `## Les pronoms directs
| | Singulier | Pluriel |
|---|---|---|
| 1 | *mi* | *ci* |
| 2 | *ti* | *vi* |
| 3 m. | *lo* | *li* |
| 3 f. | *la* | *le* |

Devant voyelle : *l'* au singulier — ***L'**ascolto.*

## La place
- **avant** le verbe : *Non **lo** so.*
- **collé** à l'infinitif, qui perd son *-e* : *Voglio veder**lo**.* = ***Lo** voglio vedere.*

## Le vous poli
*Signora, **La** chiamo domani.* — Je **vous** appelle demain.`,
  exercices: [
    { type: "trous", question: "Le chiavi? Non ___ trovo.", indice: "les", reponses: ["le"] },
    { type: "paires", paires: [["lo", "le"], ["la", "la"], ["li", "les (masculin)"], ["le", "les (féminin)"], ["conoscere", "connaître"]] },
    { type: "trous", question: "I libri? ___ leggo.", indice: "les", reponses: ["Li"] },
    { type: "ordre", question: "Le film ? Je le regarde ce soir.", mots: ["Il", "film?", "Lo", "guardo", "stasera."], reponses: ["Il film? Lo guardo stasera."] },
    { type: "traduction", sens: "fr-en", question: "Je ne le sais pas.", reponses: ["Non lo so."] },
    { type: "dictee", audio: "Conosci Anna? Sì, la conosco.", traduction: "Tu connais Anna ? Oui, je la connais.", reponses: ["Conosci Anna? Sì, la conosco."] },
    { type: "traduction", sens: "fr-en", question: "Je veux le voir.", reponses: ["Voglio vederlo. / Lo voglio vedere."] },
    { type: "ecoute", audio: "I biglietti? Li compro io.", traduction: "Les billets ? C'est moi qui les achète.", options: ["I biglietti? Li compro io.", "Le chiavi? Non le trovo.", "Non lo conosco bene."], reponse: "I biglietti? Li compro io." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Anna ? Je la connais. »", options: ["La conosco.", "Le conosco.", "Lei conosco."], reponse: "La conosco." },
    { type: "ordre", question: "Il me regarde toujours.", mots: ["Mi", "guarda", "sempre."], reponses: ["Mi guarda sempre."] },
    { type: "dictee", audio: "Non lo conosco bene.", traduction: "Je ne le connais pas bien.", reponses: ["Non lo conosco bene."] },
  ],
});
