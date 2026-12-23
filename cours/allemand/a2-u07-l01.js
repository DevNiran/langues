Cours.lecon("allemand", {
  id: "a2-u07-l01",
  titre: "Schneller als : le comparatif",
  objectifs: ["Former le comparatif", "Dire plus que et aussi que", "Retenir les irréguliers"],
  vocabulaire: [
    { id: "de.schneller", en: "schneller", fr: "plus vite / plus rapide", exemple: { en: "Der Zug ist schneller als das Auto.", fr: "Le train est plus rapide que la voiture." } },
    { id: "de.so-wie", en: "so … wie", fr: "aussi … que", exemple: { en: "Er ist so groß wie ich.", fr: "Il est aussi grand que moi." } },
    { id: "de.besser", en: "besser", fr: "mieux / meilleur", exemple: { en: "Heute geht es mir besser.", fr: "Aujourd'hui, je vais mieux." } },
    { id: "de.mehr", en: "mehr", fr: "plus", exemple: { en: "Ich brauche mehr Zeit.", fr: "J'ai besoin de plus de temps." } },
    { id: "de.alter", en: "älter", fr: "plus vieux / plus âgé", exemple: { en: "Meine Schwester ist älter als ich.", fr: "Ma sœur est plus âgée que moi." } },
    { id: "de.weniger", en: "weniger", fr: "moins", exemple: { en: "Du musst weniger arbeiten.", fr: "Tu dois moins travailler." } },
  ],
  grammaire: `## Adjectif + -er
| Adjectif | Comparatif |
|---|---|
| *schnell* | *schnell**er*** |
| *alt* | *ält**er*** |
| *groß* | *größ**er*** |
| *teuer* | *teu**r**er* |

Jamais « mehr schnell » ! Les adjectifs courts en a, o, u prennent souvent un **tréma**.

## Irréguliers
*gut → **besser**, viel → **mehr**, gern → **lieber**, hoch → **höher***

## Que
- plus… que : ***als*** — *größer **als** ich*
- aussi… que : ***so … wie*** — *so groß **wie** ich*
- moins… que : ***nicht so … wie*** — *nicht so groß **wie** ich*

## De plus en plus
***immer** + comparatif* : *Es wird **immer kälter**.* — Il fait de plus en plus froid.`,
  exercices: [
    { type: "trous", question: "Er ist größer ___ ich.", indice: "que", reponses: ["als"] },
    { type: "paires", paires: [["schneller", "plus vite / plus rapide"], ["so … wie", "aussi … que"], ["besser", "mieux / meilleur"], ["mehr", "plus"], ["älter", "plus vieux / plus âgé"]] },
    { type: "trous", question: "Er ist so groß ___ ich.", indice: "que", reponses: ["wie"] },
    { type: "ordre", question: "Le train est plus rapide que la voiture.", mots: ["Der", "Zug", "ist", "schneller", "als", "das", "Auto."], reponses: ["Der Zug ist schneller als das Auto."] },
    { type: "trous", question: "Berlin ist ___ (groß) als Bonn.", indice: "plus grand", reponses: ["größer"] },
    { type: "dictee", audio: "Er ist so groß wie ich.", traduction: "Il est aussi grand que moi.", reponses: ["Er ist so groß wie ich."] },
    { type: "traduction", sens: "fr-en", question: "Je vais mieux.", reponses: ["Es geht mir besser. / Mir geht es besser."] },
    { type: "ecoute", audio: "Heute geht es mir besser.", traduction: "Aujourd'hui, je vais mieux.", options: ["Heute geht es mir besser.", "Ich brauche mehr Zeit.", "Meine Schwester ist älter als ich."], reponse: "Heute geht es mir besser." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« de plus en plus froid »", options: ["immer kälter", "mehr und mehr kalt", "immer mehr kalt"], reponse: "immer kälter" },
    { type: "ordre", question: "Tu dois moins travailler.", mots: ["Du", "musst", "weniger", "arbeiten."], reponses: ["Du musst weniger arbeiten."] },
    { type: "dictee", audio: "Meine Schwester ist älter als ich.", traduction: "Ma sœur est plus âgée que moi.", reponses: ["Meine Schwester ist älter als ich."] },
  ],
});
