Cours.lecon("italien", {
  id: "a1-u09-l04",
  titre: "Del pane, dell'acqua : du, de la, des",
  objectifs: ["Dire une quantité vague", "Former di + article", "Savoir quand s'en passer"],
  vocabulaire: [
    { id: "it.del-pane", en: "del pane", fr: "du pain", exemple: { en: "Vorrei del pane, per favore.", fr: "Je voudrais du pain, s'il vous plaît." } },
    { id: "it.della-frutta", en: "della frutta", fr: "des fruits", note: "« La frutta » est singulier en italien.", exemple: { en: "Compro della frutta al mercato.", fr: "J'achète des fruits au marché." } },
    { id: "it.dei-pomodori", en: "dei pomodori", fr: "des tomates", exemple: { en: "Prendo dei pomodori maturi.", fr: "Je prends des tomates mûres." } },
    { id: "it.dell-acqua", en: "dell'acqua", fr: "de l'eau", exemple: { en: "Mi porta dell'acqua, per favore?", fr: "Vous m'apportez de l'eau, s'il vous plaît ?" } },
    { id: "it.un-po-di", en: "un po' di", fr: "un peu de", exemple: { en: "C'è ancora un po' di formaggio.", fr: "Il y a encore un peu de fromage." } },
    { id: "it.qualche", en: "qualche", fr: "quelques", note: "Toujours suivi du singulier !", exemple: { en: "Ho qualche amico a Roma.", fr: "J'ai quelques amis à Rome." } },
  ],
  grammaire: `## Di + article
| | Singulier | Pluriel |
|---|---|---|
| masculin | *del pane, dello zucchero* | *dei libri, degli amici* |
| féminin | *della pasta* | *delle mele* |
| voyelle | *dell'olio* | |

## Contrairement au français, il est facultatif
*Compro **pane** e **latte**.* = *Compro **del** pane e **del** latte.*

À la forme négative, **rien** : *Non ho **soldi**.* — Je n'ai pas **d'**argent.

## Quelques
| | | |
|---|---|---|
| *qualche* + **singulier** | *qualche giorno* | quelques jours |
| *alcuni, alcune* + pluriel | *alcuni giorni* | quelques jours |`,
  exercices: [
    { type: "trous", question: "Vorrei ___ pane.", indice: "du", reponses: ["del"] },
    { type: "paires", paires: [["del pane", "du pain"], ["della frutta", "des fruits"], ["dei pomodori", "des tomates"], ["dell'acqua", "de l'eau"], ["un po' di", "un peu de"]] },
    { type: "trous", question: "Prendo ___ mele.", indice: "des", reponses: ["delle"] },
    { type: "ordre", question: "Je voudrais du pain, s'il vous plaît.", mots: ["Vorrei", "del", "pane,", "per", "favore."], reponses: ["Vorrei del pane, per favore."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« quelques jours »", options: ["qualche giorno", "qualche giorni", "alcuni giorno"], reponse: "qualche giorno" },
    { type: "dictee", audio: "Compro della frutta al mercato.", traduction: "J'achète des fruits au marché.", reponses: ["Compro della frutta al mercato."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai pas d'argent. »", options: ["Non ho soldi.", "Non ho di soldi.", "Non ho dei soldi no."], reponse: "Non ho soldi." },
    { type: "ecoute", audio: "Prendo dei pomodori maturi.", traduction: "Je prends des tomates mûres.", options: ["Prendo dei pomodori maturi.", "Mi porta dell'acqua, per favore?", "C'è ancora un po' di formaggio."], reponse: "Prendo dei pomodori maturi." },
    { type: "traduction", sens: "fr-en", question: "Je voudrais de l'eau.", reponses: ["Vorrei dell'acqua. / Vorrei acqua. / Vorrei un po' d'acqua."] },
    { type: "ordre", question: "J'ai quelques amis à Rome.", mots: ["Ho", "qualche", "amico", "a", "Roma."], reponses: ["Ho qualche amico a Roma."] },
    { type: "dictee", audio: "C'è ancora un po' di formaggio.", traduction: "Il y a encore un peu de fromage.", reponses: ["C'è ancora un po' di formaggio."] },
  ],
});
