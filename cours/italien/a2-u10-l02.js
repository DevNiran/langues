Cours.lecon("italien", {
  id: "a2-u10-l02",
  titre: "Prima, dopo, mentre, appena",
  objectifs: ["Dire avant et après", "Dire pendant que", "Dire dès que"],
  vocabulaire: [
    { id: "it.prima-di-a2-u10-l02", en: "prima di", fr: "avant (de)", exemple: { en: "Lavati le mani prima di mangiare.", fr: "Lave-toi les mains avant de manger." } },
    { id: "it.dopo-a2-u10-l02", en: "dopo", fr: "après", exemple: { en: "Dopo cena guardiamo un film.", fr: "Après le dîner, nous regardons un film." } },
    { id: "it.mentre", en: "mentre", fr: "pendant que", exemple: { en: "Mentre cucino, ascolto la radio.", fr: "Pendant que je cuisine, j'écoute la radio." } },
    { id: "it.appena-a2-u10-l02", en: "appena", fr: "dès que / à peine", exemple: { en: "Ti chiamo appena arrivo.", fr: "Je t'appelle dès que j'arrive." } },
    { id: "it.durante", en: "durante", fr: "pendant (+ nom)", exemple: { en: "Durante il viaggio ho dormito.", fr: "Pendant le voyage, j'ai dormi." } },
    { id: "it.poi", en: "poi", fr: "puis / ensuite", exemple: { en: "Prima mangiamo, poi usciamo.", fr: "D'abord on mange, puis on sort." } },
    { id: "it.finche", en: "finché", fr: "tant que / jusqu'à ce que", exemple: { en: "Resto finché vuoi.", fr: "Je reste tant que tu veux." } },
  ],
  grammaire: `## Avant, après
| Avec… | Avant | Après |
|---|---|---|
| un nom | ***prima della** cena* | ***dopo** la cena* |
| un verbe | ***prima di** mangiare* | ***dopo aver** mangiato* |

*dopo* n'a pas de *di* devant un nom, mais on dit *dopo **di** me*.

## Pendant : mentre ou durante ?
- *mentre* + phrase : *mentre mangio*
- *durante* + nom : *durante il pranzo*

## Quand, dès que : présent ou futur
*Quando **arrivo**, ti chiamo.* ou *Quando **arriverò**, ti chiamerò.* Les deux sont corrects.

## Raconter dans l'ordre
*prima* (d'abord), *poi* (puis), *dopo* (après), *infine* (enfin)`,
  exercices: [
    { type: "trous", question: "Lavati le mani prima ___ mangiare.", indice: "(petit mot)", reponses: ["di"] },
    { type: "paires", paires: [["prima di", "avant (de)"], ["dopo", "après"], ["mentre", "pendant que"], ["appena", "dès que / à peine"], ["durante", "pendant (+ nom)"]] },
    { type: "trous", question: "Ti chiamo ___ arrivo.", indice: "dès que", reponses: ["appena"] },
    { type: "ordre", question: "Lave-toi les mains avant de manger.", mots: ["Lavati", "le", "mani", "prima", "di", "mangiare."], reponses: ["Lavati le mani prima di mangiare."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« pendant le voyage »", options: ["durante il viaggio", "mentre il viaggio", "per il viaggio che"], reponse: "durante il viaggio" },
    { type: "dictee", audio: "Dopo cena guardiamo un film.", traduction: "Après le dîner, nous regardons un film.", reponses: ["Dopo cena guardiamo un film."] },
    { type: "traduction", sens: "fr-en", question: "Pendant que je cuisine, j'écoute la radio.", reponses: ["Mentre cucino, ascolto la radio. / Mentre cucino ascolto la radio."] },
    { type: "ecoute", audio: "Mentre cucino, ascolto la radio.", traduction: "Pendant que je cuisine, j'écoute la radio.", options: ["Mentre cucino, ascolto la radio.", "Ti chiamo appena arrivo.", "Durante il viaggio ho dormito."], reponse: "Mentre cucino, ascolto la radio." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« après avoir mangé »", options: ["dopo aver mangiato", "dopo di mangiare", "dopo mangiando"], reponse: "dopo aver mangiato" },
    { type: "ordre", question: "Je reste tant que tu veux.", mots: ["Resto", "finché", "vuoi."], reponses: ["Resto finché vuoi."] },
    { type: "dictee", audio: "Prima mangiamo, poi usciamo.", traduction: "D'abord on mange, puis on sort.", reponses: ["Prima mangiamo, poi usciamo."] },
  ],
});
