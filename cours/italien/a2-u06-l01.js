Cours.lecon("italien", {
  id: "a2-u06-l01",
  titre: "Ne ho due, ci vado",
  objectifs: ["Utiliser ne avec une quantité", "Utiliser ci dans ses expressions", "Accorder au passé avec ne"],
  vocabulaire: [
    { id: "it.ne-ho-due", en: "ne ho due", fr: "j'en ai deux", exemple: { en: "Fratelli? Ne ho due.", fr: "Des frères ? J'en ai deux." } },
    { id: "it.ci-sono-stato", en: "ci sono stato", fr: "j'y suis allé", exemple: { en: "Ci sono stato due volte.", fr: "J'y suis allé deux fois." } },
    { id: "it.averne-bisogno", en: "averne bisogno", fr: "en avoir besoin", exemple: { en: "Prendilo, ne ho bisogno domani.", fr: "Prends-le, j'en ai besoin demain." } },
    { id: "it.ci-credo", en: "ci credo", fr: "j'y crois / je veux bien le croire", exemple: { en: "Non ci credo!", fr: "Je n'y crois pas !" } },
    { id: "it.ci-tengo", en: "ci tengo", fr: "j'y tiens", exemple: { en: "Ci tengo molto.", fr: "J'y tiens beaucoup." } },
    { id: "it.metterci", en: "metterci", fr: "mettre (du temps)", exemple: { en: "Ci metto un'ora.", fr: "Je mets une heure." } },
  ],
  grammaire: `## Ne au passé : accord avec la quantité
- *Quante pizze hai mangiato? — **Ne** ho mangiat**e** due.*
- *Ne ho mangiat**a** una.*

Le français ne fait pas cet accord.

## Ci dans les verbes
| Verbe | Sens |
|---|---|
| *esserci* | y avoir |
| *metterci* | mettre du temps (quelqu'un) |
| *volerci* | falloir du temps (en général) |
| *crederci* | y croire |
| *tenerci* | y tenir |

*Ci metto un'ora.* (moi) — *Ci vuole un'ora.* (en général)`,
  exercices: [
    { type: "trous", question: "Caffè? ___ ho bevuti tre.", indice: "en", reponses: ["Ne"] },
    { type: "paires", paires: [["ne ho due", "j'en ai deux"], ["ci sono stato", "j'y suis allé"], ["averne bisogno", "en avoir besoin"], ["ci credo", "j'y crois / je veux bien le croire"], ["ci tengo", "j'y tiens"]] },
    { type: "trous", question: "Non ___ credo!", indice: "y", reponses: ["ci"] },
    { type: "ordre", question: "Des frères ? J'en ai deux.", mots: ["Fratelli?", "Ne", "ho", "due."], reponses: ["Fratelli? Ne ho due."] },
    { type: "traduction", sens: "fr-en", question: "J'en ai besoin.", reponses: ["Ne ho bisogno."] },
    { type: "dictee", audio: "Ci sono stato due volte.", traduction: "J'y suis allé deux fois.", reponses: ["Ci sono stato due volte."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quante mele? » —", options: ["Ne ho comprate quattro.", "Ne ho comprato quattro.", "Ci ho comprate quattro."], reponse: "Ne ho comprate quattro." },
    { type: "ecoute", audio: "Prendilo, ne ho bisogno domani.", traduction: "Prends-le, j'en ai besoin demain.", options: ["Prendilo, ne ho bisogno domani.", "Non ci credo!", "Ci tengo molto."], reponse: "Prendilo, ne ho bisogno domani." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il faut deux heures. »", options: ["Ci vogliono due ore.", "Ci vuole due ore.", "Bisogna due ore."], reponse: "Ci vogliono due ore." },
    { type: "ordre", question: "Je mets une heure.", mots: ["Ci", "metto", "un'ora."], reponses: ["Ci metto un'ora."] },
    { type: "dictee", audio: "Ci tengo molto.", traduction: "J'y tiens beaucoup.", reponses: ["Ci tengo molto."] },
  ],
});
