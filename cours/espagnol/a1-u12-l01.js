Cours.lecon("espagnol", {
  id: "a1-u12-l01",
  titre: "Lo, la, los, las",
  objectifs: ["Remplacer un nom complément", "Placer le pronom", "Accorder lo, la, los, las"],
  vocabulaire: [
    { id: "es.lo", en: "lo", fr: "le", exemple: { en: "El libro, lo tengo yo.", fr: "Le livre, c'est moi qui l'ai." } },
    { id: "es.la", en: "la", fr: "la", exemple: { en: "A Marta la conozco bien.", fr: "Marta, je la connais bien." } },
    { id: "es.los", en: "los", fr: "les (masculin)", exemple: { en: "Los compro en el mercado.", fr: "Je les achète au marché." } },
    { id: "es.las", en: "las", fr: "les (féminin)", exemple: { en: "¿Las llaves? No las encuentro.", fr: "Les clés ? Je ne les trouve pas." } },
    { id: "es.conocer", en: "conocer", fr: "connaître", exemple: { en: "No lo conozco.", fr: "Je ne le connais pas." } },
    { id: "es.encontrar", en: "encontrar", fr: "trouver", exemple: { en: "¿Dónde lo encuentras?", fr: "Où le trouves-tu ?" } },
  ],
  grammaire: `## Le, la, les
| | Singulier | Pluriel |
|---|---|---|
| masculin | *lo* | *los* |
| féminin | *la* | *las* |

## La place
- **avant** le verbe conjugué : ***Lo** veo.*
- **collé** à l'infinitif : *Quiero ver**lo*** (ou *Lo quiero ver*)
- la négation vient avant : *No **lo** veo.*

## Lo pour une idée
*Lo sé.* — Je **le** sais. *No lo entiendo.* — Je ne comprends pas (ça).

En Espagne, on entend aussi *le* pour un homme : *Le veo*.`,
  exercices: [
    { type: "trous", question: "¿Las flores? ___ compro hoy.", indice: "les", reponses: ["Las"] },
    { type: "paires", paires: [["lo", "le"], ["la", "la"], ["los", "les (masculin)"], ["las", "les (féminin)"], ["conocer", "connaître"]] },
    { type: "trous", question: "¿El vino? No ___ bebo.", indice: "le", reponses: ["lo"] },
    { type: "ordre", question: "Le livre, c'est moi qui l'ai.", mots: ["El", "libro,", "lo", "tengo", "yo."], reponses: ["El libro, lo tengo yo."] },
    { type: "traduction", sens: "fr-en", question: "Je le sais.", reponses: ["Lo sé. / Yo lo sé."] },
    { type: "dictee", audio: "A Marta la conozco bien.", traduction: "Marta, je la connais bien.", reponses: ["A Marta la conozco bien."] },
    { type: "traduction", sens: "fr-en", question: "Je ne la connais pas.", reponses: ["No la conozco."] },
    { type: "ecoute", audio: "Los compro en el mercado.", traduction: "Je les achète au marché.", options: ["Los compro en el mercado.", "¿Las llaves? No las encuentro.", "No lo conozco."], reponse: "Los compro en el mercado." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je veux le voir. »", options: ["Quiero verlo.", "Quiero lo ver.", "Quiero ver lo."], reponse: "Quiero verlo." },
    { type: "ordre", question: "Où le trouves-tu ?", mots: ["¿Dónde", "lo", "encuentras?"], reponses: ["¿Dónde lo encuentras?"] },
    { type: "dictee", audio: "No lo conozco.", traduction: "Je ne le connais pas.", reponses: ["No lo conozco."] },
  ],
});
