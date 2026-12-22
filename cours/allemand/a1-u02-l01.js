Cours.lecon("allemand", {
  id: "a1-u02-l01",
  titre: "Ich bin, du bist",
  objectifs: ["Dire qui l'on est", "Conjuguer sein au singulier", "Poser une question simple"],
  vocabulaire: [
    { id: "de.ich-bin", en: "ich bin", fr: "je suis", note: "Pas d'article devant un métier.", exemple: { en: "Ich bin Student.", fr: "Je suis étudiant." } },
    { id: "de.du-bist", en: "du bist", fr: "tu es", exemple: { en: "Bist du müde?", fr: "Es-tu fatigué ?" } },
    { id: "de.er-ist", en: "er ist", fr: "il est", exemple: { en: "Er ist mein Freund.", fr: "C'est mon ami." } },
    { id: "de.ich-hei-e", en: "ich heiße", fr: "je m'appelle", exemple: { en: "Ich heiße Lukas Weber.", fr: "Je m'appelle Lukas Weber." } },
    { id: "de.aus", en: "aus", fr: "de (origine)", exemple: { en: "Ich bin aus Frankreich.", fr: "Je suis de France." } },
    { id: "de.auch", en: "auch", fr: "aussi", exemple: { en: "Ich bin auch neu hier.", fr: "Moi aussi, je suis nouveau ici." } },
  ],
  grammaire: `## Sein au singulier
| Pronom | Verbe |
|---|---|
| ich | *bin* |
| du | *bist* |
| er, sie, es | *ist* |

Le pronom est **obligatoire** : *Ich bin Anna.*

## La question : on inverse
*Du bist müde.* → *Bist du müde?*

## Négation
***nicht*** après le verbe : *Ich bin **nicht** müde.*

## Majuscules
**Tous les noms** prennent une majuscule : *der Freund, das Haus*.`,
  exercices: [
    { type: "trous", question: "Ich ___ Anna.", indice: "suis", reponses: ["bin"] },
    { type: "paires", paires: [["ich bin", "je suis"], ["du bist", "tu es"], ["er ist", "il est"], ["ich heiße", "je m'appelle"], ["aus", "de (origine)"]] },
    { type: "trous", question: "___ du müde?", indice: "es", reponses: ["Bist"] },
    { type: "ordre", question: "Je suis étudiant.", mots: ["Ich", "bin", "Student."], reponses: ["Ich bin Student."] },
    { type: "traduction", sens: "fr-en", question: "Il n'est pas fatigué.", reponses: ["Er ist nicht müde."] },
    { type: "dictee", audio: "Bist du müde?", traduction: "Es-tu fatigué ?", reponses: ["Bist du müde?"] },
    { type: "traduction", sens: "fr-en", question: "Je suis de France.", reponses: ["Ich bin aus Frankreich. / Ich komme aus Frankreich."] },
    { type: "ecoute", audio: "Er ist mein Freund.", traduction: "C'est mon ami.", options: ["Er ist mein Freund.", "Ich heiße Lukas Weber.", "Ich bin aus Frankreich."], reponse: "Er ist mein Freund." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quel mot est bien écrit ?", options: ["der Freund", "der freund", "Der freund"], reponse: "der Freund" },
    { type: "ordre", question: "Moi aussi, je suis nouveau ici.", mots: ["Ich", "bin", "auch", "neu", "hier."], reponses: ["Ich bin auch neu hier."] },
    { type: "dictee", audio: "Ich bin aus Frankreich.", traduction: "Je suis de France.", reponses: ["Ich bin aus Frankreich."] },
  ],
});
