Cours.lecon("italien", {
  id: "b2-u05-l02",
  titre: "Finito il lavoro, dopo aver mangiato",
  objectifs: ["Alléger avec le participe", "Dire « après avoir »", "Employer l'infinitif après une préposition"],
  vocabulaire: [
    { id: "it.finito-il-lavoro", en: "finito il lavoro", fr: "le travail fini", exemple: { en: "Finito il lavoro, siamo usciti.", fr: "Le travail fini, nous sommes sortis." } },
    { id: "it.dopo-aver", en: "dopo aver", fr: "après avoir", exemple: { en: "Dopo aver mangiato, dorme.", fr: "Après avoir mangé, il dort." } },
    { id: "it.prima-di", en: "prima di", fr: "avant de", exemple: { en: "Lavati le mani prima di mangiare.", fr: "Lave-toi les mains avant de manger." } },
    { id: "it.senza", en: "senza", fr: "sans", exemple: { en: "È uscito senza salutare.", fr: "Il est sorti sans dire au revoir." } },
    { id: "it.invece-di", en: "invece di", fr: "au lieu de", exemple: { en: "Invece di studiare, gioca.", fr: "Au lieu d'étudier, il joue." } },
    { id: "it.appena-arrivato", en: "appena arrivato", fr: "à peine arrivé", exemple: { en: "Appena arrivato, mi ha chiamato.", fr: "À peine arrivé, il m'a appelé." } },
  ],
  grammaire: `## Préposition + infinitif
| Italien | Français |
|---|---|
| *prima **di** partire* | avant de partir |
| ***senza** parlare* | sans parler |
| *invece **di** dormire* | au lieu de dormir |
| ***per** capire* | pour comprendre |

## L'infinitif passé
*dopo **aver** mangiato*, *dopo **essere** arrivati* : *avere* perd souvent son **-e**, *essere* accorde le participe.

## Le participe absolu
Le participe seul en tête dit « une fois que » :
- *Finit**o** il lavoro, siamo usciti.*
- *Arrivat**a** Maria, abbiamo mangiato.* — Une fois Maria arrivée…
- *Chius**e** le finestre, è andato a letto.* : il s'accorde avec le nom.

## L'infinitif comme nom
***Il** viaggiare apre la mente.* — Voyager ouvre l'esprit.`,
  exercices: [
    { type: "trous", question: "Dopo ___ mangiato, esce.", indice: "avoir", reponses: ["aver / avere"] },
    { type: "paires", paires: [["finito il lavoro", "le travail fini"], ["dopo aver", "après avoir"], ["prima di", "avant de"], ["senza", "sans"], ["invece di", "au lieu de"]] },
    { type: "trous", question: "Prima ___ uscire", indice: "de", reponses: ["di"] },
    { type: "ordre", question: "Le travail fini, nous sommes sortis.", mots: ["Finito", "il", "lavoro,", "siamo", "usciti."], reponses: ["Finito il lavoro, siamo usciti."] },
    { type: "trous", question: "Arrivat___ Maria, abbiamo mangiato.", indice: "accord", reponses: ["a"] },
    { type: "dictee", audio: "Dopo aver mangiato, dorme.", traduction: "Après avoir mangé, il dort.", reponses: ["Dopo aver mangiato, dorme."] },
    { type: "traduction", sens: "fr-en", question: "Il est sorti sans dire au revoir.", reponses: ["È uscito senza salutare."] },
    { type: "ecoute", audio: "Lavati le mani prima di mangiare.", traduction: "Lave-toi les mains avant de manger.", options: ["Lavati le mani prima di mangiare.", "È uscito senza salutare.", "Invece di studiare, gioca."], reponse: "Lavati le mani prima di mangiare." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Au lieu d'étudier »", options: ["Invece di studiare", "Invece studiando", "In luogo studiare"], reponse: "Invece di studiare" },
    { type: "ordre", question: "À peine arrivé, il m'a appelé.", mots: ["Appena", "arrivato,", "mi", "ha", "chiamato."], reponses: ["Appena arrivato, mi ha chiamato."] },
    { type: "dictee", audio: "Invece di studiare, gioca.", traduction: "Au lieu d'étudier, il joue.", reponses: ["Invece di studiare, gioca."] },
  ],
});
