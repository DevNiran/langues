Cours.lecon("italien", {
  id: "a2-u01-l01",
  titre: "Ho mangiato",
  objectifs: ["Raconter au passé", "Former le passé avec avere", "Reconnaître les mots de temps"],
  vocabulaire: [
    { id: "it.ho-mangiato", en: "ho mangiato", fr: "j'ai mangé", exemple: { en: "Ho mangiato troppo.", fr: "J'ai trop mangé." } },
    { id: "it.hai-dormito", en: "hai dormito", fr: "tu as dormi", exemple: { en: "Hai dormito bene?", fr: "Tu as bien dormi ?" } },
    { id: "it.abbiamo-visto", en: "abbiamo visto", fr: "nous avons vu", exemple: { en: "Abbiamo visto un bel film.", fr: "Nous avons vu un beau film." } },
    { id: "it.ieri-sera", en: "ieri sera", fr: "hier soir", exemple: { en: "Ieri sera ho lavorato.", fr: "Hier soir, j'ai travaillé." } },
    { id: "it.gia", en: "già", fr: "déjà", exemple: { en: "Ho già pagato il conto.", fr: "J'ai déjà payé l'addition." } },
    { id: "it.non-ancora", en: "non … ancora", fr: "pas encore", exemple: { en: "Non ho ancora finito.", fr: "Je n'ai pas encore fini." } },
  ],
  grammaire: `## Avere + participe
| Infinitif | Participe |
|---|---|
| parl**are** | *parl**ato*** |
| cred**ere** | *cred**uto*** |
| dorm**ire** | *dorm**ito*** |

*ho parlato, hai parlato, ha parlato, abbiamo parlato, avete parlato, hanno parlato*

## Comme le passé composé
Même construction, même emploi. *già, mai, ancora* se glissent au milieu : *Non ho **mai** visto Venezia.*

## Accord avec un pronom
*La pizza? **L'**ho mangiat**a**.* — comme en français.`,
  exercices: [
    { type: "trous", question: "Io ___ mangiato.", indice: "ai", reponses: ["ho"] },
    { type: "paires", paires: [["ho mangiato", "j'ai mangé"], ["hai dormito", "tu as dormi"], ["abbiamo visto", "nous avons vu"], ["ieri sera", "hier soir"], ["già", "déjà"]] },
    { type: "trous", question: "Hai ___ (dormire) bene?", indice: "dormi", reponses: ["dormito"] },
    { type: "ordre", question: "J'ai trop mangé.", mots: ["Ho", "mangiato", "troppo."], reponses: ["Ho mangiato troppo."] },
    { type: "traduction", sens: "fr-en", question: "J'ai déjà payé.", reponses: ["Ho già pagato."] },
    { type: "dictee", audio: "Hai dormito bene?", traduction: "Tu as bien dormi ?", reponses: ["Hai dormito bene?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai jamais vu Rome. »", options: ["Non ho mai visto Roma.", "Ho non mai visto Roma.", "Non mai ho visto Roma."], reponse: "Non ho mai visto Roma." },
    { type: "ecoute", audio: "Abbiamo visto un bel film.", traduction: "Nous avons vu un beau film.", options: ["Abbiamo visto un bel film.", "Ieri sera ho lavorato.", "Ho già pagato il conto."], reponse: "Abbiamo visto un bel film." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "participe de « avere »", options: ["avuto", "avito", "avato"], reponse: "avuto" },
    { type: "ordre", question: "Je n'ai pas encore fini.", mots: ["Non", "ho", "ancora", "finito."], reponses: ["Non ho ancora finito."] },
    { type: "dictee", audio: "Ho già pagato il conto.", traduction: "J'ai déjà payé l'addition.", reponses: ["Ho già pagato il conto."] },
  ],
});
