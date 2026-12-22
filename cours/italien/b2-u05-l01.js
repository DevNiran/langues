Cours.lecon("italien", {
  id: "b2-u05-l01",
  titre: "Gérondif et participes",
  objectifs: ["Employer le gérondif seul", "Alléger avec le participe", "Employer l'infinitif après une préposition"],
  vocabulaire: [
    { id: "it.leggendo", en: "leggendo", fr: "en lisant", exemple: { en: "Leggendo si impara molto.", fr: "En lisant, on apprend beaucoup." } },
    { id: "it.pur-essendo", en: "pur essendo", fr: "tout en étant / bien qu'étant", exemple: { en: "Pur essendo stanco, lavora.", fr: "Bien qu'étant fatigué, il travaille." } },
    { id: "it.finito-il-lavoro", en: "finito il lavoro", fr: "le travail fini", exemple: { en: "Finito il lavoro, siamo usciti.", fr: "Le travail fini, nous sommes sortis." } },
    { id: "it.dopo-aver", en: "dopo aver", fr: "après avoir", exemple: { en: "Dopo aver mangiato, dorme.", fr: "Après avoir mangé, il dort." } },
    { id: "it.prima-di", en: "prima di", fr: "avant de", exemple: { en: "Lavati le mani prima di mangiare.", fr: "Lave-toi les mains avant de manger." } },
    { id: "it.senza", en: "senza", fr: "sans", exemple: { en: "È uscito senza salutare.", fr: "Il est sorti sans dire au revoir." } },
  ],
  grammaire: `## Le gérondif, seul
| Valeur | Exemple |
|---|---|
| moyen | *Sbagliando si impara.* — C'est en se trompant qu'on apprend. |
| cause | *Essendo malato, è rimasto a casa.* |
| simultané | *Cammina cantando.* |

**Jamais de préposition** devant : « en lisant » = *leggendo*. Il se rapporte au **sujet**.

## Pur + gérondif = bien que
*Pur sapendo la verità, non ha parlato.*

## Le participe absolu
*Arrivat**a** Maria, abbiamo mangiato.* — Une fois Maria arrivée… (accord !)

## L'infinitif passé
*dopo **aver** mangiato*, *dopo **essere** arrivati*`,
  exercices: [
    { type: "trous", question: "___ (leggere) si impara.", indice: "en lisant", reponses: ["Leggendo"] },
    { type: "paires", paires: [["leggendo", "en lisant"], ["pur essendo", "tout en étant / bien qu'étant"], ["finito il lavoro", "le travail fini"], ["dopo aver", "après avoir"], ["prima di", "avant de"]] },
    { type: "trous", question: "Dopo ___ mangiato, esce.", indice: "avoir", reponses: ["aver / avere"] },
    { type: "ordre", question: "En lisant, on apprend beaucoup.", mots: ["Leggendo", "si", "impara", "molto."], reponses: ["Leggendo si impara molto."] },
    { type: "trous", question: "Prima ___ uscire", indice: "de", reponses: ["di"] },
    { type: "dictee", audio: "Pur essendo stanco, lavora.", traduction: "Bien qu'étant fatigué, il travaille.", reponses: ["Pur essendo stanco, lavora."] },
    { type: "traduction", sens: "fr-en", question: "C'est en se trompant qu'on apprend.", reponses: ["Sbagliando si impara. / Sbagliando s'impara."] },
    { type: "ecoute", audio: "Finito il lavoro, siamo usciti.", traduction: "Le travail fini, nous sommes sortis.", options: ["Finito il lavoro, siamo usciti.", "Dopo aver mangiato, dorme.", "Lavati le mani prima di mangiare."], reponse: "Finito il lavoro, siamo usciti." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Pur essendo ricco »", options: ["bien qu'il soit riche", "pour être riche", "étant très riche"], reponse: "bien qu'il soit riche" },
    { type: "ordre", question: "Il est sorti sans dire au revoir.", mots: ["È", "uscito", "senza", "salutare."], reponses: ["È uscito senza salutare."] },
    { type: "dictee", audio: "Lavati le mani prima di mangiare.", traduction: "Lave-toi les mains avant de manger.", reponses: ["Lavati le mani prima di mangiare."] },
  ],
});
