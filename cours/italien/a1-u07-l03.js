Cours.lecon("italien", {
  id: "a1-u07-l03",
  titre: "Mi alzo : la routine",
  objectifs: ["Raconter sa journée", "Conjuguer les réfléchis", "Situer les moments"],
  vocabulaire: [
    { id: "it.alzarsi", en: "alzarsi", fr: "se lever", exemple: { en: "Mi alzo alle sette.", fr: "Je me lève à sept heures." } },
    { id: "it.svegliarsi", en: "svegliarsi", fr: "se réveiller", exemple: { en: "A che ora ti svegli?", fr: "À quelle heure te réveilles-tu ?" } },
    { id: "it.lavarsi", en: "lavarsi", fr: "se laver", exemple: { en: "Si lava i denti.", fr: "Il se lave les dents." } },
    { id: "it.vestirsi", en: "vestirsi", fr: "s'habiller", exemple: { en: "Ci vestiamo in fretta.", fr: "Nous nous habillons vite." } },
    { id: "it.andare-a-letto", en: "andare a letto", fr: "aller au lit", exemple: { en: "Vado a letto a mezzanotte.", fr: "Je vais au lit à minuit." } },
    { id: "it.poi", en: "poi", fr: "puis / ensuite", exemple: { en: "Poi esco di casa.", fr: "Puis je sors de la maison." } },
  ],
  grammaire: `## Les verbes réfléchis
| | alzarsi |
|---|---|
| io | ***mi** alzo* |
| tu | ***ti** alzi* |
| lui, lei | ***si** alza* |
| noi | ***ci** alziamo* |
| voi | ***vi** alzate* |
| loro | ***si** alzano* |

À l'infinitif, le pronom se colle : *Devo alzar**mi** presto.*

## Uscire (sortir)
*esco, esci, esce, usciamo, uscite, escono*

## Les moments
*di mattina / la mattina*, *nel pomeriggio*, *la sera*, *di notte*`,
  exercices: [
    { type: "trous", question: "Io ___ alzo alle sette.", indice: "me", reponses: ["mi"] },
    { type: "paires", paires: [["alzarsi", "se lever"], ["svegliarsi", "se réveiller"], ["lavarsi", "se laver"], ["vestirsi", "s'habiller"], ["andare a letto", "aller au lit"]] },
    { type: "trous", question: "Noi ___ svegliamo tardi.", indice: "nous", reponses: ["ci"] },
    { type: "ordre", question: "Je me lève à sept heures.", mots: ["Mi", "alzo", "alle", "sette."], reponses: ["Mi alzo alle sette."] },
    { type: "trous", question: "Devo alzar___ presto.", indice: "me (collé)", reponses: ["mi"] },
    { type: "dictee", audio: "A che ora ti svegli?", traduction: "À quelle heure te réveilles-tu ?", reponses: ["A che ora ti svegli?"] },
    { type: "traduction", sens: "fr-en", question: "Je vais au lit à minuit.", reponses: ["Vado a letto a mezzanotte."] },
    { type: "ecoute", audio: "Si lava i denti.", traduction: "Il se lave les dents.", options: ["Si lava i denti.", "Ci vestiamo in fretta.", "Vado a letto a mezzanotte."], reponse: "Si lava i denti." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ils se lèvent »", options: ["si alzano", "si alza", "li alzano"], reponse: "si alzano" },
    { type: "ordre", question: "Puis je sors de la maison.", mots: ["Poi", "esco", "di", "casa."], reponses: ["Poi esco di casa."] },
    { type: "dictee", audio: "Vado a letto a mezzanotte.", traduction: "Je vais au lit à minuit.", reponses: ["Vado a letto a mezzanotte."] },
  ],
});
