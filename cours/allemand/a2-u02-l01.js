Cours.lecon("allemand", {
  id: "a2-u02-l01",
  titre: "War et hatte",
  objectifs: ["Dire j'étais et j'avais", "Conjuguer les modaux au passé", "Choisir le bon passé"],
  vocabulaire: [
    { id: "de.ich-war", en: "ich war", fr: "j'étais / j'ai été", exemple: { en: "Ich war gestern krank.", fr: "J'étais malade hier." } },
    { id: "de.ich-hatte", en: "ich hatte", fr: "j'avais / j'ai eu", exemple: { en: "Wir hatten keine Zeit.", fr: "Nous n'avions pas le temps." } },
    { id: "de.ich-konnte", en: "ich konnte", fr: "je pouvais", exemple: { en: "Ich konnte nicht schlafen.", fr: "Je ne pouvais pas dormir." } },
    { id: "de.ich-musste", en: "ich musste", fr: "je devais / j'ai dû", exemple: { en: "Er musste lange warten.", fr: "Il a dû attendre longtemps." } },
    { id: "de.es-gab", en: "es gab", fr: "il y avait", exemple: { en: "Es gab kein Brot mehr.", fr: "Il n'y avait plus de pain." } },
    { id: "de.damals", en: "damals", fr: "à l'époque", exemple: { en: "Damals wohnten wir in Bonn.", fr: "À l'époque, nous habitions à Bonn." } },
  ],
  grammaire: `## Le prétérit des verbes les plus courants
| | sein | haben | können | müssen |
|---|---|---|---|---|
| ich, er | *war* | *hatte* | *konnte* | *musste* |
| du | *warst* | *hattest* | *konntest* | *musstest* |
| wir, sie | *waren* | *hatten* | *konnten* | *mussten* |
| ihr | *wart* | *hattet* | *konntet* | *musstet* |

Aussi : *wollte, durfte, sollte, mochte* — **sans tréma**.

## Parfait ou prétérit ?
- à l'oral : parfait… **sauf** *war, hatte* et les modaux
- *Ich **war** in Rom* est plus naturel que *Ich bin in Rom gewesen*

L'allemand n'a pas d'imparfait à part : *ich war* = j'étais, je fus, j'ai été.`,
  exercices: [
    { type: "trous", question: "Ich ___ gestern krank.", indice: "étais", reponses: ["war"] },
    { type: "paires", paires: [["ich war", "j'étais / j'ai été"], ["ich hatte", "j'avais / j'ai eu"], ["ich konnte", "je pouvais"], ["ich musste", "je devais / j'ai dû"], ["es gab", "il y avait"]] },
    { type: "trous", question: "Wir ___ keine Zeit.", indice: "avions", reponses: ["hatten"] },
    { type: "ordre", question: "J'étais malade hier.", mots: ["Ich", "war", "gestern", "krank."], reponses: ["Ich war gestern krank."] },
    { type: "trous", question: "Er ___ (müssen) warten.", indice: "a dû", reponses: ["musste"] },
    { type: "dictee", audio: "Wir hatten keine Zeit.", traduction: "Nous n'avions pas le temps.", reponses: ["Wir hatten keine Zeit."] },
    { type: "traduction", sens: "fr-en", question: "Où étais-tu hier ?", reponses: ["Wo warst du gestern?"] },
    { type: "ecoute", audio: "Ich konnte nicht schlafen.", traduction: "Je ne pouvais pas dormir.", options: ["Ich konnte nicht schlafen.", "Er musste lange warten.", "Es gab kein Brot mehr."], reponse: "Ich konnte nicht schlafen." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il y avait »", options: ["es gab", "es gibt", "es war"], reponse: "es gab" },
    { type: "ordre", question: "À l'époque, nous habitions à Bonn.", mots: ["Damals", "wohnten", "wir", "in", "Bonn."], reponses: ["Damals wohnten wir in Bonn."] },
    { type: "dictee", audio: "Es gab kein Brot mehr.", traduction: "Il n'y avait plus de pain.", reponses: ["Es gab kein Brot mehr."] },
  ],
});
