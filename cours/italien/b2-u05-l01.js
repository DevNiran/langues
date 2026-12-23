Cours.lecon("italien", {
  id: "b2-u05-l01",
  titre: "Leggendo : le gérondif",
  objectifs: ["Employer le gérondif seul", "Exprimer la cause et le moyen", "Dire « bien que » avec pur"],
  vocabulaire: [
    { id: "it.leggendo", en: "leggendo", fr: "en lisant", exemple: { en: "Leggendo si impara molto.", fr: "En lisant, on apprend beaucoup." } },
    { id: "it.pur-essendo", en: "pur essendo", fr: "tout en étant / bien qu'étant", exemple: { en: "Pur essendo stanco, lavora.", fr: "Bien qu'étant fatigué, il travaille." } },
    { id: "it.sbagliando", en: "sbagliando", fr: "en se trompant", exemple: { en: "Sbagliando si impara.", fr: "C'est en se trompant qu'on apprend." } },
    { id: "it.avendo", en: "avendo", fr: "ayant", exemple: { en: "Avendo tempo, ho cucinato.", fr: "Ayant du temps, j'ai cuisiné." } },
    { id: "it.vedendolo", en: "vedendolo", fr: "en le voyant", exemple: { en: "Vedendolo, ho capito tutto.", fr: "En le voyant, j'ai tout compris." } },
    { id: "it.camminare", en: "camminare", fr: "marcher", exemple: { en: "Cammina cantando.", fr: "Il marche en chantant." } },
  ],
  grammaire: `## Le gérondif, seul
| Valeur | Exemple |
|---|---|
| moyen | *Sbagliando si impara.* |
| cause | *Essendo malato, è rimasto a casa.* |
| simultané | *Cammina cantando.* |
| condition | *Volendo, si può fare.* — Si on veut, c'est possible. |

**Jamais de préposition** devant : « en lisant » = *leggendo*. Il se rapporte au **sujet**.

## Pur + gérondif = bien que
***Pur** sapendo la verità, non ha parlato.*

## Le gérondif passé
*avendo mangiato*, *essendo partito, -a* : *Avendo già mangiato, non ho fame.* — Comme j'ai déjà mangé, je n'ai pas faim.

## Le pronom se colle
*vedendo**lo**, alzando**si**, parlando**ne***`,
  exercices: [
    { type: "trous", question: "___ (leggere) si impara.", indice: "en lisant", reponses: ["Leggendo"] },
    { type: "paires", paires: [["leggendo", "en lisant"], ["pur essendo", "tout en étant / bien qu'étant"], ["sbagliando", "en se trompant"], ["avendo", "ayant"], ["vedendolo", "en le voyant"]] },
    { type: "trous", question: "___ essendo stanco, lavora.", indice: "bien que", reponses: ["Pur"] },
    { type: "ordre", question: "En lisant, on apprend beaucoup.", mots: ["Leggendo", "si", "impara", "molto."], reponses: ["Leggendo si impara molto."] },
    { type: "traduction", sens: "fr-en", question: "C'est en se trompant qu'on apprend.", reponses: ["Sbagliando si impara. / Sbagliando s'impara."] },
    { type: "dictee", audio: "Pur essendo stanco, lavora.", traduction: "Bien qu'étant fatigué, il travaille.", reponses: ["Pur essendo stanco, lavora."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Pur essendo ricco »", options: ["bien qu'il soit riche", "pour être riche", "étant très riche"], reponse: "bien qu'il soit riche" },
    { type: "ecoute", audio: "Sbagliando si impara.", traduction: "C'est en se trompant qu'on apprend.", options: ["Sbagliando si impara.", "Avendo tempo, ho cucinato.", "Vedendolo, ho capito tutto."], reponse: "Sbagliando si impara." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« En le voyant »", options: ["Vedendolo", "In vedendolo", "Lo vedendo"], reponse: "Vedendolo" },
    { type: "ordre", question: "En le voyant, j'ai tout compris.", mots: ["Vedendolo,", "ho", "capito", "tutto."], reponses: ["Vedendolo, ho capito tutto."] },
    { type: "dictee", audio: "Avendo tempo, ho cucinato.", traduction: "Ayant du temps, j'ai cuisiné.", reponses: ["Avendo tempo, ho cucinato."] },
  ],
});
