Cours.lecon("espagnol", {
  id: "c2-u04-l02",
  titre: "Ponctuation et accents écrits",
  objectifs: ["Ouvrir les signes au bon endroit", "Placer les tildes", "Éviter les habitudes françaises"],
  vocabulaire: [
    { id: "es.las-comillas", en: "las comillas", fr: "les guillemets", exemple: { en: "Pon la frase entre comillas.", fr: "Mets la phrase entre guillemets." } },
    { id: "es.la-coma", en: "la coma", fr: "la virgule", exemple: { en: "Falta una coma aquí.", fr: "Il manque une virgule ici." } },
    { id: "es.la-tilde", en: "la tilde", fr: "l'accent écrit", exemple: { en: "Esta palabra lleva tilde.", fr: "Ce mot porte un accent." } },
    { id: "es.el-punto", en: "el punto", fr: "le point", exemple: { en: "Termina la frase con un punto.", fr: "Termine la phrase par un point." } },
    { id: "es.la-mayuscula", en: "la mayúscula", fr: "la majuscule", exemple: { en: "Los meses se escriben sin mayúscula.", fr: "Les mois s'écrivent sans majuscule." } },
    { id: "es.los-dos-puntos", en: "los dos puntos", fr: "les deux-points", exemple: { en: "Después del saludo van dos puntos.", fr: "Après la salutation, on met deux-points." } },
  ],
  grammaire: `## Les signes
- **¿ ¡** s'ouvrent là où commence la question : *Si vienes, **¿**qué hacemos?*
- pas d'espace avant : ; ? !
- lettre : *Estimado señor**:***

## Pas de majuscule
aux jours, mois, langues, nationalités : *el lunes 3 de mayo, hablo francés*

## Les tildes qui distinguent
| Avec | Sans |
|---|---|
| *más* plus | *mas* mais (littéraire) |
| *aún* encore | *aun* même |
| *té* le thé | *te* te |
| *dé* (dar) | *de* de |
| *sé* je sais | *se* se |
| *qué, cómo, dónde* (question) | *que, como, donde* |

*solo* et *este* s'écrivent aujourd'hui sans accent, sauf risque de confusion.

## Questions indirectes : la tilde reste
*No sé **dónde** vive.* — *Dime **qué** quieres.*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle ponctuation est correcte ?", options: ["Si vienes, ¿qué hacemos?", "¿Si vienes qué hacemos.", "Si vienes, qué hacemos?"], reponse: "Si vienes, ¿qué hacemos?" },
    { type: "paires", paires: [["las comillas", "les guillemets"], ["la coma", "la virgule"], ["la tilde", "l'accent écrit"], ["el punto", "le point"], ["la mayúscula", "la majuscule"]] },
    { type: "trous", question: "Falta una ___ aquí.", indice: "virgule", reponses: ["coma"] },
    { type: "ordre", question: "Mets la phrase entre guillemets.", mots: ["Pon", "la", "frase", "entre", "comillas."], reponses: ["Pon la frase entre comillas."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« No sé ___ vive. »", options: ["dónde", "donde", "dondé"], reponse: "dónde" },
    { type: "dictee", audio: "Falta una coma aquí.", traduction: "Il manque une virgule ici.", reponses: ["Falta una coma aquí."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le thé »", options: ["el té", "el te", "el tè"], reponse: "el té" },
    { type: "ecoute", audio: "Esta palabra lleva tilde.", traduction: "Ce mot porte un accent.", options: ["Esta palabra lleva tilde.", "Termina la frase con un punto.", "Los meses se escriben sin mayúscula."], reponse: "Esta palabra lleva tilde." },
    { type: "traduction", sens: "fr-en", question: "Ce mot porte un accent.", reponses: ["Esta palabra lleva tilde. / Esta palabra lleva acento."] },
    { type: "ordre", question: "Après la salutation, on met deux-points.", mots: ["Después", "del", "saludo", "van", "dos", "puntos."], reponses: ["Después del saludo van dos puntos."] },
    { type: "dictee", audio: "Los meses se escriben sin mayúscula.", traduction: "Les mois s'écrivent sans majuscule.", reponses: ["Los meses se escriben sin mayúscula."] },
  ],
});
