Cours.lecon("italien", {
  id: "c2-u02-l01",
  titre: "Littérature et presse",
  objectifs: ["Lire un texte littéraire", "Lire la presse", "Reconnaître les formes littéraires"],
  vocabulaire: [
    { id: "it.il-romanzo", en: "il romanzo", fr: "le roman", exemple: { en: "Il romanzo comincia con un viaggio.", fr: "Le roman commence par un voyage." } },
    { id: "it.egli", en: "egli", fr: "il (littéraire)", exemple: { en: "Egli tacque a lungo.", fr: "Il se tut longuement." } },
    { id: "it.la-selva", en: "la selva", fr: "la forêt (littéraire)", exemple: { en: "La selva era oscura.", fr: "La forêt était obscure." } },
    { id: "it.giacche", en: "giacché", fr: "puisque (soutenu)", exemple: { en: "Giacché sei qui, parliamo.", fr: "Puisque tu es là, parlons." } },
    { id: "it.il-titolo", en: "il titolo", fr: "le titre", exemple: { en: "Ho letto solo il titolo.", fr: "Je n'ai lu que le titre." } },
    { id: "it.avrebbe", en: "avrebbe", fr: "aurait (dit-on)", exemple: { en: "Il ladro avrebbe agito da solo.", fr: "Le voleur aurait agi seul." } },
  ],
  grammaire: `## Le début le plus célèbre
> *Nel mezzo del cammin di nostra vita*
> *mi ritrovai per una selva oscura,*
> *ché la diritta via era smarrita.*

« Au milieu du chemin de notre vie, je me retrouvai dans une forêt obscure, car la voie droite était perdue. » (Dante, *Inferno*)

On y repère : *cammin* (voyelle finale tombée), le passato remoto *mi ritrovai*, *ché* = *perché*.

## Formes de l'écrit
| Littéraire | Courant |
|---|---|
| *egli, ella* | *lui, lei* |
| *giacché, poiché* | *siccome* |
| *ove* | *dove* |
| *v'è* | *c'è* |

## La presse
- Conditionnel = information non confirmée : *Il ministro **sarebbe** pronto a dimettersi.*
- Titres sans verbe ni article : *Maltempo, scuole chiuse al Sud*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il ministro sarebbe pronto a dimettersi. »", options: ["Il serait prêt à démissionner, dit-on.", "Il devrait démissionner.", "Il a démissionné."], reponse: "Il serait prêt à démissionner, dit-on." },
    { type: "paires", paires: [["il romanzo", "le roman"], ["egli", "il (littéraire)"], ["la selva", "la forêt (littéraire)"], ["giacché", "puisque (soutenu)"], ["il titolo", "le titre"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« egli » =", options: ["lui", "gli", "essi"], reponse: "lui" },
    { type: "ordre", question: "Le roman commence par un voyage.", mots: ["Il", "romanzo", "comincia", "con", "un", "viaggio."], reponses: ["Il romanzo comincia con un viaggio."] },
    { type: "trous", question: "Nel mezzo del ___ di nostra vita", indice: "chemin", reponses: ["cammin"] },
    { type: "dictee", audio: "Egli tacque a lungo.", traduction: "Il se tut longuement.", reponses: ["Egli tacque a lungo."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la diritta via era smarrita »", options: ["la voie droite était perdue", "la rue de droite était barrée", "la vie était finie"], reponse: "la voie droite était perdue" },
    { type: "ecoute", audio: "La selva era oscura.", traduction: "La forêt était obscure.", options: ["La selva era oscura.", "Giacché sei qui, parliamo.", "Ho letto solo il titolo."], reponse: "La selva era oscura." },
    { type: "traduction", sens: "fr-en", question: "Le roman commence par un voyage.", reponses: ["Il romanzo comincia con un viaggio. / Il romanzo inizia con un viaggio."] },
    { type: "ordre", question: "Le voleur aurait agi seul.", mots: ["Il", "ladro", "avrebbe", "agito", "da", "solo."], reponses: ["Il ladro avrebbe agito da solo."] },
    { type: "dictee", audio: "Ho letto solo il titolo.", traduction: "Je n'ai lu que le titre.", reponses: ["Ho letto solo il titolo."] },
  ],
});
