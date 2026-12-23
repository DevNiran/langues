Cours.lecon("allemand", {
  id: "a1-u04-l01",
  titre: "Ich habe : le verbe avoir",
  objectifs: ["Conjuguer haben", "Dire ce qu'on possède", "Dire j'ai faim, j'ai soif"],
  vocabulaire: [
    { id: "de.ich-habe", en: "ich habe", fr: "j'ai", exemple: { en: "Ich habe eine Schwester.", fr: "J'ai une sœur." } },
    { id: "de.hast-du", en: "hast du", fr: "as-tu", exemple: { en: "Hast du Zeit?", fr: "As-tu le temps ?" } },
    { id: "de.hunger-haben", en: "Hunger haben", fr: "avoir faim", exemple: { en: "Ich habe großen Hunger.", fr: "J'ai très faim." } },
    { id: "de.durst-haben", en: "Durst haben", fr: "avoir soif", exemple: { en: "Die Kinder haben Durst.", fr: "Les enfants ont soif." } },
    { id: "de.die-katze", en: "die Katze", fr: "le chat", exemple: { en: "Wir haben eine Katze.", fr: "Nous avons un chat." } },
    { id: "de.das-handy", en: "das Handy", fr: "le téléphone portable", exemple: { en: "Er hat ein Handy.", fr: "Il a un portable." } },
  ],
  grammaire: `## Haben
| | |
|---|---|
| ich | *habe* |
| du | *ha**st*** |
| er, sie, es | *ha**t*** |
| wir | *haben* |
| ihr | *habt* |
| sie, Sie | *haben* |

Le **b** disparaît avec *du* et *er*.

## Avec haben, comme en français
*Hunger haben* (faim), *Durst haben* (soif), *Zeit haben* (le temps), *Angst haben* (peur), *recht haben* (raison)

## Mais avec sein
| Français | Allemand |
|---|---|
| j'**ai** vingt ans | *ich **bin** zwanzig* |
| j'**ai** froid | *mir **ist** kalt* |
| j'**ai** sommeil | *ich **bin** müde* |

## La question
***Hast** du Geschwister? — Ja, ich **habe** eine Schwester.*`,
  exercices: [
    { type: "trous", question: "Er ___ Zeit.", indice: "a", reponses: ["hat"] },
    { type: "paires", paires: [["ich habe", "j'ai"], ["hast du", "as-tu"], ["Hunger haben", "avoir faim"], ["Durst haben", "avoir soif"], ["die Katze", "le chat"]] },
    { type: "trous", question: "Wir ___ eine Katze.", indice: "avons", reponses: ["haben"] },
    { type: "ordre", question: "J'ai une sœur.", mots: ["Ich", "habe", "eine", "Schwester."], reponses: ["Ich habe eine Schwester."] },
    { type: "trous", question: "___ du Hunger?", indice: "as", reponses: ["Hast"] },
    { type: "dictee", audio: "Hast du Zeit?", traduction: "As-tu le temps ?", reponses: ["Hast du Zeit?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai soif.", reponses: ["Ich habe Durst."] },
    { type: "ecoute", audio: "Ich habe großen Hunger.", traduction: "J'ai très faim.", options: ["Ich habe großen Hunger.", "Die Kinder haben Durst.", "Wir haben eine Katze."], reponse: "Ich habe großen Hunger." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai froid. »", options: ["Mir ist kalt.", "Ich habe kalt.", "Ich habe Kälte."], reponse: "Mir ist kalt." },
    { type: "ordre", question: "Il a un portable.", mots: ["Er", "hat", "ein", "Handy."], reponses: ["Er hat ein Handy."] },
    { type: "dictee", audio: "Wir haben eine Katze.", traduction: "Nous avons un chat.", reponses: ["Wir haben eine Katze."] },
  ],
});
