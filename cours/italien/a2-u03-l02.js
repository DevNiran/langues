Cours.lecon("italien", {
  id: "a2-u03-l02",
  titre: "Vorrei, potrei",
  objectifs: ["Exprimer un souhait", "Former le conditionnel", "Donner un conseil"],
  vocabulaire: [
    { id: "it.potresti", en: "potresti", fr: "tu pourrais", exemple: { en: "Potresti aprire la finestra?", fr: "Pourrais-tu ouvrir la fenêtre ?" } },
    { id: "it.mi-piacerebbe", en: "mi piacerebbe", fr: "j'aimerais", exemple: { en: "Mi piacerebbe vivere in Italia.", fr: "J'aimerais vivre en Italie." } },
    { id: "it.dovresti", en: "dovresti", fr: "tu devrais", exemple: { en: "Dovresti riposare un po'.", fr: "Tu devrais te reposer un peu." } },
    { id: "it.al-posto-tuo", en: "al posto tuo", fr: "à ta place", exemple: { en: "Al posto tuo, accetterei.", fr: "À ta place, j'accepterais." } },
    { id: "it.magari", en: "magari", fr: "peut-être / si seulement", exemple: { en: "Magari ci vediamo domani.", fr: "On se voit peut-être demain." } },
    { id: "it.sarebbe", en: "sarebbe", fr: "il serait / ce serait", exemple: { en: "Sarebbe bello partire insieme.", fr: "Ce serait beau de partir ensemble." } },
  ],
  grammaire: `## Même radical que le futur
| | parlare | essere |
|---|---|---|
| io | *parler**ei*** | *sar**ei*** |
| tu | *parler**esti*** | *sar**esti*** |
| lui, lei | *parler**ebbe*** | *sar**ebbe*** |
| noi | *parler**emmo*** | *sar**emmo*** |
| voi | *parler**este*** | *sar**este*** |
| loro | *parler**ebbero*** | *sar**ebbero*** |

## Une seule lettre d'écart
*parler**emo*** (nous parlerons) / *parler**emmo*** (nous parlerions) : la double consonne compte !

## Emplois
souhait *(vorrei)*, politesse *(potrebbe aiutarmi?)*, conseil *(dovresti)*`,
  exercices: [
    { type: "trous", question: "___ (potere, tu) aiutarmi?", indice: "pourrais", reponses: ["Potresti"] },
    { type: "paires", paires: [["potresti", "tu pourrais"], ["mi piacerebbe", "j'aimerais"], ["dovresti", "tu devrais"], ["al posto tuo", "à ta place"], ["magari", "peut-être / si seulement"]] },
    { type: "trous", question: "Io ___ (essere) felice.", indice: "serais", reponses: ["sarei"] },
    { type: "ordre", question: "Pourrais-tu ouvrir la fenêtre ?", mots: ["Potresti", "aprire", "la", "finestra?"], reponses: ["Potresti aprire la finestra?"] },
    { type: "traduction", sens: "fr-en", question: "J'aimerais vivre en Italie.", reponses: ["Mi piacerebbe vivere in Italia. / Vorrei vivere in Italia."] },
    { type: "dictee", audio: "Mi piacerebbe vivere in Italia.", traduction: "J'aimerais vivre en Italie.", reponses: ["Mi piacerebbe vivere in Italia."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« nous parlerions »", options: ["parleremmo", "parleremo", "parlavamo"], reponse: "parleremmo" },
    { type: "ecoute", audio: "Dovresti riposare un po'.", traduction: "Tu devrais te reposer un peu.", options: ["Dovresti riposare un po'.", "Al posto tuo, accetterei.", "Magari ci vediamo domani."], reponse: "Dovresti riposare un po'." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Conseil à un ami :", options: ["Dovresti dormire.", "Dovresti dormito.", "Dovresti dormi."], reponse: "Dovresti dormire." },
    { type: "ordre", question: "Ce serait beau de partir ensemble.", mots: ["Sarebbe", "bello", "partire", "insieme."], reponses: ["Sarebbe bello partire insieme."] },
    { type: "dictee", audio: "Magari ci vediamo domani.", traduction: "On se voit peut-être demain.", reponses: ["Magari ci vediamo domani."] },
  ],
});
