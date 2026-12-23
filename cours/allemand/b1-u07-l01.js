Cours.lecon("allemand", {
  id: "b1-u07-l01",
  titre: "Er ging, sie sagte : le prétérit",
  objectifs: ["Reconnaître le prétérit", "Raconter à l'écrit", "Retenir les verbes forts"],
  vocabulaire: [
    { id: "de.er-ging", en: "er ging", fr: "il alla", exemple: { en: "Er ging langsam nach Hause.", fr: "Il rentra lentement chez lui." } },
    { id: "de.sie-sagte", en: "sie sagte", fr: "elle dit", exemple: { en: "Sie sagte kein Wort.", fr: "Elle ne dit pas un mot." } },
    { id: "de.es-kam", en: "es kam", fr: "il vint", exemple: { en: "Dann kam ein starker Wind.", fr: "Puis vint un vent fort." } },
    { id: "de.er-sah", en: "er sah", fr: "il vit", exemple: { en: "Er sah ein Licht im Wald.", fr: "Il vit une lumière dans la forêt." } },
    { id: "de.plotzlich", en: "plötzlich", fr: "soudain", exemple: { en: "Plötzlich klopfte es an der Tür.", fr: "Soudain, on frappa à la porte." } },
    { id: "de.es-war-einmal", en: "es war einmal", fr: "il était une fois", exemple: { en: "Es war einmal ein König.", fr: "Il était une fois un roi." } },
  ],
  grammaire: `## Réguliers : -te
*ich mach**te**, du mach**test**, er mach**te**, wir mach**ten**, ihr mach**tet**, sie mach**ten***

## Forts : la voyelle change, rien pour ich et er
| Infinitif | Prétérit | Participe |
|---|---|---|
| *gehen* | ***ging*** | *gegangen* |
| *kommen* | ***kam*** | *gekommen* |
| *sehen* | ***sah*** | *gesehen* |
| *geben* | ***gab*** | *gegeben* |
| *finden* | ***fand*** | *gefunden* |
| *schreiben* | ***schrieb*** | *geschrieben* |
| *fahren* | ***fuhr*** | *gefahren* |
| *bringen* | ***brachte*** | *gebracht* |

*ich ging, du ging**st**, er ging, wir ging**en**, ihr ging**t**, sie ging**en***

## Où ?
Livres, contes, journaux. À l'oral, surtout *war, hatte*, les modaux, et davantage dans le nord.

## Un seul temps pour deux
*Er ging* = il alla **et** il allait.`,
  exercices: [
    { type: "trous", question: "Er ___ (gehen) nach Hause.", indice: "alla", reponses: ["ging"] },
    { type: "paires", paires: [["er ging", "il alla"], ["sie sagte", "elle dit"], ["es kam", "il vint"], ["er sah", "il vit"], ["plötzlich", "soudain"]] },
    { type: "trous", question: "Sie ___ (sagen) nichts.", indice: "dit", reponses: ["sagte"] },
    { type: "ordre", question: "Il rentra lentement chez lui.", mots: ["Er", "ging", "langsam", "nach", "Hause."], reponses: ["Er ging langsam nach Hause."] },
    { type: "trous", question: "Er ___ (sehen) ein Licht.", indice: "vit", reponses: ["sah"] },
    { type: "dictee", audio: "Sie sagte kein Wort.", traduction: "Elle ne dit pas un mot.", reponses: ["Sie sagte kein Wort."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Es war einmal… »", options: ["Il était une fois…", "C'était encore une fois…", "Une fois par an…"], reponse: "Il était une fois…" },
    { type: "ecoute", audio: "Dann kam ein starker Wind.", traduction: "Puis vint un vent fort.", options: ["Dann kam ein starker Wind.", "Er sah ein Licht im Wald.", "Plötzlich klopfte es an der Tür."], reponse: "Dann kam ein starker Wind." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "prétérit de « schreiben »", options: ["schrieb", "schreibte", "geschrieben"], reponse: "schrieb" },
    { type: "ordre", question: "Il était une fois un roi.", mots: ["Es", "war", "einmal", "ein", "König."], reponses: ["Es war einmal ein König."] },
    { type: "dictee", audio: "Plötzlich klopfte es an der Tür.", traduction: "Soudain, on frappa à la porte.", reponses: ["Plötzlich klopfte es an der Tür."] },
  ],
});
