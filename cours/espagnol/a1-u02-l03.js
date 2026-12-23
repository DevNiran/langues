Cours.lecon("espagnol", {
  id: "a1-u02-l03",
  titre: "Masculin, féminin, pluriel des noms",
  objectifs: ["Reconnaître le genre", "Choisir l'article", "Former le pluriel"],
  vocabulaire: [
    { id: "es.el-libro", en: "el libro", fr: "le livre", exemple: { en: "El libro es rojo.", fr: "Le livre est rouge." } },
    { id: "es.la-casa", en: "la casa", fr: "la maison", exemple: { en: "La casa es muy grande.", fr: "La maison est très grande." } },
    { id: "es.los", en: "los", fr: "les (masculin)", exemple: { en: "Los libros son caros.", fr: "Les livres sont chers." } },
    { id: "es.las", en: "las", fr: "les (féminin)", exemple: { en: "Las casas son blancas.", fr: "Les maisons sont blanches." } },
    { id: "es.el-problema", en: "el problema", fr: "le problème", note: "Masculin malgré le -a.", exemple: { en: "Es un problema pequeño.", fr: "C'est un petit problème." } },
    { id: "es.la-mano", en: "la mano", fr: "la main", note: "Féminin malgré le -o.", exemple: { en: "Tengo las manos frías.", fr: "J'ai les mains froides." } },
  ],
  grammaire: `## Le genre
- **-o** : presque toujours masculin — *el libro*
- **-a** : presque toujours féminin — *la casa*
- **-ción, -dad** : féminin — *la canción*, *la ciudad*
- Exceptions : *el día*, *el problema*, *la mano*

## Les articles
| | Masculin | Féminin |
|---|---|---|
| le, la | *el* | *la* |
| les | *los* | *las* |
| un, une | *un* | *una* |
| des, quelques | *unos* | *unas* |

« Des » ne se traduit souvent pas : *Compro libros.* — J'achète **des** livres.

## Le pluriel
| Fin du mot | On ajoute | Exemple |
|---|---|---|
| voyelle | **-s** | *libro → libros* |
| consonne | **-es** | *ciudad → ciudades* |
| -z | **-ces** | *vez → veces* |
| -ión | **-iones** (sans accent) | *canción → canciones* |`,
  exercices: [
    { type: "trous", question: "___ casa es grande.", indice: "la", reponses: ["La"] },
    { type: "paires", paires: [["el libro", "le livre"], ["la casa", "la maison"], ["los", "les (masculin)"], ["las", "les (féminin)"], ["el problema", "le problème"]] },
    { type: "trous", question: "Dos ciudad___", indice: "terminaison du pluriel", reponses: ["es"] },
    { type: "ordre", question: "Le livre est rouge.", mots: ["El", "libro", "es", "rojo."], reponses: ["El libro es rojo."] },
    { type: "traduction", sens: "fr-en", question: "Les livres sont chers.", reponses: ["Los libros son caros."] },
    { type: "dictee", audio: "La casa es muy grande.", traduction: "La maison est très grande.", reponses: ["La casa es muy grande."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le problème »", options: ["el problema", "la problema", "lo problema"], reponse: "el problema" },
    { type: "ecoute", audio: "Los libros son caros.", traduction: "Les livres sont chers.", options: ["Los libros son caros.", "Las casas son blancas.", "Es un problema pequeño."], reponse: "Los libros son caros." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « la canción »", options: ["las canciones", "las cancións", "los canciones"], reponse: "las canciones" },
    { type: "ordre", question: "J'ai les mains froides.", mots: ["Tengo", "las", "manos", "frías."], reponses: ["Tengo las manos frías."] },
    { type: "dictee", audio: "Es un problema pequeño.", traduction: "C'est un petit problème.", reponses: ["Es un problema pequeño."] },
  ],
});
