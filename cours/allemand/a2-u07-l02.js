Cours.lecon("allemand", {
  id: "a2-u07-l02",
  titre: "Am schnellsten : le superlatif",
  objectifs: ["Former le superlatif", "Choisir am …sten ou der …ste", "Retenir les irréguliers"],
  vocabulaire: [
    { id: "de.am-besten", en: "am besten", fr: "le mieux", exemple: { en: "Dieser Kuchen schmeckt am besten.", fr: "C'est ce gâteau qui est le meilleur." } },
    { id: "de.der-beste", en: "der beste", fr: "le meilleur", exemple: { en: "Du bist mein bester Freund.", fr: "Tu es mon meilleur ami." } },
    { id: "de.am-schnellsten", en: "am schnellsten", fr: "le plus vite", exemple: { en: "Wer läuft am schnellsten?", fr: "Qui court le plus vite ?" } },
    { id: "de.der-gro-te", en: "der größte", fr: "le plus grand", exemple: { en: "Berlin ist die größte Stadt.", fr: "Berlin est la plus grande ville." } },
    { id: "de.am-meisten", en: "am meisten", fr: "le plus", exemple: { en: "Paul isst am meisten.", fr: "C'est Paul qui mange le plus." } },
    { id: "de.die-meisten", en: "die meisten", fr: "la plupart des", exemple: { en: "Die meisten Leute fahren im Juli weg.", fr: "La plupart des gens partent en juillet." } },
  ],
  grammaire: `## Deux formes
| Emploi | Forme | Exemple |
|---|---|---|
| avec un verbe | ***am** …**sten*** | *Er läuft **am schnellsten**.* |
| devant un nom | ***der, die, das** …**ste*** | *das **schnellste** Auto* |

## Un e et un tréma en plus
- après **-t, -d, -s, -z** : *am ält**esten**, am kält**esten**, am kürz**esten***
- *groß → am **größten***

## Irréguliers
| | | |
|---|---|---|
| *gut* | *besser* | ***am besten*** |
| *viel* | *mehr* | ***am meisten*** |
| *gern* | *lieber* | ***am liebsten*** |
| *hoch* | *höher* | ***am höchsten*** |
| *nah* | *näher* | ***am nächsten*** |

## Un des plus…
*einer der schönsten Tage* — un des plus beaux jours`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "superlatif de « viel »", options: ["am meisten", "am vielsten", "am mehrsten"], reponse: "am meisten" },
    { type: "paires", paires: [["am besten", "le mieux"], ["der beste", "le meilleur"], ["am schnellsten", "le plus vite"], ["der größte", "le plus grand"], ["am meisten", "le plus"]] },
    { type: "trous", question: "Er läuft am schnell___.", indice: "terminaison", reponses: ["sten"] },
    { type: "ordre", question: "C'est ce gâteau qui est le meilleur.", mots: ["Dieser", "Kuchen", "schmeckt", "am", "besten."], reponses: ["Dieser Kuchen schmeckt am besten."] },
    { type: "trous", question: "das schnell___ Auto", indice: "terminaison", reponses: ["ste"] },
    { type: "dictee", audio: "Du bist mein bester Freund.", traduction: "Tu es mon meilleur ami.", reponses: ["Du bist mein bester Freund."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« la plupart des gens »", options: ["die meisten Leute", "die mehr Leute", "am meisten Leute"], reponse: "die meisten Leute" },
    { type: "ecoute", audio: "Wer läuft am schnellsten?", traduction: "Qui court le plus vite ?", options: ["Wer läuft am schnellsten?", "Berlin ist die größte Stadt.", "Paul isst am meisten."], reponse: "Wer läuft am schnellsten?" },
    { type: "traduction", sens: "fr-en", question: "Tu es mon meilleur ami.", reponses: ["Du bist mein bester Freund."] },
    { type: "ordre", question: "La plupart des gens partent en juillet.", mots: ["Die", "meisten", "Leute", "fahren", "im", "Juli", "weg."], reponses: ["Die meisten Leute fahren im Juli weg."] },
    { type: "dictee", audio: "Paul isst am meisten.", traduction: "C'est Paul qui mange le plus.", reponses: ["Paul isst am meisten."] },
  ],
});
