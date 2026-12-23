Cours.lecon("italien", {
  id: "a2-u10-l01",
  titre: "Da, per, fa : la durée",
  objectifs: ["Dire depuis quand", "Dire pendant combien de temps", "Dire il y a"],
  vocabulaire: [
    { id: "it.da-due-anni", en: "da due anni", fr: "depuis deux ans", exemple: { en: "Abito qui da due anni.", fr: "J'habite ici depuis deux ans." } },
    { id: "it.due-anni-fa", en: "due anni fa", fr: "il y a deux ans", note: "Fa se place après la durée.", exemple: { en: "Sono arrivato due anni fa.", fr: "Je suis arrivé il y a deux ans." } },
    { id: "it.per-due-ore", en: "per due ore", fr: "pendant deux heures", exemple: { en: "Ho studiato per due ore.", fr: "J'ai étudié pendant deux heures." } },
    { id: "it.da-quanto-tempo", en: "da quanto tempo", fr: "depuis combien de temps", exemple: { en: "Da quanto tempo studi l'italiano?", fr: "Depuis combien de temps étudies-tu l'italien ?" } },
    { id: "it.tra-un-ora", en: "tra un'ora", fr: "dans une heure", note: "= fra un'ora", exemple: { en: "Il treno parte tra un'ora.", fr: "Le train part dans une heure." } },
    { id: "it.metterci", en: "metterci", fr: "mettre (du temps)", exemple: { en: "Quanto tempo ci metti?", fr: "Combien de temps mets-tu ?" } },
  ],
  grammaire: `## Quatre petits mots
| Mot | Sens | Temps du verbe |
|---|---|---|
| ***da*** + durée | depuis | **présent** : *Lavoro qui **da** un anno.* |
| durée + ***fa*** | il y a | passé : *Sono partito un anno **fa**.* |
| ***per*** + durée | pendant | passé : *Ho vissuto a Roma **per** un anno.* |
| ***tra / fra*** + durée | dans | présent ou futur : *Torno **tra** un'ora.* |

## Da : aussi un point de départ
*da lunedì* (depuis lundi), *dal 2020* (depuis 2020), *da quando* (depuis que)

## Il y a : deux traductions
- *C'**è** un treno.* — Il y a un train.
- *un'ora **fa*** — il y a une heure

## Ci vuole ou ci metto ?
- ***Ci vuole** un'ora.* / ***Ci vogliono** due ore.* — Il faut une heure, deux heures.
- ***Ci metto** un'ora.* — Je mets une heure.`,
  exercices: [
    { type: "trous", question: "Abito qui ___ due anni.", indice: "depuis", reponses: ["da"] },
    { type: "paires", paires: [["da due anni", "depuis deux ans"], ["due anni fa", "il y a deux ans"], ["per due ore", "pendant deux heures"], ["da quanto tempo", "depuis combien de temps"], ["tra un'ora", "dans une heure"]] },
    { type: "trous", question: "Sono arrivato due anni ___.", indice: "il y a", reponses: ["fa"] },
    { type: "ordre", question: "J'habite ici depuis deux ans.", mots: ["Abito", "qui", "da", "due", "anni."], reponses: ["Abito qui da due anni."] },
    { type: "trous", question: "Il treno parte ___ un'ora.", indice: "dans", reponses: ["tra / fra"] },
    { type: "dictee", audio: "Sono arrivato due anni fa.", traduction: "Je suis arrivé il y a deux ans.", reponses: ["Sono arrivato due anni fa."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'étudie depuis un an. »", options: ["Studio da un anno.", "Ho studiato da un anno.", "Studio per un anno fa."], reponse: "Studio da un anno." },
    { type: "ecoute", audio: "Ho studiato per due ore.", traduction: "J'ai étudié pendant deux heures.", options: ["Ho studiato per due ore.", "Da quanto tempo studi l'italiano?", "Il treno parte tra un'ora."], reponse: "Ho studiato per due ore." },
    { type: "traduction", sens: "fr-en", question: "Depuis combien de temps étudies-tu l'italien ?", reponses: ["Da quanto tempo studi l'italiano? / Da quanto tempo studi italiano?"] },
    { type: "ordre", question: "Combien de temps mets-tu ?", mots: ["Quanto", "tempo", "ci", "metti?"], reponses: ["Quanto tempo ci metti?"] },
    { type: "dictee", audio: "Il treno parte tra un'ora.", traduction: "Le train part dans une heure.", reponses: ["Il treno parte tra un'ora."] },
  ],
});
