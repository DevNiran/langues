Cours.lecon("espagnol", {
  id: "c2-u02-l01",
  titre: "La littérature",
  objectifs: ["Lire un texte littéraire", "Reconnaître les temps rares", "Situer les grands auteurs"],
  vocabulaire: [
    { id: "es.el-autor", en: "el autor", fr: "l'auteur", exemple: { en: "El autor vive en México.", fr: "L'auteur vit au Mexique." } },
    { id: "es.la-novela", en: "la novela", fr: "le roman", exemple: { en: "La novela narra una vida entera.", fr: "Le roman raconte une vie entière." } },
    { id: "es.el-alba", en: "el alba", fr: "l'aube", note: "Féminin, mais el alba.", exemple: { en: "Salieron antes del alba.", fr: "Ils partirent avant l'aube." } },
    { id: "es.acaso", en: "acaso", fr: "peut-être (littéraire)", exemple: { en: "Acaso nunca lo sepamos.", fr: "Peut-être ne le saurons-nous jamais." } },
    { id: "es.hubo", en: "hubo", fr: "il y eut", exemple: { en: "Hubo un silencio muy largo.", fr: "Il y eut un très long silence." } },
    { id: "es.el-personaje", en: "el personaje", fr: "le personnage", exemple: { en: "El personaje principal no tiene nombre.", fr: "Le personnage principal n'a pas de nom." } },
  ],
  grammaire: `## Un début célèbre
*En un lugar de la Mancha, de cuyo nombre no quiero acordarme…* — « Dans un village de la Manche, dont je ne veux pas me rappeler le nom… » (Cervantes, *Don Quijote*, 1605)

Tout y est : *cuyo* (dont), le verbe pronominal *acordarse **de***.

## Ce qu'on ne croise qu'à l'écrit
| Forme | Exemple |
|---|---|
| subjonctif en -se | *como si **fuese** ayer* |
| subjonctif futur (lois, proverbes) | *donde **fueres**, haz lo que **vieres*** |
| passé antérieur | *apenas **hubo llegado**…* |
| inversion | ***Dijo** ella entonces…* |

## Repères
| Auteur | Œuvre |
|---|---|
| Miguel de Cervantes | *Don Quijote de la Mancha* |
| Federico García Lorca | *Bodas de sangre* |
| Jorge Luis Borges | *Ficciones* |
| Gabriel García Márquez, Nobel 1982 | *Cien años de soledad* |
| Isabel Allende | *La casa de los espíritus* |`,
  exercices: [
    { type: "trous", question: "En un ___ de la Mancha…", indice: "lieu, village", reponses: ["lugar"] },
    { type: "paires", paires: [["el autor", "l'auteur"], ["la novela", "le roman"], ["el alba", "l'aube"], ["acaso", "peut-être (littéraire)"], ["hubo", "il y eut"]] },
    { type: "trous", question: "___ un silencio muy largo. (haber)", indice: "il y eut", reponses: ["Hubo"] },
    { type: "ordre", question: "L'auteur vit au Mexique.", mots: ["El", "autor", "vive", "en", "México."], reponses: ["El autor vive en México."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« acaso »", options: ["peut-être", "en aucun cas", "par contre"], reponse: "peut-être" },
    { type: "dictee", audio: "La novela narra una vida entera.", traduction: "Le roman raconte une vie entière.", reponses: ["La novela narra una vida entera."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Cien años de soledad » est de", options: ["García Márquez", "Cervantes", "Lorca"], reponse: "García Márquez" },
    { type: "ecoute", audio: "Salieron antes del alba.", traduction: "Ils partirent avant l'aube.", options: ["Salieron antes del alba.", "Acaso nunca lo sepamos.", "Hubo un silencio muy largo."], reponse: "Salieron antes del alba." },
    { type: "traduction", sens: "fr-en", question: "Le roman raconte une vie.", reponses: ["La novela narra una vida. / La novela cuenta una vida."] },
    { type: "ordre", question: "Le personnage principal n'a pas de nom.", mots: ["El", "personaje", "principal", "no", "tiene", "nombre."], reponses: ["El personaje principal no tiene nombre."] },
    { type: "dictee", audio: "Hubo un silencio muy largo.", traduction: "Il y eut un très long silence.", reponses: ["Hubo un silencio muy largo."] },
  ],
});
