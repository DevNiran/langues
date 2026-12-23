Cours.lecon("allemand", {
  id: "b2-u05-l01",
  titre: "Trotzdem, außerdem, sondern",
  objectifs: ["Enchaîner des arguments", "Placer le verbe après un connecteur", "Choisir aber ou sondern"],
  vocabulaire: [
    { id: "de.deshalb", en: "deshalb", fr: "c'est pourquoi", exemple: { en: "Er ist krank, deshalb fehlt er.", fr: "Il est malade, c'est pourquoi il est absent." } },
    { id: "de.trotzdem", en: "trotzdem", fr: "malgré tout", exemple: { en: "Es regnet, trotzdem gehen wir.", fr: "Il pleut, nous y allons quand même." } },
    { id: "de.au-erdem", en: "außerdem", fr: "en outre", exemple: { en: "Außerdem ist es zu teuer.", fr: "En outre, c'est trop cher." } },
    { id: "de.meiner-meinung-nach", en: "meiner Meinung nach", fr: "à mon avis", exemple: { en: "Meiner Meinung nach ist das falsch.", fr: "À mon avis, c'est faux." } },
    { id: "de.sondern", en: "sondern", fr: "mais (au contraire)", exemple: { en: "Es ist nicht rot, sondern blau.", fr: "Ce n'est pas rouge, mais bleu." } },
    { id: "de.jedoch", en: "jedoch", fr: "cependant", exemple: { en: "Der Plan ist jedoch riskant.", fr: "Le plan est cependant risqué." } },
  ],
  grammaire: `## Trois familles, trois ordres
| Famille | Verbe | Exemples |
|---|---|---|
| adverbes | **juste après** | *deshalb, trotzdem, außerdem, jedoch* |
| subordonnants | **à la fin** | *weil, obwohl, da* |
| coordonnants | ordre normal | *und, aber, denn, sondern* |

*…, **trotzdem gehe** ich.* / *…, **obwohl** es **regnet**.*

## Aber ou sondern ?
- on ajoute une réserve : *Es ist klein, **aber** schön.*
- on **corrige** après une négation : *nicht rot, **sondern** blau*

## Un plan en cinq mots
| Étape | Mots |
|---|---|
| commencer | *zunächst, erstens* |
| ajouter | *außerdem, darüber hinaus* |
| opposer | *allerdings, dagegen* |
| illustrer | *zum Beispiel* |
| conclure | *also, folglich, kurz gesagt* |

## Donner son avis
***Meiner Meinung nach** ist…* (verbe juste après) ; *Ich bin der Meinung, **dass**…* ; *Ich finde, …*`,
  exercices: [
    { type: "trous", question: "Es regnet, ___ gehen wir.", indice: "quand même", reponses: ["trotzdem"] },
    { type: "paires", paires: [["deshalb", "c'est pourquoi"], ["trotzdem", "malgré tout"], ["außerdem", "en outre"], ["meiner Meinung nach", "à mon avis"], ["sondern", "mais (au contraire)"]] },
    { type: "trous", question: "Nicht rot, ___ blau.", indice: "mais", reponses: ["sondern"] },
    { type: "ordre", question: "Il est malade, c'est pourquoi il est absent.", mots: ["Er", "ist", "krank,", "deshalb", "fehlt", "er."], reponses: ["Er ist krank, deshalb fehlt er."] },
    { type: "traduction", sens: "fr-en", question: "À mon avis, c'est faux.", reponses: ["Meiner Meinung nach ist das falsch. / Das ist meiner Meinung nach falsch."] },
    { type: "dictee", audio: "Es regnet, trotzdem gehen wir.", traduction: "Il pleut, nous y allons quand même.", reponses: ["Es regnet, trotzdem gehen wir."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Es regnet, trotzdem »", options: ["gehe ich raus", "ich gehe raus", "ich raus gehe"], reponse: "gehe ich raus" },
    { type: "ecoute", audio: "Außerdem ist es zu teuer.", traduction: "En outre, c'est trop cher.", options: ["Außerdem ist es zu teuer.", "Meiner Meinung nach ist das falsch.", "Es ist nicht rot, sondern blau."], reponse: "Außerdem ist es zu teuer." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« en outre »", options: ["außerdem", "trotzdem", "dagegen"], reponse: "außerdem" },
    { type: "ordre", question: "Le plan est cependant risqué.", mots: ["Der", "Plan", "ist", "jedoch", "riskant."], reponses: ["Der Plan ist jedoch riskant."] },
    { type: "dictee", audio: "Es ist nicht rot, sondern blau.", traduction: "Ce n'est pas rouge, mais bleu.", reponses: ["Es ist nicht rot, sondern blau."] },
  ],
});
