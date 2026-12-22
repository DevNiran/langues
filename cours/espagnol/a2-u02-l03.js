Cours.lecon("espagnol", {
  id: "a2-u02-l03",
  titre: "Perfecto ou indefinido ?",
  objectifs: ["Choisir entre les deux passés", "S'appuyer sur les repères de temps", "Adapter selon le pays"],
  vocabulaire: [
    { id: "es.hoy", en: "hoy", fr: "aujourd'hui", exemple: { en: "Hoy he visto a Carmen.", fr: "Aujourd'hui, j'ai vu Carmen." } },
    { id: "es.la-semana-pasada", en: "la semana pasada", fr: "la semaine dernière", exemple: { en: "La semana pasada vi a Carmen.", fr: "La semaine dernière, j'ai vu Carmen." } },
    { id: "es.alguna-vez", en: "alguna vez", fr: "déjà (une fois)", exemple: { en: "¿Has estado alguna vez en Cuba?", fr: "Es-tu déjà allé à Cuba ?" } },
    { id: "es.nunca", en: "nunca", fr: "jamais", exemple: { en: "Nunca he probado el gazpacho.", fr: "Je n'ai jamais goûté le gaspacho." } },
    { id: "es.entonces", en: "entonces", fr: "alors / à ce moment-là", exemple: { en: "Entonces llamé a la policía.", fr: "Alors j'ai appelé la police." } },
    { id: "es.de-repente", en: "de repente", fr: "soudain", exemple: { en: "De repente se fue la luz.", fr: "Soudain, il y a eu une coupure de courant." } },
  ],
  grammaire: `## Une question de période
| Perfecto | Indefinido |
|---|---|
| période **ouverte** | période **fermée** |
| *hoy, esta semana, este año* | *ayer, el lunes, en 2015* |
| *Este año **he viajado** mucho.* | *El año pasado **viajé** mucho.* |

## L'expérience de vie
*¿**Has estado** en México? — Sí, **estuve** en 2019.* La date fait passer à l'indefinido.

## En Amérique latine
L'indefinido domine presque partout : *Hoy **vi** a Carmen.* On vous comprendra dans les deux cas.`,
  exercices: [
    { type: "trous", question: "Ayer ___ (ver, yo) una película.", indice: "ai vu", reponses: ["vi"] },
    { type: "paires", paires: [["hoy", "aujourd'hui"], ["la semana pasada", "la semaine dernière"], ["alguna vez", "déjà (une fois)"], ["nunca", "jamais"], ["entonces", "alors / à ce moment-là"]] },
    { type: "trous", question: "Esta semana ___ trabajado mucho. (yo)", indice: "ai", reponses: ["he"] },
    { type: "ordre", question: "Aujourd'hui, j'ai vu Carmen.", mots: ["Hoy", "he", "visto", "a", "Carmen."], reponses: ["Hoy he visto a Carmen."] },
    { type: "traduction", sens: "fr-en", question: "Je n'ai jamais été à Cuba.", reponses: ["Nunca he estado en Cuba. / No he estado nunca en Cuba."] },
    { type: "dictee", audio: "La semana pasada vi a Carmen.", traduction: "La semaine dernière, j'ai vu Carmen.", reponses: ["La semana pasada vi a Carmen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avec « en 2015 » :", options: ["fui a Perú", "he ido a Perú", "voy a Perú"], reponse: "fui a Perú" },
    { type: "ecoute", audio: "¿Has estado alguna vez en Cuba?", traduction: "Es-tu déjà allé à Cuba ?", options: ["¿Has estado alguna vez en Cuba?", "Nunca he probado el gazpacho.", "Entonces llamé a la policía."], reponse: "¿Has estado alguna vez en Cuba?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Avec « hoy », en Espagne :", options: ["he comido", "comí ayer", "comía mañana"], reponse: "he comido" },
    { type: "ordre", question: "Soudain, il y a eu une coupure de courant.", mots: ["De", "repente", "se", "fue", "la", "luz."], reponses: ["De repente se fue la luz."] },
    { type: "dictee", audio: "Entonces llamé a la policía.", traduction: "Alors j'ai appelé la police.", reponses: ["Entonces llamé a la policía."] },
  ],
});
