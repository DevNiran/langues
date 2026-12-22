Cours.lecon("espagnol", {
  id: "a1-u10-l01",
  titre: "¿Dónde está…?",
  objectifs: ["Demander son chemin", "Comprendre les indications", "Situer un lieu"],
  vocabulaire: [
    { id: "es.a-la-derecha", en: "a la derecha", fr: "à droite", exemple: { en: "El museo está a la derecha.", fr: "Le musée est à droite." } },
    { id: "es.a-la-izquierda", en: "a la izquierda", fr: "à gauche", exemple: { en: "Gire a la izquierda.", fr: "Tournez à gauche." } },
    { id: "es.todo-recto", en: "todo recto", fr: "tout droit", exemple: { en: "Siga todo recto.", fr: "Continuez tout droit." } },
    { id: "es.al-lado-de", en: "al lado de", fr: "à côté de", exemple: { en: "Está al lado del banco.", fr: "C'est à côté de la banque." } },
    { id: "es.enfrente-de", en: "enfrente de", fr: "en face de", exemple: { en: "Vivo enfrente del parque.", fr: "J'habite en face du parc." } },
    { id: "es.lejos", en: "lejos", fr: "loin", exemple: { en: "¿Está lejos de aquí?", fr: "C'est loin d'ici ?" } },
  ],
  grammaire: `## Demander
- *Perdone, ¿dónde está la estación?*
- *¿Para ir al museo, por favor?*
- *¿Hay un cajero por aquí?* — Y a-t-il un distributeur par ici ?

## Indiquer
| Tú | Usted | Sens |
|---|---|---|
| *sigue* | *siga* | continue(z) |
| *gira* | *gire* | tourne(z) |
| *toma* | *tome* | prends, prenez |
| *cruza* | *cruce* | traverse(z) |

## Situer : estar
*delante de*, *detrás de*, *entre*, *en la esquina* (au coin), *al final de* (au bout de)`,
  exercices: [
    { type: "trous", question: "Está ___ lado del banco.", indice: "à (côté)", reponses: ["al"] },
    { type: "paires", paires: [["a la derecha", "à droite"], ["a la izquierda", "à gauche"], ["todo recto", "tout droit"], ["al lado de", "à côté de"], ["enfrente de", "en face de"]] },
    { type: "trous", question: "Siga todo ___.", indice: "droit", reponses: ["recto"] },
    { type: "ordre", question: "Le musée est à droite.", mots: ["El", "museo", "está", "a", "la", "derecha."], reponses: ["El museo está a la derecha."] },
    { type: "traduction", sens: "fr-en", question: "Où est la gare ?", reponses: ["¿Dónde está la estación?"] },
    { type: "dictee", audio: "Gire a la izquierda.", traduction: "Tournez à gauche.", reponses: ["Gire a la izquierda."] },
    { type: "traduction", sens: "fr-en", question: "Tournez à droite.", reponses: ["Gire a la derecha. / Gira a la derecha."] },
    { type: "ecoute", audio: "Siga todo recto.", traduction: "Continuez tout droit.", options: ["Siga todo recto.", "Está al lado del banco.", "Vivo enfrente del parque."], reponse: "Siga todo recto." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« C'est loin ? »", options: ["¿Está lejos?", "¿Es luego?", "¿Hay lejos?"], reponse: "¿Está lejos?" },
    { type: "ordre", question: "C'est loin d'ici ?", mots: ["¿Está", "lejos", "de", "aquí?"], reponses: ["¿Está lejos de aquí?"] },
    { type: "dictee", audio: "Vivo enfrente del parque.", traduction: "J'habite en face du parc.", reponses: ["Vivo enfrente del parque."] },
  ],
});
