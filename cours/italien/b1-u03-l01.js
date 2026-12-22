Cours.lecon("italien", {
  id: "b1-u03-l01",
  titre: "Le récit complet",
  objectifs: ["Former le plus-que-parfait", "Relier les étapes", "Structurer un récit"],
  vocabulaire: [
    { id: "it.avevo-gia", en: "avevo già", fr: "j'avais déjà", exemple: { en: "Avevo già mangiato.", fr: "J'avais déjà mangé." } },
    { id: "it.era-partito", en: "era partito", fr: "était parti", exemple: { en: "Il treno era già partito.", fr: "Le train était déjà parti." } },
    { id: "it.prima", en: "prima", fr: "d'abord / avant", exemple: { en: "Prima siamo andati al museo.", fr: "D'abord, nous sommes allés au musée." } },
    { id: "it.dopo", en: "dopo", fr: "après / ensuite", exemple: { en: "Dopo abbiamo preso un gelato.", fr: "Ensuite, nous avons pris une glace." } },
    { id: "it.alla-fine", en: "alla fine", fr: "à la fin / finalement", exemple: { en: "Alla fine è andato tutto bene.", fr: "Finalement, tout s'est bien passé." } },
    { id: "it.accorgersi-di", en: "accorgersi di", fr: "s'apercevoir de", exemple: { en: "Mi sono accorto dell'errore.", fr: "Je me suis aperçu de l'erreur." } },
  ],
  grammaire: `## Le passé du passé
- *avevo, avevi, aveva…* + participe : ***avevo** mangiato*
- *ero, eri, era…* + participe accordé : ***ero** partit**a***

## Les trois temps du récit
| Rôle | Temps | Exemple |
|---|---|---|
| décor | imparfait | *Era notte.* |
| action | passato prossimo | *Ho sentito un rumore.* |
| avant | plus-que-parfait | *Qualcuno **era entrato**.* |

## Relier
*prima, poi, dopo, intanto* (pendant ce temps), *appena* (dès que), *così* (ainsi), *invece* (au contraire), *alla fine*`,
  exercices: [
    { type: "trous", question: "Quando sono arrivato, loro ___ già mangiato.", indice: "avaient", reponses: ["avevano"] },
    { type: "paires", paires: [["avevo già", "j'avais déjà"], ["era partito", "était parti"], ["prima", "d'abord / avant"], ["dopo", "après / ensuite"], ["alla fine", "à la fin / finalement"]] },
    { type: "trous", question: "Anna ___ già uscita.", indice: "était", reponses: ["era"] },
    { type: "ordre", question: "J'avais déjà mangé.", mots: ["Avevo", "già", "mangiato."], reponses: ["Avevo già mangiato."] },
    { type: "traduction", sens: "fr-en", question: "Le train était déjà parti.", reponses: ["Il treno era già partito."] },
    { type: "dictee", audio: "Il treno era già partito.", traduction: "Le train était déjà parti.", reponses: ["Il treno era già partito."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« intanto »", options: ["pendant ce temps", "tant pis", "autant"], reponse: "pendant ce temps" },
    { type: "ecoute", audio: "Prima siamo andati al museo.", traduction: "D'abord, nous sommes allés au musée.", options: ["Prima siamo andati al museo.", "Dopo abbiamo preso un gelato.", "Alla fine è andato tutto bene."], reponse: "Prima siamo andati al museo." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je m'en suis aperçu. »", options: ["Me ne sono accorto.", "Mi ho accorto.", "Me lo ho accorto."], reponse: "Me ne sono accorto." },
    { type: "ordre", question: "Je me suis aperçu de l'erreur.", mots: ["Mi", "sono", "accorto", "dell'errore."], reponses: ["Mi sono accorto dell'errore."] },
    { type: "dictee", audio: "Alla fine è andato tutto bene.", traduction: "Finalement, tout s'est bien passé.", reponses: ["Alla fine è andato tutto bene."] },
  ],
});
