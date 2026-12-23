Cours.lecon("italien", {
  id: "a2-u06-l03",
  titre: "Ci credo, ci tengo : les verbes avec ci",
  objectifs: ["Utiliser ci au passé", "Distinguer metterci et volerci", "Retenir les verbes avec ci"],
  vocabulaire: [
    { id: "it.ci-sono-stato", en: "ci sono stato", fr: "j'y suis allé", exemple: { en: "Ci sono stato due volte.", fr: "J'y suis allé deux fois." } },
    { id: "it.ci-credo", en: "ci credo", fr: "j'y crois / je veux bien le croire", exemple: { en: "Non ci credo!", fr: "Je n'y crois pas !" } },
    { id: "it.ci-tengo", en: "ci tengo", fr: "j'y tiens", exemple: { en: "Ci tengo molto.", fr: "J'y tiens beaucoup." } },
    { id: "it.metterci", en: "metterci", fr: "mettre (du temps)", exemple: { en: "Ci metto un'ora.", fr: "Je mets une heure." } },
    { id: "it.non-ci-vedo", en: "non ci vedo", fr: "je n'y vois rien", exemple: { en: "Accendi la luce, non ci vedo!", fr: "Allume la lumière, je n'y vois rien !" } },
    { id: "it.contarci", en: "contarci", fr: "y compter", exemple: { en: "Vieni sabato? Ci conto!", fr: "Tu viens samedi ? J'y compte !" } },
  ],
  grammaire: `## Ci dans les verbes
| Verbe | Sens |
|---|---|
| *esserci* | y avoir |
| *metterci* | mettre du temps (quelqu'un) |
| *volerci* | falloir du temps (en général) |
| *crederci* | y croire |
| *tenerci* | y tenir |
| *contarci* | y compter |
| *vederci, sentirci* | y voir, entendre |

## Metterci ou volerci ?
- *Quanto **ci metti**? — **Ci metto** un'ora.* (moi)
- *Quanto **ci vuole**? — **Ci vuole** un'ora, **ci vogliono** due ore.* (en général)

## Au passé
- *Sei mai stato a Venezia? — Sì, **ci** sono stato.*
- ***Ci** ho messo un'ora.* — ***Ci** è voluta un'ora.*

*Ho pensato **a te**.* mais *a questo* → ***Ci** ho pensato.*`,
  exercices: [
    { type: "trous", question: "Non ___ credo!", indice: "y", reponses: ["ci"] },
    { type: "paires", paires: [["ci sono stato", "j'y suis allé"], ["ci credo", "j'y crois / je veux bien le croire"], ["ci tengo", "j'y tiens"], ["metterci", "mettre (du temps)"], ["non ci vedo", "je n'y vois rien"]] },
    { type: "trous", question: "Io ci ___ un'ora. (mettre)", indice: "mets", reponses: ["metto"] },
    { type: "ordre", question: "J'y suis allé deux fois.", mots: ["Ci", "sono", "stato", "due", "volte."], reponses: ["Ci sono stato due volte."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il faut deux heures. »", options: ["Ci vogliono due ore.", "Ci vuole due ore.", "Bisogna due ore."], reponse: "Ci vogliono due ore." },
    { type: "dictee", audio: "Non ci credo!", traduction: "Je n'y crois pas !", reponses: ["Non ci credo!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'y suis allé deux fois. »", options: ["Ci sono stato due volte.", "Ci ho stato due volte.", "Ne sono stato due volte."], reponse: "Ci sono stato due volte." },
    { type: "ecoute", audio: "Ci tengo molto.", traduction: "J'y tiens beaucoup.", options: ["Ci tengo molto.", "Ci metto un'ora.", "Accendi la luce, non ci vedo!"], reponse: "Ci tengo molto." },
    { type: "traduction", sens: "fr-en", question: "J'y tiens beaucoup.", reponses: ["Ci tengo molto."] },
    { type: "ordre", question: "Tu viens samedi ? J'y compte !", mots: ["Vieni", "sabato?", "Ci", "conto!"], reponses: ["Vieni sabato? Ci conto!"] },
    { type: "dictee", audio: "Accendi la luce, non ci vedo!", traduction: "Allume la lumière, je n'y vois rien !", reponses: ["Accendi la luce, non ci vedo!"] },
  ],
});
