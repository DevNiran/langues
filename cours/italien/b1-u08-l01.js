Cours.lecon("italien", {
  id: "b1-u08-l01",
  titre: "L'italien de tous les jours",
  objectifs: ["Réagir comme un Italien", "Comprendre les petits mots", "Doser le familier"],
  vocabulaire: [
    { id: "it.dai", en: "dai", fr: "allez ! / arrête !", exemple: { en: "Dai, vieni con noi!", fr: "Allez, viens avec nous !" } },
    { id: "it.boh", en: "boh", fr: "aucune idée", exemple: { en: "Boh, non lo so.", fr: "Aucune idée, je ne sais pas." } },
    { id: "it.figurati", en: "figurati", fr: "de rien / penses-tu", exemple: { en: "Grazie mille! Figurati!", fr: "Merci mille fois ! De rien !" } },
    { id: "it.che-figata", en: "che figata", fr: "c'est trop cool (familier)", exemple: { en: "Che figata questa moto!", fr: "Trop cool, cette moto !" } },
    { id: "it.in-bocca-al-lupo", en: "in bocca al lupo", fr: "bonne chance", note: "On répond : crepi!", exemple: { en: "In bocca al lupo per l'esame!", fr: "Bonne chance pour l'examen !" } },
    { id: "it.mica", en: "mica", fr: "pas du tout / pas (oral)", exemple: { en: "Non è mica facile.", fr: "Ce n'est pas facile du tout." } },
  ],
  grammaire: `## Les petits mots magiques
| Mot | Usage |
|---|---|
| *allora* | alors, bon |
| *cioè* | c'est-à-dire |
| *insomma* | bref ; bof |
| *magari!* | si seulement ! |
| *meno male* | heureusement |
| *mamma mia!* | oh là là ! |
| *ecco* | voilà |

## Magari a deux vies
- *Magari vengo.* — Je viendrai peut-être.
- *Vieni? — **Magari!*** — J'aimerais bien !

## Exclamations
*Che bello! Che peccato!* (dommage) *Che schifo!* (beurk) *Che palle!* (quelle barbe, vulgaire)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Boh. »", options: ["Je n'en sais rien.", "Bonjour.", "C'est bon."], reponse: "Je n'en sais rien." },
    { type: "paires", paires: [["dai", "allez ! / arrête !"], ["boh", "aucune idée"], ["figurati", "de rien / penses-tu"], ["che figata", "c'est trop cool (familier)"], ["in bocca al lupo", "bonne chance"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On répond à « In bocca al lupo! »", options: ["Crepi!", "Grazie lupo!", "Prego!"], reponse: "Crepi!" },
    { type: "ordre", question: "Allez, viens avec nous !", mots: ["Dai,", "vieni", "con", "noi!"], reponses: ["Dai, vieni con noi!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Meno male! »", options: ["Heureusement !", "Moins mal !", "Dommage !"], reponse: "Heureusement !" },
    { type: "dictee", audio: "Boh, non lo so.", traduction: "Aucune idée, je ne sais pas.", reponses: ["Boh, non lo so."] },
    { type: "trous", question: "Che ___! (dommage)", indice: "dommage", reponses: ["peccato"] },
    { type: "ecoute", audio: "Grazie mille! Figurati!", traduction: "Merci mille fois ! De rien !", options: ["Grazie mille! Figurati!", "Che figata questa moto!", "In bocca al lupo per l'esame!"], reponse: "Grazie mille! Figurati!" },
    { type: "traduction", sens: "fr-en", question: "Allez, viens avec nous !", reponses: ["Dai, vieni con noi!"] },
    { type: "ordre", question: "Ce n'est pas facile du tout.", mots: ["Non", "è", "mica", "facile."], reponses: ["Non è mica facile."] },
    { type: "dictee", audio: "In bocca al lupo per l'esame!", traduction: "Bonne chance pour l'examen !", reponses: ["In bocca al lupo per l'esame!"] },
  ],
});
