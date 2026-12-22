Cours.lecon("italien", {
  id: "a1-u05-l04",
  titre: "Volere, potere, dovere",
  objectifs: ["Exprimer vouloir, pouvoir, devoir", "Les conjuguer", "Demander une permission"],
  vocabulaire: [
    { id: "it.voglio", en: "voglio", fr: "je veux", exemple: { en: "Voglio imparare l'italiano.", fr: "Je veux apprendre l'italien." } },
    { id: "it.posso", en: "posso", fr: "je peux", exemple: { en: "Posso entrare?", fr: "Je peux entrer ?" } },
    { id: "it.devo", en: "devo", fr: "je dois", exemple: { en: "Devo andare a casa.", fr: "Je dois rentrer à la maison." } },
    { id: "it.sapere", en: "sapere", fr: "savoir", exemple: { en: "Sai nuotare?", fr: "Tu sais nager ?" } },
    { id: "it.aiutare", en: "aiutare", fr: "aider", exemple: { en: "Puoi aiutarmi, per favore?", fr: "Peux-tu m'aider, s'il te plaît ?" } },
    { id: "it.subito", en: "subito", fr: "tout de suite", exemple: { en: "Dobbiamo partire subito.", fr: "Nous devons partir tout de suite." } },
  ],
  grammaire: `## Les trois modaux + infinitif
| | volere | potere | dovere |
|---|---|---|---|
| io | *voglio* | *posso* | *devo* |
| tu | *vuoi* | *puoi* | *devi* |
| lui, lei | *vuole* | *può* | *deve* |
| noi | *vogliamo* | *possiamo* | *dobbiamo* |
| voi | *volete* | *potete* | *dovete* |
| loro | *vogliono* | *possono* | *devono* |

## Savoir faire
***So** nuotare* (je sais, j'ai appris) — *Non **posso** nuotare oggi* (je ne peux pas, empêchement).

*sapere : so, sai, sa, sappiamo, sapete, sanno*`,
  exercices: [
    { type: "trous", question: "Noi ___ (potere) venire.", indice: "pouvons", reponses: ["possiamo"] },
    { type: "paires", paires: [["voglio", "je veux"], ["posso", "je peux"], ["devo", "je dois"], ["sapere", "savoir"], ["aiutare", "aider"]] },
    { type: "trous", question: "Lei ___ (volere) un gelato.", indice: "veut", reponses: ["vuole"] },
    { type: "ordre", question: "Je veux apprendre l'italien.", mots: ["Voglio", "imparare", "l'italiano."], reponses: ["Voglio imparare l'italiano."] },
    { type: "trous", question: "Io ___ (dovere) studiare.", indice: "dois", reponses: ["devo"] },
    { type: "dictee", audio: "Devo andare a casa.", traduction: "Je dois rentrer à la maison.", reponses: ["Devo andare a casa."] },
    { type: "traduction", sens: "fr-en", question: "Je peux entrer ?", reponses: ["Posso entrare?"] },
    { type: "ecoute", audio: "Puoi aiutarmi, per favore?", traduction: "Peux-tu m'aider, s'il te plaît ?", options: ["Puoi aiutarmi, per favore?", "Dobbiamo partire subito.", "Posso entrare?"], reponse: "Puoi aiutarmi, per favore?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je sais nager. »", options: ["So nuotare.", "Sono nuotare.", "Conosco nuotare."], reponse: "So nuotare." },
    { type: "ordre", question: "Je peux entrer ?", mots: ["Posso", "entrare?"], reponses: ["Posso entrare?"] },
    { type: "dictee", audio: "Dobbiamo partire subito.", traduction: "Nous devons partir tout de suite.", reponses: ["Dobbiamo partire subito."] },
  ],
});
