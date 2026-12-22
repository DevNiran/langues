Cours.lecon("italien", {
  id: "a2-u02-l01",
  titre: "Mangiavo, ero, avevo",
  objectifs: ["Former l'imparfait", "Décrire le passé", "Évoquer des habitudes"],
  vocabulaire: [
    { id: "it.ero", en: "ero", fr: "j'étais", exemple: { en: "Da piccolo ero timido.", fr: "Petit, j'étais timide." } },
    { id: "it.avevo", en: "avevo", fr: "j'avais", exemple: { en: "Avevo i capelli lunghi.", fr: "J'avais les cheveux longs." } },
    { id: "it.mangiavo", en: "mangiavo", fr: "je mangeais", exemple: { en: "Mangiavo sempre dai nonni.", fr: "Je mangeais toujours chez mes grands-parents." } },
    { id: "it.di-solito", en: "di solito", fr: "d'habitude", exemple: { en: "Di solito andavamo al mare.", fr: "D'habitude, nous allions à la mer." } },
    { id: "it.faceva-caldo", en: "faceva caldo", fr: "il faisait chaud", exemple: { en: "Faceva caldo quel giorno.", fr: "Il faisait chaud ce jour-là." } },
    { id: "it.c-era-una-volta", en: "c'era una volta", fr: "il était une fois", exemple: { en: "C'era una volta un re.", fr: "Il était une fois un roi." } },
  ],
  grammaire: `## On remplace -re par…
| | parlare | leggere | dormire |
|---|---|---|---|
| io | *parla**vo*** | *legge**vo*** | *dormi**vo*** |
| tu | *parla**vi*** | *legge**vi*** | *dormi**vi*** |
| lui, lei | *parla**va*** | *legge**va*** | *dormi**va*** |
| noi | *parla**vamo*** | *legge**vamo*** | *dormi**vamo*** |
| voi | *parla**vate*** | *legge**vate*** | *dormi**vate*** |
| loro | *parla**vano*** | *legge**vano*** | *dormi**vano*** |

## Irréguliers
- essere : *ero, eri, era, eravamo, eravate, erano*
- fare : *facevo* ; dire : *dicevo* ; bere : *bevevo*`,
  exercices: [
    { type: "trous", question: "Da piccolo ___ (essere, io) timido.", indice: "j'étais", reponses: ["ero"] },
    { type: "paires", paires: [["ero", "j'étais"], ["avevo", "j'avais"], ["mangiavo", "je mangeais"], ["di solito", "d'habitude"], ["faceva caldo", "il faisait chaud"]] },
    { type: "trous", question: "Noi ___ (andare) al mare.", indice: "allions", reponses: ["andavamo"] },
    { type: "ordre", question: "Petit, j'étais timide.", mots: ["Da", "piccolo", "ero", "timido."], reponses: ["Da piccolo ero timido."] },
    { type: "trous", question: "Loro ___ (avere) un cane.", indice: "avaient", reponses: ["avevano"] },
    { type: "dictee", audio: "Avevo i capelli lunghi.", traduction: "J'avais les cheveux longs.", reponses: ["Avevo i capelli lunghi."] },
    { type: "traduction", sens: "fr-en", question: "Il faisait chaud.", reponses: ["Faceva caldo."] },
    { type: "ecoute", audio: "Mangiavo sempre dai nonni.", traduction: "Je mangeais toujours chez mes grands-parents.", options: ["Mangiavo sempre dai nonni.", "Di solito andavamo al mare.", "Faceva caldo quel giorno."], reponse: "Mangiavo sempre dai nonni." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "imparfait de « dire » (io)", options: ["dicevo", "divo", "direvo"], reponse: "dicevo" },
    { type: "ordre", question: "Il était une fois un roi.", mots: ["C'era", "una", "volta", "un", "re."], reponses: ["C'era una volta un re."] },
    { type: "dictee", audio: "Faceva caldo quel giorno.", traduction: "Il faisait chaud ce jour-là.", reponses: ["Faceva caldo quel giorno."] },
  ],
});
