Cours.lecon("allemand", {
  id: "b1-u03-l02",
  titre: "Als, wenn, wann : les trois « quand »",
  objectifs: ["Choisir als ou wenn", "Réserver wann aux questions", "Raconter avec nachdem"],
  vocabulaire: [
    { id: "de.als", en: "als", fr: "quand (une fois, passé)", exemple: { en: "Als ich jung war, lebte ich hier.", fr: "Quand j'étais jeune, je vivais ici." } },
    { id: "de.nachdem", en: "nachdem", fr: "après que", exemple: { en: "Nachdem er gegessen hatte, schlief er.", fr: "Après avoir mangé, il dormit." } },
    { id: "de.jedes-mal-wenn", en: "jedes Mal, wenn", fr: "chaque fois que", exemple: { en: "Jedes Mal, wenn er kam, brachte er Blumen.", fr: "Chaque fois qu'il venait, il apportait des fleurs." } },
    { id: "de.die-kindheit", en: "die Kindheit", fr: "l'enfance", exemple: { en: "In meiner Kindheit gab es kein Internet.", fr: "Dans mon enfance, il n'y avait pas internet." } },
    { id: "de.kennenlernen", en: "kennenlernen", fr: "faire la connaissance de", exemple: { en: "Als ich sie kennenlernte, war sie zwanzig.", fr: "Quand j'ai fait sa connaissance, elle avait vingt ans." } },
    { id: "de.danach", en: "danach", fr: "après, ensuite", exemple: { en: "Wir aßen, und danach gingen wir.", fr: "Nous avons mangé, et ensuite nous sommes partis." } },
  ],
  grammaire: `## Le test
| Mot | Emploi | Exemple |
|---|---|---|
| **als** | **une seule** fois, ou une période, au **passé** | *Als ich zehn war…* |
| **wenn** | présent, futur | *Wenn ich Zeit habe…* |
| **wenn** | répétition, même au passé | *(Immer) wenn er kam…* |
| **wann** | question, directe ou non | *Wann kommst du? Ich weiß nicht, wann.* |

*Einmal als, jedes Mal wenn* : le truc des écoliers allemands.

## Nachdem recule d'un temps
| Maintenant | Autrefois |
|---|---|
| *Nachdem ich gegessen **habe**, **gehe** ich.* | *Nachdem ich gegessen **hatte**, **ging** ich.* |

## Als a d'autres vies
*größer **als** ich* (que) ; ***Als** Lehrer arbeite ich viel.* (en tant que)`,
  exercices: [
    { type: "trous", question: "___ ich zehn war, wohnte ich in Bonn.", indice: "quand", reponses: ["Als"] },
    { type: "paires", paires: [["als", "quand (une fois, passé)"], ["nachdem", "après que"], ["jedes Mal, wenn", "chaque fois que"], ["die Kindheit", "l'enfance"], ["kennenlernen", "faire la connaissance de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ___ kommst du? »", options: ["Wann", "Wenn", "Als"], reponse: "Wann" },
    { type: "ordre", question: "Quand j'étais jeune, je vivais ici.", mots: ["Als", "ich", "jung", "war,", "lebte", "ich", "hier."], reponses: ["Als ich jung war, lebte ich hier."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ___ ich Zeit habe, rufe ich dich an. »", options: ["Wenn", "Als", "Wann"], reponse: "Wenn" },
    { type: "dictee", audio: "Nachdem er gegessen hatte, schlief er.", traduction: "Après avoir mangé, il dormit.", reponses: ["Nachdem er gegessen hatte, schlief er."] },
    { type: "traduction", sens: "fr-en", question: "Quand j'étais jeune, j'habitais ici.", reponses: ["Als ich jung war, wohnte ich hier. / Als ich jung war, lebte ich hier. / Als ich jung war, habe ich hier gewohnt."] },
    { type: "ecoute", audio: "Jedes Mal, wenn er kam, brachte er Blumen.", traduction: "Chaque fois qu'il venait, il apportait des fleurs.", options: ["Jedes Mal, wenn er kam, brachte er Blumen.", "In meiner Kindheit gab es kein Internet.", "Als ich sie kennenlernte, war sie zwanzig."], reponse: "Jedes Mal, wenn er kam, brachte er Blumen." },
    { type: "trous", question: "Nachdem er gegessen ___, schlief er.", indice: "eut", reponses: ["hatte"] },
    { type: "ordre", question: "Nous avons mangé, et ensuite nous sommes partis.", mots: ["Wir", "aßen,", "und", "danach", "gingen", "wir."], reponses: ["Wir aßen, und danach gingen wir."] },
    { type: "dictee", audio: "Als ich sie kennenlernte, war sie zwanzig.", traduction: "Quand j'ai fait sa connaissance, elle avait vingt ans.", reponses: ["Als ich sie kennenlernte, war sie zwanzig."] },
  ],
});
