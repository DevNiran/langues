Cours.lecon("anglais", {
  id: "b1-u11-l01",
  titre: "Texte : perdu à Glasgow",
  objectifs: ["Suivre un récit complet", "Repérer les temps du récit", "Raconter à son tour"],
  vocabulaire: [
    { id: "en.get-lost", en: "get lost", fr: "se perdre", exemple: { en: "I got lost on my first day.", fr: "Je me suis perdu le premier jour." } },
    { id: "en.run-out-of-battery", en: "run out of battery", fr: "ne plus avoir de batterie", exemple: { en: "My phone had run out of battery.", fr: "Mon téléphone n'avait plus de batterie." } },
    { id: "en.exhausted", en: "exhausted", fr: "épuisé", exemple: { en: "I was completely exhausted.", fr: "J'étais complètement épuisé." } },
    { id: "en.all-of-a-sudden", en: "all of a sudden", fr: "tout à coup", exemple: { en: "All of a sudden, it started to rain.", fr: "Tout à coup, il s'est mis à pleuvoir." } },
    { id: "en.shake-one-s-head", en: "shake one's head", fr: "faire non de la tête", exemple: { en: "She just shook her head.", fr: "Elle a seulement fait non de la tête." } },
    { id: "en.walk-someone-to", en: "walk someone to", fr: "raccompagner à pied", exemple: { en: "She walked me to the station.", fr: "Elle m'a accompagné à pied jusqu'à la gare." } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*On my first day in Glasgow, I got lost.* *It was cold and wet, and my phone had run out of battery.*

*I walked around for almost two hours, but I couldn't find my hotel anywhere.* *I was so tired that I could hardly walk.*

*Then I saw an old lady who was sitting outside a small bakery.* *I asked her where the station was.*

*She smiled and said, "Sit down for a minute first, love."* *She brought me a hot cup of tea and a slice of cake.*

*When I tried to pay, she just shook her head.* *Then she walked me all the way to the station.*

*It was years ago, but I'll never forget that day.*

## La traduction
Mon premier jour à Glasgow, je me suis perdu. Il faisait froid et humide, et mon téléphone n'avait plus de batterie. J'ai tourné près de deux heures sans trouver mon hôtel nulle part. J'étais si fatigué que je pouvais à peine marcher. Alors j'ai vu une vieille dame assise devant une petite boulangerie. Je lui ai demandé où était la gare. Elle a souri et m'a dit : « Asseyez-vous d'abord une minute, mon petit. » Elle m'a apporté une tasse de thé bien chaud et une part de gâteau. Quand j'ai essayé de payer, elle a seulement fait non de la tête. Puis elle m'a accompagné jusqu'à la gare. C'était il y a des années, mais je n'oublierai jamais ce jour-là.

## À remarquer
- *my phone **had run out*** — avant le récit : plus-que-parfait
- *I could **hardly** walk* — je pouvais **à peine** marcher (rien à voir avec *hard*)
- *I asked her where the station **was*** — pas d'inversion dans la question rapportée
- *love, dear, hen* (Écosse) — petits mots affectueux à un inconnu`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Why could he hardly walk?", options: ["He was very tired.", "He had hurt his leg.", "The street was closed."], reponse: "He was very tired." },
    { type: "paires", paires: [["get lost", "se perdre"], ["run out of battery", "ne plus avoir de batterie"], ["exhausted", "épuisé"], ["all of a sudden", "tout à coup"], ["shake one's head", "faire non de la tête"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "What did the lady give him?", options: ["tea and cake", "a map", "an umbrella"], reponse: "tea and cake" },
    { type: "ordre", question: "Je me suis perdu le premier jour.", mots: ["I", "got", "lost", "on", "my", "first", "day."], reponses: ["I got lost on my first day."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« I could hardly walk. »", options: ["Je pouvais à peine marcher.", "Je marchais dur.", "Je ne pouvais pas marcher du tout."], reponse: "Je pouvais à peine marcher." },
    { type: "dictee", audio: "My phone had run out of battery.", traduction: "Mon téléphone n'avait plus de batterie.", reponses: ["My phone had run out of battery."] },
    { type: "trous", question: "I asked her where the station ___.", indice: "était", reponses: ["was"] },
    { type: "ecoute", audio: "I was completely exhausted.", traduction: "J'étais complètement épuisé.", options: ["I was completely exhausted.", "All of a sudden, it started to rain.", "She just shook her head."], reponse: "I was completely exhausted." },
    { type: "traduction", sens: "fr-en", question: "Je me suis perdu.", reponses: ["I got lost. / I lost my way."] },
    { type: "ordre", question: "Elle m'a accompagné à pied jusqu'à la gare.", mots: ["She", "walked", "me", "to", "the", "station."], reponses: ["She walked me to the station."] },
    { type: "dictee", audio: "She just shook her head.", traduction: "Elle a seulement fait non de la tête.", reponses: ["She just shook her head."] },
  ],
});
