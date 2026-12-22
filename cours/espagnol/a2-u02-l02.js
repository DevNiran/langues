Cours.lecon("espagnol", {
  id: "a2-u02-l02",
  titre: "Fui, tuve, hice",
  objectifs: ["Retenir les indefinidos irréguliers", "Reconnaître ser et ir", "Raconter un voyage"],
  vocabulaire: [
    { id: "es.fui", en: "fui", fr: "je suis allé / j'ai été", exemple: { en: "Fui a la playa el sábado.", fr: "Je suis allé à la plage samedi." } },
    { id: "es.tuve", en: "tuve", fr: "j'ai eu", exemple: { en: "Tuve un problema con el coche.", fr: "J'ai eu un problème avec la voiture." } },
    { id: "es.hice", en: "hice", fr: "j'ai fait", exemple: { en: "Hice una tarta para ti.", fr: "J'ai fait un gâteau pour toi." } },
    { id: "es.estuvimos", en: "estuvimos", fr: "nous avons été / étions", exemple: { en: "Estuvimos tres días en Granada.", fr: "Nous avons passé trois jours à Grenade." } },
    { id: "es.dijo", en: "dijo", fr: "il a dit / elle a dit", exemple: { en: "¿Qué dijo el médico?", fr: "Qu'a dit le médecin ?" } },
    { id: "es.vino-a2-u02-l02", en: "vino", fr: "il est venu", exemple: { en: "Mi primo vino en tren.", fr: "Mon cousin est venu en train." } },
  ],
  grammaire: `## Un radical nouveau
| Verbe | yo | él, ella |
|---|---|---|
| tener | *tuve* | *tuvo* |
| estar | *estuve* | *estuvo* |
| poder | *pude* | *pudo* |
| poner | *puse* | *puso* |
| hacer | *hice* | *hizo* |
| venir | *vine* | *vino* |
| querer | *quise* | *quiso* |
| decir | *dije* | *dijo* (ellos *dijeron*) |

Terminaisons **sans accent** : *-e, -iste, -o, -imos, -isteis, -ieron*

## Ser et ir : les mêmes formes
*fui, fuiste, fue, fuimos, fuisteis, fueron* — le contexte décide : *Fui a Roma* (ir) ; *Fue un error* (ser).`,
  exercices: [
    { type: "trous", question: "Ayer ___ (ir, yo) al cine.", indice: "suis allé", reponses: ["fui"] },
    { type: "paires", paires: [["fui", "je suis allé / j'ai été"], ["tuve", "j'ai eu"], ["hice", "j'ai fait"], ["estuvimos", "nous avons été / étions"], ["dijo", "il a dit / elle a dit"]] },
    { type: "trous", question: "Ella ___ (hacer) la cena.", indice: "a fait", reponses: ["hizo"] },
    { type: "ordre", question: "Je suis allé à la plage samedi.", mots: ["Fui", "a", "la", "playa", "el", "sábado."], reponses: ["Fui a la playa el sábado."] },
    { type: "trous", question: "Nosotros ___ (tener) suerte.", indice: "avons eu", reponses: ["tuvimos"] },
    { type: "dictee", audio: "Tuve un problema con el coche.", traduction: "J'ai eu un problème avec la voiture.", reponses: ["Tuve un problema con el coche."] },
    { type: "traduction", sens: "fr-en", question: "Il est venu en train.", reponses: ["Vino en tren. / Él vino en tren."] },
    { type: "ecoute", audio: "Hice una tarta para ti.", traduction: "J'ai fait un gâteau pour toi.", options: ["Hice una tarta para ti.", "Estuvimos tres días en Granada.", "¿Qué dijo el médico?"], reponse: "Hice una tarta para ti." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Fue un error. »", options: ["C'était une erreur.", "Il est allé à l'erreur.", "Je fais une erreur."], reponse: "C'était une erreur." },
    { type: "ordre", question: "Mon cousin est venu en train.", mots: ["Mi", "primo", "vino", "en", "tren."], reponses: ["Mi primo vino en tren."] },
    { type: "dictee", audio: "¿Qué dijo el médico?", traduction: "Qu'a dit le médecin ?", reponses: ["¿Qué dijo el médico?"] },
  ],
});
