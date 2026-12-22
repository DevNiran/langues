Cours.lecon("italien", {
  id: "b1-u06-l01",
  titre: "Si mangia bene",
  objectifs: ["Dire « on » avec si", "Accorder le verbe", "Combiner avec un réfléchi"],
  vocabulaire: [
    { id: "it.si-mangia", en: "si mangia", fr: "on mange", exemple: { en: "Qui si mangia bene.", fr: "Ici, on mange bien." } },
    { id: "it.si-vendono", en: "si vendono", fr: "on vend (+ pluriel)", exemple: { en: "Qui si vendono libri usati.", fr: "Ici, on vend des livres d'occasion." } },
    { id: "it.si-puo", en: "si può", fr: "on peut", exemple: { en: "Si può fumare qui?", fr: "On peut fumer ici ?" } },
    { id: "it.si-dice", en: "si dice", fr: "on dit", exemple: { en: "Come si dice in francese?", fr: "Comment dit-on en français ?" } },
    { id: "it.ci-si-abitua", en: "ci si abitua", fr: "on s'habitue", exemple: { en: "Ci si abitua a tutto.", fr: "On s'habitue à tout." } },
    { id: "it.vietato", en: "vietato", fr: "interdit", exemple: { en: "È vietato entrare.", fr: "Il est interdit d'entrer." } },
  ],
  grammaire: `## Si + verbe accordé
- *Si parl**a** italiano.* (une langue)
- *Si parl**ano** tre lingue.* (plusieurs)

## On est + adjectif au pluriel
*Quando si è **giovani**…* — Quand on est jeune… : verbe au singulier, adjectif au **pluriel**.

## Si + si = ci si
*alzarsi* → ***Ci si** alza presto.* — On se lève tôt.

## « On » = nous
Le français parlé « on va au ciné » se dit avec **noi** : *Andiamo al cinema.* En Toscane, on entend *si va*.`,
  exercices: [
    { type: "trous", question: "Qui ___ parla francese.", indice: "on", reponses: ["si"] },
    { type: "paires", paires: [["si mangia", "on mange"], ["si vendono", "on vend (+ pluriel)"], ["si può", "on peut"], ["si dice", "on dit"], ["ci si abitua", "on s'habitue"]] },
    { type: "trous", question: "Si ___ (vendere) case.", indice: "vend (pluriel)", reponses: ["vendono"] },
    { type: "ordre", question: "Ici, on mange bien.", mots: ["Qui", "si", "mangia", "bene."], reponses: ["Qui si mangia bene."] },
    { type: "traduction", sens: "fr-en", question: "On mange bien ici.", reponses: ["Qui si mangia bene. / Si mangia bene qui."] },
    { type: "dictee", audio: "Qui si vendono libri usati.", traduction: "Ici, on vend des livres d'occasion.", reponses: ["Qui si vendono libri usati."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« On se lève tôt. »", options: ["Ci si alza presto.", "Si si alza presto.", "Si alza ci presto."], reponse: "Ci si alza presto." },
    { type: "ecoute", audio: "Si può fumare qui?", traduction: "On peut fumer ici ?", options: ["Si può fumare qui?", "Come si dice in francese?", "Ci si abitua a tutto."], reponse: "Si può fumare qui?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quand on est jeune »", options: ["Quando si è giovani", "Quando si è giovane uno", "Quando si sono giovani"], reponse: "Quando si è giovani" },
    { type: "ordre", question: "Il est interdit d'entrer.", mots: ["È", "vietato", "entrare."], reponses: ["È vietato entrare."] },
    { type: "dictee", audio: "Ci si abitua a tutto.", traduction: "On s'habitue à tout.", reponses: ["Ci si abitua a tutto."] },
  ],
});
