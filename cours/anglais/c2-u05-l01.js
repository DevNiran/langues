Cours.lecon("anglais", {
  id: "c2-u05-l01",
  titre: "La ponctuation",
  objectifs: ["Maîtriser la ponctuation anglaise", "Placer l'apostrophe", "Sentir la virgule qui change le sens"],
  vocabulaire: [
    { id: "en.comma", en: "comma", fr: "virgule", exemple: { en: "You need a comma after this word.", fr: "Il faut une virgule après ce mot." } },
    { id: "en.semicolon", en: "semicolon", fr: "point-virgule", exemple: { en: "A semicolon links two related sentences.", fr: "Un point-virgule relie deux phrases proches." } },
    { id: "en.its", en: "its", fr: "son / sa / ses (chose, animal)", note: "It's = it is ou it has.", exemple: { en: "The dog hurt its leg.", fr: "Le chien s'est blessé à la patte." } },
    { id: "en.proofread", en: "proofread", fr: "relire (corriger)", exemple: { en: "Could you proofread my report?", fr: "Pourrais-tu relire mon rapport ?" } },
    { id: "en.full-stop", en: "full stop", fr: "point (final)", note: "États-Unis : period.", exemple: { en: "Put a full stop at the end.", fr: "Mets un point à la fin." } },
    { id: "en.a-capital-letter", en: "a capital letter", fr: "une majuscule", exemple: { en: "Start with a capital letter.", fr: "Commence par une majuscule." } },
  ],
  grammaire: `## Les signes
| Signe | À savoir |
|---|---|
| **: ; ! ?** | pas d'espace avant, contrairement au français |
| **“ ”** | guillemets anglais, pas « » |
| **,** | *eggs, milk, and bread* : la virgule avant *and* est facultative |
| **1,000.50** | la virgule pour les milliers, le point pour les décimales |
| **’s** | *the boy's room* (un garçon), *the boys' room* (plusieurs) |

## La virgule qui change le sens
- *My brother**,** who lives in Rome**,** is a doctor.* — J'ai un seul frère.
- *My brother **who lives in Rome** is a doctor.* — J'en ai plusieurs.

## L'erreur la plus reprochée
Deux phrases ne se relient pas par une simple virgule :
- ✘ *It was late, we left.*
- ✔ *It was late**;** we left.* / *It was late**, so** we left.*

## Its, it's ; whose, who's ; their, there, they're
L'apostrophe marque ici une **contraction**, jamais la possession : *it's* = *it is*.

## Les majuscules
Jours, mois, langues, nationalités, et *I* : *on **M**onday, in **F**rench*.`,
  exercices: [
    { type: "trous", question: "The dog hurt ___ leg.", indice: "sa", reponses: ["its"] },
    { type: "paires", paires: [["comma", "virgule"], ["semicolon", "point-virgule"], ["its", "son / sa / ses (chose, animal)"], ["proofread", "relire (corriger)"], ["full stop", "point (final)"]] },
    { type: "trous", question: "___ raining again.", indice: "il pleut", reponses: ["It's / It is"] },
    { type: "ordre", question: "Il faut une virgule après ce mot.", mots: ["You", "need", "a", "comma", "after", "this", "word."], reponses: ["You need a comma after this word."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "1 234,5 s'écrit", options: ["1,234.5", "1.234,5", "1 234;5"], reponse: "1,234.5" },
    { type: "dictee", audio: "A semicolon links two related sentences.", traduction: "Un point-virgule relie deux phrases proches.", reponses: ["A semicolon links two related sentences."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "la chambre des garçons (plusieurs)", options: ["the boys' room", "the boy's room", "the boys room's"], reponse: "the boys' room" },
    { type: "ecoute", audio: "The dog hurt its leg.", traduction: "Le chien s'est blessé à la patte.", options: ["The dog hurt its leg.", "Could you proofread my report?", "Put a full stop at the end."], reponse: "The dog hurt its leg." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« My brother, who lives in Rome, is a doctor. »", options: ["J'ai un seul frère.", "J'ai plusieurs frères.", "Je n'ai pas de frère."], reponse: "J'ai un seul frère." },
    { type: "ordre", question: "Commence par une majuscule.", mots: ["Start", "with", "a", "capital", "letter."], reponses: ["Start with a capital letter."] },
    { type: "traduction", sens: "fr-en", question: "Pourrais-tu relire mon rapport ?", reponses: ["Could you proofread my report? / Can you proofread my report?"] },
    { type: "dictee", audio: "Put a full stop at the end.", traduction: "Mets un point à la fin.", reponses: ["Put a full stop at the end."] },
  ],
});
