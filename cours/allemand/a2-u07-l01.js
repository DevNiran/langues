Cours.lecon("allemand", {
  id: "a2-u07-l01",
  titre: "Schneller, am schnellsten",
  objectifs: ["Former le comparatif", "Former le superlatif", "Retenir les irréguliers"],
  vocabulaire: [
    { id: "de.schneller", en: "schneller", fr: "plus vite / plus rapide", exemple: { en: "Der Zug ist schneller als das Auto.", fr: "Le train est plus rapide que la voiture." } },
    { id: "de.so-wie", en: "so … wie", fr: "aussi … que", exemple: { en: "Er ist so groß wie ich.", fr: "Il est aussi grand que moi." } },
    { id: "de.besser", en: "besser", fr: "mieux / meilleur", exemple: { en: "Heute geht es mir besser.", fr: "Aujourd'hui, je vais mieux." } },
    { id: "de.am-besten", en: "am besten", fr: "le mieux", exemple: { en: "Dieser Kuchen schmeckt am besten.", fr: "C'est ce gâteau qui est le meilleur." } },
    { id: "de.mehr", en: "mehr", fr: "plus", exemple: { en: "Ich brauche mehr Zeit.", fr: "J'ai besoin de plus de temps." } },
    { id: "de.alter", en: "älter", fr: "plus vieux / plus âgé", exemple: { en: "Meine Schwester ist älter als ich.", fr: "Ma sœur est plus âgée que moi." } },
  ],
  grammaire: `## -er et -sten
| Adjectif | Comparatif | Superlatif |
|---|---|---|
| *schnell* | *schnell**er*** | *am schnell**sten*** |
| *alt* | *ält**er*** | *am ält**esten*** |
| *groß* | *größ**er*** | *am größ**ten*** |

Jamais « mehr schnell » ! Les adjectifs courts en a, o, u prennent souvent un **tréma**.

## Irréguliers
| | | |
|---|---|---|
| *gut* | *besser* | *am besten* |
| *viel* | *mehr* | *am meisten* |
| *gern* | *lieber* | *am liebsten* |
| *hoch* | *höher* | *am höchsten* |

## Que
- plus… que : ***als*** — *größer **als** ich*
- aussi… que : ***so … wie*** — *so groß **wie** ich*

## Devant un nom
*das **schnellste** Auto, mein **jüngerer** Bruder*`,
  exercices: [
    { type: "trous", question: "Er ist größer ___ ich.", indice: "que", reponses: ["als"] },
    { type: "paires", paires: [["schneller", "plus vite / plus rapide"], ["so … wie", "aussi … que"], ["besser", "mieux / meilleur"], ["am besten", "le mieux"], ["mehr", "plus"]] },
    { type: "trous", question: "Er ist so groß ___ ich.", indice: "que", reponses: ["wie"] },
    { type: "ordre", question: "Le train est plus rapide que la voiture.", mots: ["Der", "Zug", "ist", "schneller", "als", "das", "Auto."], reponses: ["Der Zug ist schneller als das Auto."] },
    { type: "trous", question: "Berlin ist ___ (groß) als Bonn.", indice: "plus grand", reponses: ["größer"] },
    { type: "dictee", audio: "Er ist so groß wie ich.", traduction: "Il est aussi grand que moi.", reponses: ["Er ist so groß wie ich."] },
    { type: "traduction", sens: "fr-en", question: "Je vais mieux.", reponses: ["Es geht mir besser. / Mir geht es besser."] },
    { type: "ecoute", audio: "Heute geht es mir besser.", traduction: "Aujourd'hui, je vais mieux.", options: ["Heute geht es mir besser.", "Dieser Kuchen schmeckt am besten.", "Ich brauche mehr Zeit."], reponse: "Heute geht es mir besser." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "superlatif de « viel »", options: ["am meisten", "am vielsten", "am mehrsten"], reponse: "am meisten" },
    { type: "ordre", question: "Ma sœur est plus âgée que moi.", mots: ["Meine", "Schwester", "ist", "älter", "als", "ich."], reponses: ["Meine Schwester ist älter als ich."] },
    { type: "dictee", audio: "Ich brauche mehr Zeit.", traduction: "J'ai besoin de plus de temps.", reponses: ["Ich brauche mehr Zeit."] },
  ],
});
