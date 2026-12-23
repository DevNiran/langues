Cours.lecon("espagnol", {
  id: "b2-u08-l02",
  titre: "L'actualité",
  objectifs: ["Lire un titre de presse", "Maîtriser le vocabulaire courant", "Résumer une nouvelle"],
  vocabulaire: [
    { id: "es.la-huelga", en: "la huelga", fr: "la grève", exemple: { en: "Los médicos están en huelga.", fr: "Les médecins sont en grève." } },
    { id: "es.el-paro", en: "el paro", fr: "le chômage", note: "Amérique : desempleo.", exemple: { en: "El paro ha bajado este año.", fr: "Le chômage a baissé cette année." } },
    { id: "es.las-elecciones", en: "las elecciones", fr: "les élections", exemple: { en: "Las elecciones serán en mayo.", fr: "Les élections auront lieu en mai." } },
    { id: "es.el-gobierno", en: "el gobierno", fr: "le gouvernement", exemple: { en: "El gobierno anunció nuevas medidas.", fr: "Le gouvernement a annoncé de nouvelles mesures." } },
    { id: "es.la-noticia", en: "la noticia", fr: "la nouvelle", exemple: { en: "He leído la noticia en internet.", fr: "J'ai lu la nouvelle sur internet." } },
    { id: "es.segun", en: "según", fr: "selon", exemple: { en: "Según la policía, no hay heridos.", fr: "Selon la police, il n'y a pas de blessés." } },
  ],
  grammaire: `## Dans les titres
| Trait | Exemple |
|---|---|
| verbe en tête | *Sube el precio de la luz* — Le prix de l'électricité augmente |
| présent pour un passé récent | *Muere el actor…* |
| source | *según fuentes…* — selon des sources |

## Monter, baisser
*subir* augmenter, *bajar* baisser, *aumentar un 5 %* augmenter de 5 %, *alcanzar* atteindre

## Les rubriques
*nacional*, *internacional*, *economía*, *sociedad*, *deportes* (sport), *sucesos* (faits divers)

**Faux ami** : *el suceso* = le fait divers, l'événement ; « le succès » = *el éxito*.

## Raconter une nouvelle
*¿Te has enterado de…?* — Tu es au courant pour… ? *Parece que…* — Il paraît que… *Resulta que…* — Figure-toi que…`,
  exercices: [
    { type: "trous", question: "Los médicos están en ___.", indice: "grève", reponses: ["huelga"] },
    { type: "paires", paires: [["la huelga", "la grève"], ["el paro", "le chômage"], ["las elecciones", "les élections"], ["el gobierno", "le gouvernement"], ["la noticia", "la nouvelle"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« le chômage » en Espagne", options: ["el paro", "la parada", "el choma"], reponse: "el paro" },
    { type: "ordre", question: "Les médecins sont en grève.", mots: ["Los", "médicos", "están", "en", "huelga."], reponses: ["Los médicos están en huelga."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« sucesos » dans un journal", options: ["les faits divers", "les succès", "les spectacles"], reponse: "les faits divers" },
    { type: "dictee", audio: "El paro ha bajado este año.", traduction: "Le chômage a baissé cette année.", reponses: ["El paro ha bajado este año."] },
    { type: "traduction", sens: "fr-en", question: "Le prix de l'essence augmente.", reponses: ["Sube el precio de la gasolina. / El precio de la gasolina sube. / El precio de la gasolina está subiendo."] },
    { type: "ecoute", audio: "Las elecciones serán en mayo.", traduction: "Les élections auront lieu en mai.", options: ["Las elecciones serán en mayo.", "El gobierno anunció nuevas medidas.", "He leído la noticia en internet."], reponse: "Las elecciones serán en mayo." },
    { type: "trous", question: "___ la policía, no hay heridos.", indice: "selon", reponses: ["Según"] },
    { type: "ordre", question: "Selon la police, il n'y a pas de blessés.", mots: ["Según", "la", "policía,", "no", "hay", "heridos."], reponses: ["Según la policía, no hay heridos."] },
    { type: "dictee", audio: "He leído la noticia en internet.", traduction: "J'ai lu la nouvelle sur internet.", reponses: ["He leído la noticia en internet."] },
  ],
});
