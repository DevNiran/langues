Cours.lecon("espagnol", {
  id: "b1-u10-l01",
  titre: "L'espagnol de tous les jours",
  objectifs: ["Comprendre l'espagnol familier", "Réagir comme un natif", "Reconnaître les tics de langue"],
  vocabulaire: [
    { id: "es.vale-b1-u10-l01", en: "vale", fr: "d'accord (Espagne)", exemple: { en: "Vale, nos vemos luego.", fr: "D'accord, on se voit plus tard." } },
    { id: "es.guay", en: "guay", fr: "cool (Espagne)", exemple: { en: "¡Qué guay tu camiseta!", fr: "Trop cool, ton t-shirt !" } },
    { id: "es.tio", en: "tío", fr: "mec (Espagne) / oncle", exemple: { en: "Oye, tío, ¿qué pasa?", fr: "Eh, mec, qu'est-ce qui se passe ?" } },
    { id: "es.me-da-igual", en: "me da igual", fr: "ça m'est égal", exemple: { en: "A mí me da igual.", fr: "Moi, ça m'est égal." } },
    { id: "es.pasarlo-bien", en: "pasarlo bien", fr: "bien s'amuser", exemple: { en: "Lo pasamos muy bien anoche.", fr: "On s'est bien amusés hier soir." } },
    { id: "es.que-rollo", en: "qué rollo", fr: "quelle barbe", exemple: { en: "¡Qué rollo de película!", fr: "Quelle barbe, ce film !" } },
  ],
  grammaire: `## Les petits mots qui font naturel
| Mot | Usage |
|---|---|
| *pues…* | euh, eh bien |
| *bueno…* | bon |
| *o sea* | c'est-à-dire, enfin |
| *venga* | allez ! |
| *¿sabes?* | tu vois ? |
| *hombre* | quand même ! (à tout le monde) |

## Qué + adjectif
*¡Qué bonito!*, *¡Qué rico!*, *¡Qué pena!* (dommage !), *¡Qué suerte!*

## Selon le pays
| Sens | Espagne | Mexique | Argentine |
|---|---|---|---|
| cool | *guay* | *padre* | *copado* |
| mec | *tío* | *güey* | *che, boludo* |
| d'accord | *vale* | *órale, sale* | *dale* |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Me da igual. »", options: ["Ça m'est égal.", "Donne-moi pareil.", "On est quittes."], reponse: "Ça m'est égal." },
    { type: "paires", paires: [["vale", "d'accord (Espagne)"], ["guay", "cool (Espagne)"], ["tío", "mec (Espagne) / oncle"], ["me da igual", "ça m'est égal"], ["pasarlo bien", "bien s'amuser"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« cool » au Mexique", options: ["padre", "guay", "madre"], reponse: "padre" },
    { type: "ordre", question: "D'accord, on se voit plus tard.", mots: ["Vale,", "nos", "vemos", "luego."], reponses: ["Vale, nos vemos luego."] },
    { type: "trous", question: "Lo ___ muy bien anoche. (nosotros)", indice: "nous sommes amusés", reponses: ["pasamos"] },
    { type: "dictee", audio: "¡Qué guay tu camiseta!", traduction: "Trop cool, ton t-shirt !", reponses: ["¡Qué guay tu camiseta!"] },
    { type: "traduction", sens: "fr-en", question: "Quel dommage !", reponses: ["¡Qué pena! / ¡Qué lástima!"] },
    { type: "ecoute", audio: "Oye, tío, ¿qué pasa?", traduction: "Eh, mec, qu'est-ce qui se passe ?", options: ["Oye, tío, ¿qué pasa?", "A mí me da igual.", "Lo pasamos muy bien anoche."], reponse: "Oye, tío, ¿qué pasa?" },
    { type: "traduction", sens: "fr-en", question: "D'accord, on se voit plus tard.", reponses: ["Vale, nos vemos luego. / Vale, nos vemos más tarde."] },
    { type: "ordre", question: "Quelle barbe, ce film !", mots: ["¡Qué", "rollo", "de", "película!"], reponses: ["¡Qué rollo de película!"] },
    { type: "dictee", audio: "Lo pasamos muy bien anoche.", traduction: "On s'est bien amusés hier soir.", reponses: ["Lo pasamos muy bien anoche."] },
  ],
});
