Cours.lecon("italien", {
  id: "b1-u09-l01",
  titre: "Ce la faccio, me ne vado",
  objectifs: ["Employer farcela, andarsene, volerci", "Conjuguer les doubles pronoms figés", "Comprendre l'italien parlé"],
  vocabulaire: [
    { id: "it.farcela", en: "farcela", fr: "y arriver", exemple: { en: "Non ce la faccio più!", fr: "Je n'en peux plus !" } },
    { id: "it.andarsene", en: "andarsene", fr: "s'en aller", exemple: { en: "Me ne vado subito.", fr: "Je m'en vais tout de suite." } },
    { id: "it.volerci", en: "volerci", fr: "falloir (temps, chose)", exemple: { en: "Ci vogliono due ore per arrivare.", fr: "Il faut deux heures pour arriver." } },
    { id: "it.metterci", en: "metterci", fr: "mettre (du temps)", exemple: { en: "Quanto tempo ci metti?", fr: "Combien de temps mets-tu ?" } },
    { id: "it.prendersela", en: "prendersela", fr: "se vexer, le prendre mal", exemple: { en: "Non te la prendere!", fr: "Ne le prends pas mal !" } },
    { id: "it.cavarsela", en: "cavarsela", fr: "se débrouiller", exemple: { en: "Me la cavo con l'italiano.", fr: "Je me débrouille en italien." } },
    { id: "it.entrarci", en: "entrarci", fr: "avoir un rapport", exemple: { en: "Io non c'entro niente!", fr: "Je n'y suis pour rien !" } },
  ],
  grammaire: `## Farcela et cavarsela
| | farcela | andarsene |
|---|---|---|
| io | *ce la faccio* | *me ne vado* |
| tu | *ce la fai* | *te ne vai* |
| lui, lei | *ce la fa* | *se ne va* |
| noi | *ce la facciamo* | *ce ne andiamo* |
| voi | *ce la fate* | *ve ne andate* |
| loro | *ce la fanno* | *se ne vanno* |

Au passé : *ce l'ho fatta!* (toujours **-a**) ; *me ne sono andato / andata*. Impératif : *Vattene!* (va-t'en !) ; *Andiamocene!*

## Volerci ou metterci ?
- *volerci* : en général. Le verbe s'accorde avec le temps : *ci **vuole** un'ora, ci **vogliono** due ore*.
- *metterci* : une personne précise. ***Ci metto** un'ora.*

Au passé : *ci **è voluta** un'ora* ; *ci **ho messo** un'ora*.

## D'autres à connaître
- *averci* : *Ce l'hai? — Ce l'ho.* — Tu l'as ? Je l'ai.
- *fregarsene* (familier) — s'en moquer : *Me ne frego.*
- *sentirsela* — se sentir de : *Non me la sento.*
- *smetterla* — arrêter : *Smettila!*`,
  exercices: [
    { type: "trous", question: "Non ce la ___ più!", indice: "je n'en peux plus", reponses: ["faccio"] },
    { type: "paires", paires: [["farcela", "y arriver"], ["andarsene", "s'en aller"], ["volerci", "falloir (temps, chose)"], ["metterci", "mettre (du temps)"], ["prendersela", "se vexer, le prendre mal"]] },
    { type: "trous", question: "Ci ___ due ore per arrivare.", indice: "il faut", reponses: ["vogliono"] },
    { type: "ordre", question: "Je n'en peux plus !", mots: ["Non", "ce", "la", "faccio", "più!"], reponses: ["Non ce la faccio più!"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je m'en vais. »", options: ["Me ne vado.", "Mi vado.", "Ci vado."], reponse: "Me ne vado." },
    { type: "dictee", audio: "Me ne vado subito.", traduction: "Je m'en vais tout de suite.", reponses: ["Me ne vado subito."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'y suis arrivé ! »", options: ["Ce l'ho fatta!", "L'ho fatto ci!", "Ce l'ho fatto!"], reponse: "Ce l'ho fatta!" },
    { type: "ecoute", audio: "Ci vogliono due ore per arrivare.", traduction: "Il faut deux heures pour arriver.", options: ["Ci vogliono due ore per arrivare.", "Quanto tempo ci metti?", "Non te la prendere!"], reponse: "Ci vogliono due ore per arrivare." },
    { type: "traduction", sens: "fr-en", question: "Je n'y suis pour rien !", reponses: ["Io non c'entro niente! / Non c'entro niente! / Io non c'entro! / Non c'entro!"] },
    { type: "ordre", question: "Je n'y suis pour rien !", mots: ["Io", "non", "c'entro", "niente!"], reponses: ["Io non c'entro niente!"] },
    { type: "dictee", audio: "Me la cavo con l'italiano.", traduction: "Je me débrouille en italien.", reponses: ["Me la cavo con l'italiano."] },
  ],
});
