Cours.lecon("italien", {
  id: "c1-u05-l01",
  titre: "L'écrit formel",
  objectifs: ["Écrire un courrier formel", "Respecter les formules", "Rédiger un rapport"],
  vocabulaire: [
    { id: "it.gentile", en: "gentile", fr: "cher / chère (formel)", exemple: { en: "Gentile signora Conti,", fr: "Chère Madame Conti," } },
    { id: "it.in-merito-a", en: "in merito a", fr: "au sujet de", exemple: { en: "Le scrivo in merito alla Sua offerta.", fr: "Je vous écris au sujet de votre offre." } },
    { id: "it.in-allegato", en: "in allegato", fr: "en pièce jointe", exemple: { en: "In allegato trova il documento.", fr: "Vous trouverez le document en pièce jointe." } },
    { id: "it.in-attesa-di", en: "in attesa di", fr: "dans l'attente de", exemple: { en: "In attesa di un Suo riscontro,", fr: "Dans l'attente de votre réponse," } },
    { id: "it.cordiali-saluti", en: "cordiali saluti", fr: "cordialement", exemple: { en: "Cordiali saluti, Marta Neri", fr: "Cordialement, Marta Neri" } },
    { id: "it.la-relazione", en: "la relazione", fr: "le rapport / la relation", exemple: { en: "Ho finito la relazione annuale.", fr: "J'ai terminé le rapport annuel." } },
  ],
  grammaire: `## La lettre
| Partie | Formule |
|---|---|
| début | *Gentile dottoressa Conti**,*** (virgule) |
| motif | *Le scrivo per… / in merito a…* |
| demande | *Le sarei grato se **potesse**…* |
| pièce jointe | *In allegato…* |
| fin | *Resto a Sua disposizione.* |
| salut | *Cordiali saluti* / *Distinti saluti* |

Dans la correspondance soignée : ***Le, La, Suo*** avec majuscule.

## Le rapport
- *Dall'analisi emerge che…* — L'analyse montre que…
- *Si rileva un aumento del 5%.*
- *Alla luce di quanto esposto…* — Au vu de ce qui précède…`,
  exercices: [
    { type: "trous", question: "Le scrivo in ___ alla Sua offerta.", indice: "sujet", reponses: ["merito"] },
    { type: "paires", paires: [["gentile", "cher / chère (formel)"], ["in merito a", "au sujet de"], ["in allegato", "en pièce jointe"], ["in attesa di", "dans l'attente de"], ["cordiali saluti", "cordialement"]] },
    { type: "trous", question: "Le sarei grato se ___ (potere) rispondermi.", indice: "pouviez", reponses: ["potesse"] },
    { type: "ordre", question: "Chère Madame Conti,", mots: ["Gentile", "signora", "Conti,"], reponses: ["Gentile signora Conti,"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La formule la plus formelle :", options: ["Distinti saluti", "Un bacio", "Ciao a presto"], reponse: "Distinti saluti" },
    { type: "dictee", audio: "Le scrivo in merito alla Sua offerta.", traduction: "Je vous écris au sujet de votre offre.", reponses: ["Le scrivo in merito alla Sua offerta."] },
    { type: "traduction", sens: "fr-en", question: "Je reste à votre disposition.", reponses: ["Resto a Sua disposizione. / Rimango a Sua disposizione. / Resto a disposizione."] },
    { type: "ecoute", audio: "In allegato trova il documento.", traduction: "Vous trouverez le document en pièce jointe.", options: ["In allegato trova il documento.", "In attesa di un Suo riscontro,", "Cordiali saluti, Marta Neri"], reponse: "In allegato trova il documento." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« In allegato »", options: ["en pièce jointe", "à côté", "en allégeant"], reponse: "en pièce jointe" },
    { type: "ordre", question: "J'ai terminé le rapport annuel.", mots: ["Ho", "finito", "la", "relazione", "annuale."], reponses: ["Ho finito la relazione annuale."] },
    { type: "dictee", audio: "Cordiali saluti, Marta Neri", traduction: "Cordialement, Marta Neri", reponses: ["Cordiali saluti, Marta Neri"] },
  ],
});
