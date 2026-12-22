Cours.lecon("espagnol", {
  id: "b1-u06-l01",
  titre: "Donner son avis",
  objectifs: ["Donner son opinion", "Choisir indicatif ou subjonctif", "Exprimer accord et désaccord"],
  vocabulaire: [
    { id: "es.creo-que", en: "creo que", fr: "je crois que", exemple: { en: "Creo que tienes razón.", fr: "Je crois que tu as raison." } },
    { id: "es.no-creo-que", en: "no creo que", fr: "je ne crois pas que", exemple: { en: "No creo que sea verdad.", fr: "Je ne crois pas que ce soit vrai." } },
    { id: "es.en-mi-opinion", en: "en mi opinión", fr: "à mon avis", exemple: { en: "En mi opinión, es un error.", fr: "À mon avis, c'est une erreur." } },
    { id: "es.estar-de-acuerdo", en: "estar de acuerdo", fr: "être d'accord", note: "Avec estar !", exemple: { en: "Estoy de acuerdo contigo.", fr: "Je suis d'accord avec toi." } },
    { id: "es.me-parece", en: "me parece", fr: "il me semble / je trouve", exemple: { en: "Me parece una buena idea.", fr: "Je trouve que c'est une bonne idée." } },
    { id: "es.depende-de", en: "depende de", fr: "ça dépend de", exemple: { en: "Depende de la situación.", fr: "Ça dépend de la situation." } },
  ],
  grammaire: `## Affirmer → indicatif, nier → subjonctif
| Indicatif | Subjonctif |
|---|---|
| *Creo que **es** verdad.* | *No creo que **sea** verdad.* |
| *Es cierto que **viene**.* | *No es cierto que **venga**.* |
| *Pienso que **puede**.* | *Dudo que **pueda**.* |

## Juger → subjonctif
*Me parece **bien que vayas**.* — Je trouve bien que tu y ailles.

## Réagir
- *¡Claro que sí!* — Bien sûr !
- *Tienes razón.* — Tu as raison.
- *Puede ser, pero…* — Peut-être, mais…
- *¡Qué va!* — Pas du tout !`,
  exercices: [
    { type: "trous", question: "No creo que ___ (ser) verdad.", indice: "soit", reponses: ["sea"] },
    { type: "paires", paires: [["creo que", "je crois que"], ["no creo que", "je ne crois pas que"], ["en mi opinión", "à mon avis"], ["estar de acuerdo", "être d'accord"], ["me parece", "il me semble / je trouve"]] },
    { type: "trous", question: "Creo que él ___ (tener) razón.", indice: "a", reponses: ["tiene"] },
    { type: "ordre", question: "Je crois que tu as raison.", mots: ["Creo", "que", "tienes", "razón."], reponses: ["Creo que tienes razón."] },
    { type: "trous", question: "___ de acuerdo contigo.", indice: "je suis", reponses: ["Estoy"] },
    { type: "dictee", audio: "No creo que sea verdad.", traduction: "Je ne crois pas que ce soit vrai.", reponses: ["No creo que sea verdad."] },
    { type: "traduction", sens: "fr-en", question: "Tu as raison.", reponses: ["Tienes razón."] },
    { type: "ecoute", audio: "En mi opinión, es un error.", traduction: "À mon avis, c'est une erreur.", options: ["En mi opinión, es un error.", "Estoy de acuerdo contigo.", "Me parece una buena idea."], reponse: "En mi opinión, es un error." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Dudo que… »", options: ["venga", "viene", "vendrá"], reponse: "venga" },
    { type: "ordre", question: "Ça dépend de la situation.", mots: ["Depende", "de", "la", "situación."], reponses: ["Depende de la situación."] },
    { type: "dictee", audio: "Me parece una buena idea.", traduction: "Je trouve que c'est une bonne idée.", reponses: ["Me parece una buena idea."] },
  ],
});
