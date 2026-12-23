Cours.lecon("italien", {
  id: "c2-u02-l01",
  titre: "La littérature",
  objectifs: ["Lire un texte littéraire", "Reconnaître les formes littéraires", "Situer les grands auteurs"],
  vocabulaire: [
    { id: "it.il-romanzo", en: "il romanzo", fr: "le roman", exemple: { en: "Il romanzo comincia con un viaggio.", fr: "Le roman commence par un voyage." } },
    { id: "it.egli", en: "egli", fr: "il (littéraire)", exemple: { en: "Egli tacque a lungo.", fr: "Il se tut longuement." } },
    { id: "it.la-selva", en: "la selva", fr: "la forêt (littéraire)", exemple: { en: "La selva era oscura.", fr: "La forêt était obscure." } },
    { id: "it.giacche", en: "giacché", fr: "puisque (soutenu)", exemple: { en: "Giacché sei qui, parliamo.", fr: "Puisque tu es là, parlons." } },
    { id: "it.lo-scrittore", en: "lo scrittore", fr: "l'écrivain", exemple: { en: "Calvino è uno scrittore geniale.", fr: "Calvino est un écrivain génial." } },
    { id: "it.la-poesia", en: "la poesia", fr: "la poésie / le poème", exemple: { en: "Ho imparato la poesia a memoria.", fr: "J'ai appris le poème par cœur." } },
  ],
  grammaire: `## Le début le plus célèbre
> *Nel mezzo del cammin di nostra vita*
> *mi ritrovai per una selva oscura,*
> *ché la diritta via era smarrita.*

« Au milieu du chemin de notre vie, je me retrouvai dans une forêt obscure, car la voie droite était perdue. » (Dante, *Inferno*)

On y repère : *cammin* (voyelle finale tombée), le passato remoto *mi ritrovai*, *ché* = *perché*.

## Formes littéraires
| Littéraire | Courant |
|---|---|
| *egli, ella* | *lui, lei* |
| *giacché, poiché* | *siccome* |
| *ove* | *dove* |
| *v'è* | *c'è* |

## Repères
| Auteur | Œuvre |
|---|---|
| Dante | *Divina Commedia*, XIVᵉ siècle |
| Manzoni | *I promessi sposi*, le roman étudié par tous |
| Pirandello, Nobel 1934 | *Il fu Mattia Pascal* |
| Calvino | *Il barone rampante* |
| Primo Levi | *Se questo è un uomo* |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« egli » =", options: ["lui", "gli", "essi"], reponse: "lui" },
    { type: "paires", paires: [["il romanzo", "le roman"], ["egli", "il (littéraire)"], ["la selva", "la forêt (littéraire)"], ["giacché", "puisque (soutenu)"], ["lo scrittore", "l'écrivain"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la diritta via era smarrita »", options: ["la voie droite était perdue", "la rue de droite était barrée", "la vie était finie"], reponse: "la voie droite était perdue" },
    { type: "ordre", question: "Le roman commence par un voyage.", mots: ["Il", "romanzo", "comincia", "con", "un", "viaggio."], reponses: ["Il romanzo comincia con un viaggio."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Se questo è un uomo » est de", options: ["Primo Levi", "Dante", "Manzoni"], reponse: "Primo Levi" },
    { type: "dictee", audio: "Egli tacque a lungo.", traduction: "Il se tut longuement.", reponses: ["Egli tacque a lungo."] },
    { type: "trous", question: "Nel mezzo del ___ di nostra vita", indice: "chemin", reponses: ["cammin"] },
    { type: "ecoute", audio: "La selva era oscura.", traduction: "La forêt était obscure.", options: ["La selva era oscura.", "Giacché sei qui, parliamo.", "Calvino è uno scrittore geniale."], reponse: "La selva era oscura." },
    { type: "traduction", sens: "fr-en", question: "Le roman commence par un voyage.", reponses: ["Il romanzo comincia con un viaggio. / Il romanzo inizia con un viaggio."] },
    { type: "ordre", question: "J'ai appris le poème par cœur.", mots: ["Ho", "imparato", "la", "poesia", "a", "memoria."], reponses: ["Ho imparato la poesia a memoria."] },
    { type: "dictee", audio: "Calvino è uno scrittore geniale.", traduction: "Calvino est un écrivain génial.", reponses: ["Calvino è uno scrittore geniale."] },
  ],
});
