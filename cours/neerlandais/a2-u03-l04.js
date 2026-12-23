Cours.lecon("neerlandais", {
  id: "a2-u03-l04",
  titre: "Weet je waar ze woont?",
  objectifs: ["Poser une question indirecte", "Distinguer weten, kennen, kunnen", "Demander poliment"],
  vocabulaire: [
    { id: "nl.weten", en: "weten", fr: "savoir", exemple: { en: "Weet je waar ze woont?", fr: "Sais-tu où elle habite ?" } },
    { id: "nl.kennen", en: "kennen", fr: "connaître", exemple: { en: "Ik ken deze stad goed.", fr: "Je connais bien cette ville." } },
    { id: "nl.weet-u", en: "weet u", fr: "savez-vous", exemple: { en: "Weet u hoe laat het is?", fr: "Savez-vous quelle heure il est ?" } },
    { id: "nl.begrijpen", en: "begrijpen", fr: "comprendre", exemple: { en: "Ik begrijp niet waarom hij lacht.", fr: "Je ne comprends pas pourquoi il rit." } },
    { id: "nl.zich-afvragen", en: "zich afvragen", fr: "se demander", exemple: { en: "Ik vraag me af wat ze doet.", fr: "Je me demande ce qu'elle fait." } },
    { id: "nl.hoelang", en: "hoelang", fr: "combien de temps", exemple: { en: "Weet je hoelang het duurt?", fr: "Sais-tu combien de temps ça dure ?" } },
  ],
  grammaire: `## Question indirecte : verbe à la fin
| Directe | Indirecte |
|---|---|
| *Waar **woont** ze?* | *Weet je **waar** ze **woont**?* |
| *Hoe laat **is** het?* | *Weet u **hoe laat** het **is**?* |
| *Wat **doet** hij?* | *Ik vraag me af **wat** hij **doet**.* |

C'est aussi **plus poli** qu'une question directe.

## Savoir ou connaître
| Verbe | Sens | Exemple |
|---|---|---|
| ***weten*** | savoir un fait | *Ik **weet** het.* |
| ***kennen*** | connaître | *Ik **ken** Tim.* |
| ***kunnen*** | savoir faire | *Ik **kan** zwemmen.* |

## Je ne sais pas
*Ik weet **het** niet.* : le petit *het* est obligatoire.`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Sais-tu où elle habite ?", reponses: ["Weet je waar ze woont? / Weet jij waar zij woont? / Weet je waar zij woont?"] },
    { type: "paires", paires: [["weten", "savoir"], ["kennen", "connaître"], ["weet u", "savez-vous"], ["begrijpen", "comprendre"], ["zich afvragen", "se demander"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je connais Tim. »", options: ["Ik ken Tim.", "Ik weet Tim.", "Ik kan Tim."], reponse: "Ik ken Tim." },
    { type: "ordre", question: "Sais-tu où elle habite ?", mots: ["Weet", "je", "waar", "ze", "woont?"], reponses: ["Weet je waar ze woont?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Weet je wanneer… »", options: ["de trein komt", "komt de trein", "de komt trein"], reponse: "de trein komt" },
    { type: "dictee", audio: "Ik ken deze stad goed.", traduction: "Je connais bien cette ville.", reponses: ["Ik ken deze stad goed."] },
    { type: "trous", question: "Ik weet ___ niet.", indice: "(petit mot)", reponses: ["het"] },
    { type: "ecoute", audio: "Weet u hoe laat het is?", traduction: "Savez-vous quelle heure il est ?", options: ["Weet u hoe laat het is?", "Ik begrijp niet waarom hij lacht.", "Ik vraag me af wat ze doet."], reponse: "Weet u hoe laat het is?" },
    { type: "trous", question: "Ik ___ zwemmen. (savoir faire)", indice: "sais", reponses: ["kan"] },
    { type: "ordre", question: "Sais-tu combien de temps ça dure ?", mots: ["Weet", "je", "hoelang", "het", "duurt?"], reponses: ["Weet je hoelang het duurt?"] },
    { type: "dictee", audio: "Ik vraag me af wat ze doet.", traduction: "Je me demande ce qu'elle fait.", reponses: ["Ik vraag me af wat ze doet."] },
  ],
});
