Cours.lecon("italien", {
  id: "c1-u04-l01",
  titre: "Expressions et proverbes",
  objectifs: ["Comprendre les expressions", "Retenir des proverbes", "Les placer à propos"],
  vocabulaire: [
    { id: "it.avere-le-mani-bucate", en: "avere le mani bucate", fr: "jeter l'argent par les fenêtres", exemple: { en: "Mio figlio ha le mani bucate.", fr: "Mon fils est un panier percé." } },
    { id: "it.acqua-in-bocca", en: "acqua in bocca", fr: "motus et bouche cousue", exemple: { en: "Acqua in bocca, mi raccomando!", fr: "Motus, je compte sur toi !" } },
    { id: "it.costare-un-occhio-della-testa", en: "costare un occhio della testa", fr: "coûter les yeux de la tête", exemple: { en: "Costa un occhio della testa.", fr: "Ça coûte les yeux de la tête." } },
    { id: "it.prendere-in-giro", en: "prendere in giro", fr: "se moquer de", exemple: { en: "Mi stai prendendo in giro?", fr: "Tu te moques de moi ?" } },
    { id: "it.non-vedere-l-ora", en: "non vedere l'ora", fr: "avoir hâte", exemple: { en: "Non vedo l'ora di partire.", fr: "J'ai hâte de partir." } },
    { id: "it.essere-al-verde", en: "essere al verde", fr: "être fauché", exemple: { en: "Questo mese sono al verde.", fr: "Ce mois-ci, je suis fauché." } },
  ],
  grammaire: `## Expressions
| Italien | Français |
|---|---|
| *avere un diavolo per capello* | être d'une humeur massacrante |
| *fare il ponte* | faire le pont |
| *cadere dalle nuvole* | tomber des nues |
| *piove sul bagnato* | un malheur n'arrive jamais seul |
| *non avere peli sulla lingua* | ne pas mâcher ses mots |

## Proverbes
- *Chi dorme non piglia pesci.* — L'avenir appartient à ceux qui se lèvent tôt.
- *Tra il dire e il fare c'è di mezzo il mare.* — Entre dire et faire, il y a un monde.
- *Chi va piano va sano e va lontano.* — Qui veut voyager loin ménage sa monture.
- *Meglio tardi che mai.* — Mieux vaut tard que jamais.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Sono al verde. »", options: ["Je suis fauché.", "Je suis écolo.", "Je suis à la campagne."], reponse: "Je suis fauché." },
    { type: "paires", paires: [["avere le mani bucate", "jeter l'argent par les fenêtres"], ["acqua in bocca", "motus et bouche cousue"], ["costare un occhio della testa", "coûter les yeux de la tête"], ["prendere in giro", "se moquer de"], ["non vedere l'ora", "avoir hâte"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Non vedo l'ora! »", options: ["J'ai hâte !", "Je ne vois pas l'heure !", "Je suis en retard !"], reponse: "J'ai hâte !" },
    { type: "ordre", question: "Mon fils est un panier percé.", mots: ["Mio", "figlio", "ha", "le", "mani", "bucate."], reponses: ["Mio figlio ha le mani bucate."] },
    { type: "trous", question: "Meglio ___ che mai.", indice: "tard", reponses: ["tardi"] },
    { type: "dictee", audio: "Acqua in bocca, mi raccomando!", traduction: "Motus, je compte sur toi !", reponses: ["Acqua in bocca, mi raccomando!"] },
    { type: "trous", question: "Chi va ___ va sano e va lontano.", indice: "lentement", reponses: ["piano"] },
    { type: "ecoute", audio: "Costa un occhio della testa.", traduction: "Ça coûte les yeux de la tête.", options: ["Costa un occhio della testa.", "Mi stai prendendo in giro?", "Non vedo l'ora di partire."], reponse: "Costa un occhio della testa." },
    { type: "traduction", sens: "fr-en", question: "Tu te moques de moi ?", reponses: ["Mi stai prendendo in giro? / Mi prendi in giro?"] },
    { type: "ordre", question: "Ce mois-ci, je suis fauché.", mots: ["Questo", "mese", "sono", "al", "verde."], reponses: ["Questo mese sono al verde."] },
    { type: "dictee", audio: "Non vedo l'ora di partire.", traduction: "J'ai hâte de partir.", reponses: ["Non vedo l'ora di partire."] },
  ],
});
