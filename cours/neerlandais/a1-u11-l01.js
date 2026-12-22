Cours.lecon("neerlandais", {
  id: "a1-u11-l01",
  titre: "Ik fiets graag",
  objectifs: ["Dire ce qu'on aime faire", "Exprimer une préférence", "Employer houden van et leuk vinden"],
  vocabulaire: [
    { id: "nl.graag-a1-u11-l01", en: "graag", fr: "volontiers / aimer (+ verbe)", exemple: { en: "Ik fiets graag.", fr: "J'aime faire du vélo." } },
    { id: "nl.liever", en: "liever", fr: "plutôt / préférer", exemple: { en: "Ik drink liever thee.", fr: "Je préfère boire du thé." } },
    { id: "nl.het-liefst", en: "het liefst", fr: "le plus volontiers", exemple: { en: "Ik eet het liefst pizza.", fr: "Ce que je préfère manger, c'est la pizza." } },
    { id: "nl.houden-van", en: "houden van", fr: "aimer", exemple: { en: "Ik hou van muziek.", fr: "J'aime la musique." } },
    { id: "nl.leuk-vinden", en: "leuk vinden", fr: "trouver chouette / aimer", exemple: { en: "Ik vind dit liedje leuk.", fr: "J'aime bien cette chanson." } },
    { id: "nl.lezen", en: "lezen", fr: "lire", exemple: { en: "Mijn zus leest graag.", fr: "Ma sœur aime lire." } },
  ],
  grammaire: `## Aimer faire : verbe + graag
| Degré | Exemple |
|---|---|
| ☺ | *Ik drink **graag** koffie.* |
| ☺☺ | *Ik drink **liever** thee.* |
| ☺☺☺ | *Ik drink **het liefst** water.* |
| ☹ | *Ik drink **niet graag** bier.* |

## Aimer quelque chose
| Néerlandais | Pour |
|---|---|
| *Ik **hou van** kaas.* | goût général, amour |
| *Ik **vind** het **leuk**.* | activité, chose |
| *Ik **vind** het **lekker**.* | nourriture, boisson |
| *Ik **vind** hem **aardig**.* | personne |

## Je t'aime
*Ik **hou van** je.*

## Et moi aussi
*Ik ook! / Ik ook niet!* (moi non plus)`,
  exercices: [
    { type: "trous", question: "Ik fiets ___.", indice: "j'aime (volontiers)", reponses: ["graag"] },
    { type: "paires", paires: [["graag", "volontiers / aimer (+ verbe)"], ["liever", "plutôt / préférer"], ["het liefst", "le plus volontiers"], ["houden van", "aimer"], ["leuk vinden", "trouver chouette / aimer"]] },
    { type: "trous", question: "Ik hou ___ muziek.", indice: "préposition", reponses: ["van"] },
    { type: "ordre", question: "J'aime faire du vélo.", mots: ["Ik", "fiets", "graag."], reponses: ["Ik fiets graag."] },
    { type: "traduction", sens: "fr-en", question: "J'aime lire.", reponses: ["Ik lees graag."] },
    { type: "dictee", audio: "Ik drink liever thee.", traduction: "Je préfère boire du thé.", reponses: ["Ik drink liever thee."] },
    { type: "traduction", sens: "fr-en", question: "Je t'aime.", reponses: ["Ik hou van je. / Ik hou van jou. / Ik houd van je."] },
    { type: "ecoute", audio: "Ik eet het liefst pizza.", traduction: "Ce que je préfère manger, c'est la pizza.", options: ["Ik eet het liefst pizza.", "Ik hou van muziek.", "Ik vind dit liedje leuk."], reponse: "Ik eet het liefst pizza." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La soupe te plaît :", options: ["Ik vind de soep lekker.", "Ik vind de soep aardig.", "Ik graag de soep."], reponse: "Ik vind de soep lekker." },
    { type: "ordre", question: "Ma sœur aime lire.", mots: ["Mijn", "zus", "leest", "graag."], reponses: ["Mijn zus leest graag."] },
    { type: "dictee", audio: "Ik vind dit liedje leuk.", traduction: "J'aime bien cette chanson.", reponses: ["Ik vind dit liedje leuk."] },
  ],
});
