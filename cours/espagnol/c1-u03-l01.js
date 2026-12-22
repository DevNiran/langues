Cours.lecon("espagnol", {
  id: "c1-u03-l01",
  titre: "La mise en relief",
  objectifs: ["Mettre un élément en tête", "Construire une phrase clivée", "Renforcer une affirmation"],
  vocabulaire: [
    { id: "es.lo-que-pasa-es-que", en: "lo que pasa es que", fr: "le truc, c'est que", exemple: { en: "Lo que pasa es que no quiere.", fr: "Le truc, c'est qu'il ne veut pas." } },
    { id: "es.fue-quien", en: "fue … quien", fr: "c'est … qui", exemple: { en: "Fue Ana quien me llamó.", fr: "C'est Ana qui m'a appelé." } },
    { id: "es.eso-si", en: "eso sí", fr: "ça oui / par contre", exemple: { en: "Es caro, eso sí.", fr: "C'est cher, ça oui." } },
    { id: "es.si-que", en: "sí que", fr: "bien / vraiment", exemple: { en: "Eso sí que es difícil.", fr: "Ça, c'est vraiment difficile." } },
    { id: "es.ni-siquiera", en: "ni siquiera", fr: "même pas", exemple: { en: "Ni siquiera me saludó.", fr: "Il ne m'a même pas salué." } },
    { id: "es.precisamente", en: "precisamente", fr: "justement", exemple: { en: "Precisamente de eso quería hablarte.", fr: "C'est justement de ça que je voulais te parler." } },
  ],
  grammaire: `## Changer l'ordre
L'espagnol déplace facilement :
- *Los libros **los** compré ayer.* — Les livres, je les ai achetés hier. (reprise par un pronom)
- *¡Buena la has hecho!* — Tu en as fait de belles !

## C'est… qui / que
| Élément | Structure |
|---|---|
| personne | *Es Ana **quien / la que** canta.* |
| lieu | *Es aquí **donde** vivo.* |
| temps | *Fue ayer **cuando** llegó.* |
| manière | *Es así **como** se hace.* |

Jamais un « que » passe-partout : « Es aquí **que** vivo » est un gallicisme.

## Insister avec sí
*Él no vino, pero yo **sí**.* — *¡**Sí que** hace frío!*`,
  exercices: [
    { type: "trous", question: "Es aquí ___ vivo.", indice: "que (lieu)", reponses: ["donde"] },
    { type: "paires", paires: [["lo que pasa es que", "le truc, c'est que"], ["fue … quien", "c'est … qui"], ["eso sí", "ça oui / par contre"], ["sí que", "bien / vraiment"], ["ni siquiera", "même pas"]] },
    { type: "trous", question: "Fue ayer ___ llegó.", indice: "que (temps)", reponses: ["cuando"] },
    { type: "ordre", question: "Le truc, c'est qu'il ne veut pas.", mots: ["Lo", "que", "pasa", "es", "que", "no", "quiere."], reponses: ["Lo que pasa es que no quiere."] },
    { type: "trous", question: "Ni ___ me saludó.", indice: "même (pas)", reponses: ["siquiera"] },
    { type: "dictee", audio: "Fue Ana quien me llamó.", traduction: "C'est Ana qui m'a appelé.", reponses: ["Fue Ana quien me llamó."] },
    { type: "traduction", sens: "fr-en", question: "C'est Ana qui m'a appelé.", reponses: ["Fue Ana quien me llamó. / Fue Ana la que me llamó. / Es Ana quien me llamó."] },
    { type: "ecoute", audio: "Es caro, eso sí.", traduction: "C'est cher, ça oui.", options: ["Es caro, eso sí.", "Eso sí que es difícil.", "Ni siquiera me saludó."], reponse: "Es caro, eso sí." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« C'est ainsi qu'on fait. »", options: ["Es así como se hace.", "Es así que se hace.", "Es así cuando se hace."], reponse: "Es así como se hace." },
    { type: "ordre", question: "C'est justement de ça que je voulais te parler.", mots: ["Precisamente", "de", "eso", "quería", "hablarte."], reponses: ["Precisamente de eso quería hablarte."] },
    { type: "dictee", audio: "Ni siquiera me saludó.", traduction: "Il ne m'a même pas salué.", reponses: ["Ni siquiera me saludó."] },
  ],
});
