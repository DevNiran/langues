Cours.lecon("italien", {
  id: "c1-u04-l01",
  titre: "Les expressions imagées",
  objectifs: ["Comprendre les expressions courantes", "Les conjuguer", "Les placer à propos"],
  vocabulaire: [
    { id: "it.avere-le-mani-bucate", en: "avere le mani bucate", fr: "jeter l'argent par les fenêtres", exemple: { en: "Mio figlio ha le mani bucate.", fr: "Mon fils est un panier percé." } },
    { id: "it.acqua-in-bocca", en: "acqua in bocca", fr: "motus et bouche cousue", exemple: { en: "Acqua in bocca, mi raccomando!", fr: "Motus, je compte sur toi !" } },
    { id: "it.costare-un-occhio-della-testa", en: "costare un occhio della testa", fr: "coûter les yeux de la tête", exemple: { en: "Costa un occhio della testa.", fr: "Ça coûte les yeux de la tête." } },
    { id: "it.prendere-in-giro", en: "prendere in giro", fr: "se moquer de", exemple: { en: "Mi stai prendendo in giro?", fr: "Tu te moques de moi ?" } },
    { id: "it.non-vedere-l-ora", en: "non vedere l'ora", fr: "avoir hâte", exemple: { en: "Non vedo l'ora di partire.", fr: "J'ai hâte de partir." } },
    { id: "it.essere-al-verde", en: "essere al verde", fr: "être fauché", exemple: { en: "Questo mese sono al verde.", fr: "Ce mois-ci, je suis fauché." } },
  ],
  grammaire: `## À retenir
| Italien | Français |
|---|---|
| *avere un diavolo per capello* | être d'une humeur massacrante |
| *cadere dalle nuvole* | tomber des nues |
| *non avere peli sulla lingua* | ne pas mâcher ses mots |
| *essere in gamba* | être doué, quelqu'un de bien |
| *dare buca* | poser un lapin |
| *rompere le scatole* | casser les pieds |
| *in un batter d'occhio* | en un clin d'œil |

## À table !
| | |
|---|---|
| *essere buono come il pane* | avoir un cœur d'or |
| *cercare il pelo nell'uovo* | chercher la petite bête |
| *tutto fa brodo* | tout est bon à prendre |
| *non è pane per i miei denti* | ce n'est pas de mon niveau |

## On les conjugue
*Mi **hai dato** buca!* — *Non **vedevamo** l'ora **di** arrivare.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Sono al verde. »", options: ["Je suis fauché.", "Je suis écolo.", "Je suis à la campagne."], reponse: "Je suis fauché." },
    { type: "paires", paires: [["avere le mani bucate", "jeter l'argent par les fenêtres"], ["acqua in bocca", "motus et bouche cousue"], ["costare un occhio della testa", "coûter les yeux de la tête"], ["prendere in giro", "se moquer de"], ["non vedere l'ora", "avoir hâte"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Non vedo l'ora! »", options: ["J'ai hâte !", "Je ne vois pas l'heure !", "Je suis en retard !"], reponse: "J'ai hâte !" },
    { type: "ordre", question: "Mon fils est un panier percé.", mots: ["Mio", "figlio", "ha", "le", "mani", "bucate."], reponses: ["Mio figlio ha le mani bucate."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« cercare il pelo nell'uovo »", options: ["chercher la petite bête", "cuisiner avec soin", "perdre ses cheveux"], reponse: "chercher la petite bête" },
    { type: "dictee", audio: "Acqua in bocca, mi raccomando!", traduction: "Motus, je compte sur toi !", reponses: ["Acqua in bocca, mi raccomando!"] },
    { type: "trous", question: "Costa un ___ della testa.", indice: "(très cher)", reponses: ["occhio"] },
    { type: "ecoute", audio: "Costa un occhio della testa.", traduction: "Ça coûte les yeux de la tête.", options: ["Costa un occhio della testa.", "Mi stai prendendo in giro?", "Non vedo l'ora di partire."], reponse: "Costa un occhio della testa." },
    { type: "traduction", sens: "fr-en", question: "Tu te moques de moi ?", reponses: ["Mi stai prendendo in giro? / Mi prendi in giro?"] },
    { type: "ordre", question: "Ce mois-ci, je suis fauché.", mots: ["Questo", "mese", "sono", "al", "verde."], reponses: ["Questo mese sono al verde."] },
    { type: "dictee", audio: "Non vedo l'ora di partire.", traduction: "J'ai hâte de partir.", reponses: ["Non vedo l'ora di partire."] },
  ],
});
