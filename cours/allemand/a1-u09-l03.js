Cours.lecon("allemand", {
  id: "a1-u09-l03",
  titre: "Le pluriel des noms",
  objectifs: ["Reconnaître les types de pluriel", "Apprendre le pluriel avec le nom", "Employer l'article die"],
  vocabulaire: [
    { id: "de.die-kinder", en: "die Kinder", fr: "les enfants", exemple: { en: "Die Kinder sind in der Schule.", fr: "Les enfants sont à l'école." } },
    { id: "de.die-tage", en: "die Tage", fr: "les jours", exemple: { en: "Ich bleibe drei Tage.", fr: "Je reste trois jours." } },
    { id: "de.die-frauen", en: "die Frauen", fr: "les femmes", exemple: { en: "Die Frauen trinken Kaffee.", fr: "Les femmes boivent du café." } },
    { id: "de.die-autos", en: "die Autos", fr: "les voitures", exemple: { en: "Hier parken viele Autos.", fr: "Beaucoup de voitures sont garées ici." } },
    { id: "de.die-bucher", en: "die Bücher", fr: "les livres", exemple: { en: "Ich lese viele Bücher.", fr: "Je lis beaucoup de livres." } },
    { id: "de.viele", en: "viele", fr: "beaucoup de (+ pluriel)", exemple: { en: "Er hat viele Freunde.", fr: "Il a beaucoup d'amis." } },
  ],
  grammaire: `## Cinq grands types
| Marque | Exemple | Souvent |
|---|---|---|
| **-e** (± tréma) | *der Tag → die Tage, der Stuhl → die Stühle* | masculins |
| **-(e)n** | *die Frau → die Frauen, die Lampe → die Lampen* | féminins |
| **-er** (± tréma) | *das Kind → die Kinder, das Buch → die Bücher* | neutres courts |
| **-s** | *das Auto → die Autos* | mots étrangers |
| **rien** (± tréma) | *der Lehrer → die Lehrer, der Apfel → die Äpfel* | mots en -er, -el, -en |

L'article est toujours ***die***.

## Le conseil
Apprenez trois choses d'un coup : ***das Buch, die Bücher***.

## Viel ou viele ?
*viel Geld* (indénombrable), *viele Bücher* (dénombrable)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « das Buch »", options: ["die Bücher", "die Buchs", "das Bücher"], reponse: "die Bücher" },
    { type: "paires", paires: [["die Kinder", "les enfants"], ["die Tage", "les jours"], ["die Frauen", "les femmes"], ["die Autos", "les voitures"], ["die Bücher", "les livres"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « die Lampe »", options: ["die Lampen", "die Lampes", "die Lämpe"], reponse: "die Lampen" },
    { type: "ordre", question: "Les enfants sont à l'école.", mots: ["Die", "Kinder", "sind", "in", "der", "Schule."], reponses: ["Die Kinder sind in der Schule."] },
    { type: "trous", question: "zwei Auto___", indice: "terminaison", reponses: ["s"] },
    { type: "dictee", audio: "Ich bleibe drei Tage.", traduction: "Je reste trois jours.", reponses: ["Ich bleibe drei Tage."] },
    { type: "trous", question: "drei Kind___", indice: "terminaison", reponses: ["er"] },
    { type: "ecoute", audio: "Die Frauen trinken Kaffee.", traduction: "Les femmes boivent du café.", options: ["Die Frauen trinken Kaffee.", "Hier parken viele Autos.", "Ich lese viele Bücher."], reponse: "Die Frauen trinken Kaffee." },
    { type: "traduction", sens: "fr-en", question: "Il a beaucoup d'amis.", reponses: ["Er hat viele Freunde."] },
    { type: "ordre", question: "Il a beaucoup d'amis.", mots: ["Er", "hat", "viele", "Freunde."], reponses: ["Er hat viele Freunde."] },
    { type: "dictee", audio: "Ich lese viele Bücher.", traduction: "Je lis beaucoup de livres.", reponses: ["Ich lese viele Bücher."] },
  ],
});
