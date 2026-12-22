Cours.lecon("italien", {
  id: "b2-u03-l01",
  titre: "La concordance des temps",
  objectifs: ["Accorder les temps", "Exprimer l'antériorité", "Passer du présent au passé"],
  vocabulaire: [
    { id: "it.pensavo-che", en: "pensavo che", fr: "je pensais que", exemple: { en: "Pensavo che fossi a casa.", fr: "Je pensais que tu étais à la maison." } },
    { id: "it.volevo-che", en: "volevo che", fr: "je voulais que", exemple: { en: "Volevo che tu lo sapessi.", fr: "Je voulais que tu le saches." } },
    { id: "it.credevo-che-avesse", en: "credevo che avesse", fr: "je croyais qu'il avait", exemple: { en: "Credevo che avesse capito.", fr: "Je croyais qu'il avait compris." } },
    { id: "it.vorrei-che", en: "vorrei che", fr: "je voudrais que", exemple: { en: "Vorrei che tu restassi.", fr: "Je voudrais que tu restes." } },
    { id: "it.prima-che", en: "prima che", fr: "avant que", exemple: { en: "Andiamo prima che piova.", fr: "Allons-y avant qu'il pleuve." } },
    { id: "it.bisognava-che", en: "bisognava che", fr: "il fallait que", exemple: { en: "Bisognava che qualcuno parlasse.", fr: "Il fallait que quelqu'un parle." } },
  ],
  grammaire: `## Le tableau
| Principale | Fait simultané | Fait antérieur |
|---|---|---|
| *Penso* (présent) | *che **sia** qui* | *che **sia stato** qui* |
| *Pensavo* (passé) | *che **fosse** qui* | *che **fosse stato** qui* |

## Vouloir au conditionnel → imparfait
***Vorrei** che tu **venissi**.* Le français met le présent (« que tu viennes »).

## Fait futur vu du passé
*Pensavo che **sarebbe venuto**.* — conditionnel passé, comme au discours rapporté.`,
  exercices: [
    { type: "trous", question: "Pensavo che tu ___ (essere) a casa.", indice: "étais", reponses: ["fossi"] },
    { type: "paires", paires: [["pensavo che", "je pensais que"], ["volevo che", "je voulais que"], ["credevo che avesse", "je croyais qu'il avait"], ["vorrei che", "je voudrais que"], ["prima che", "avant que"]] },
    { type: "trous", question: "Vorrei che tu ___ (restare).", indice: "restes", reponses: ["restassi"] },
    { type: "ordre", question: "Je pensais que tu étais à la maison.", mots: ["Pensavo", "che", "fossi", "a", "casa."], reponses: ["Pensavo che fossi a casa."] },
    { type: "trous", question: "Credevo che lui ___ capito.", indice: "avait", reponses: ["avesse"] },
    { type: "dictee", audio: "Volevo che tu lo sapessi.", traduction: "Je voulais que tu le saches.", reponses: ["Volevo che tu lo sapessi."] },
    { type: "traduction", sens: "fr-en", question: "Allons-y avant qu'il pleuve.", reponses: ["Andiamo prima che piova."] },
    { type: "ecoute", audio: "Credevo che avesse capito.", traduction: "Je croyais qu'il avait compris.", options: ["Credevo che avesse capito.", "Vorrei che tu restassi.", "Andiamo prima che piova."], reponse: "Credevo che avesse capito." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Volevo che tu… »", options: ["venissi", "venga", "vieni"], reponse: "venissi" },
    { type: "ordre", question: "Il fallait que quelqu'un parle.", mots: ["Bisognava", "che", "qualcuno", "parlasse."], reponses: ["Bisognava che qualcuno parlasse."] },
    { type: "dictee", audio: "Andiamo prima che piova.", traduction: "Allons-y avant qu'il pleuve.", reponses: ["Andiamo prima che piova."] },
  ],
});
