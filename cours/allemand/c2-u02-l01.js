Cours.lecon("allemand", {
  id: "c2-u02-l01",
  titre: "La littérature",
  objectifs: ["Lire un texte littéraire", "Reconnaître les formes anciennes", "Situer les grands auteurs"],
  vocabulaire: [
    { id: "de.der-roman", en: "der Roman", fr: "le roman", exemple: { en: "Der Roman spielt in Lübeck.", fr: "Le roman se passe à Lübeck." } },
    { id: "de.die-verwandlung", en: "die Verwandlung", fr: "la métamorphose", exemple: { en: "Kafka schrieb \"Die Verwandlung\".", fr: "Kafka a écrit « La Métamorphose »." } },
    { id: "de.ward", en: "ward", fr: "devint (ancien)", exemple: { en: "Und es ward Licht.", fr: "Et la lumière fut." } },
    { id: "de.erwachen", en: "erwachen", fr: "s'éveiller (soutenu)", exemple: { en: "Er erwachte aus unruhigen Träumen.", fr: "Il s'éveilla de rêves agités." } },
    { id: "de.der-dichter", en: "der Dichter", fr: "le poète", exemple: { en: "Goethe war ein großer Dichter.", fr: "Goethe était un grand poète." } },
    { id: "de.das-gedicht", en: "das Gedicht", fr: "le poème", exemple: { en: "Kannst du ein Gedicht auswendig?", fr: "Tu connais un poème par cœur ?" } },
  ],
  grammaire: `## Un début célèbre
*Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheueren Ungeziefer verwandelt.* (Kafka, *Die Verwandlung*, 1915)

« Lorsque Gregor Samsa s'éveilla un matin de rêves agités, il se trouva dans son lit transformé en une monstrueuse vermine. »

À observer : *als* + verbe final, *eines Morgens* (génitif de temps), et *verwandelt* gardé pour la **fin** : tout le choc est là.

## Ancien et poétique
| Forme | Courant |
|---|---|
| *ward* | *wurde* |
| *das Haupt* | *der Kopf* |
| *dem Manne* (datif en -e) | *dem Mann* |
| *des Vaters Haus* | *das Haus des Vaters* |

## Repères
| Auteur | Œuvre |
|---|---|
| Johann Wolfgang von Goethe | *Faust* |
| Friedrich Schiller | *Die Räuber* |
| les frères Grimm | *Kinder- und Hausmärchen* |
| Thomas Mann, Nobel 1929 | *Buddenbrooks* |
| Bertolt Brecht | *Die Dreigroschenoper* |`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« eines Morgens »", options: ["un matin", "tous les matins", "demain"], reponse: "un matin" },
    { type: "paires", paires: [["der Roman", "le roman"], ["die Verwandlung", "la métamorphose"], ["ward", "devint (ancien)"], ["erwachen", "s'éveiller (soutenu)"], ["der Dichter", "le poète"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ward » est une forme ancienne de", options: ["wurde", "war nicht", "warten"], reponse: "wurde" },
    { type: "ordre", question: "Le roman se passe à Lübeck.", mots: ["Der", "Roman", "spielt", "in", "Lübeck."], reponses: ["Der Roman spielt in Lübeck."] },
    { type: "trous", question: "« Die ___ » de Kafka", indice: "La Métamorphose", reponses: ["Verwandlung"] },
    { type: "dictee", audio: "Kafka schrieb \"Die Verwandlung\".", traduction: "Kafka a écrit « La Métamorphose ».", reponses: ["Kafka schrieb \"Die Verwandlung\"."] },
    { type: "traduction", sens: "fr-en", question: "Le roman se passe à Berlin.", reponses: ["Der Roman spielt in Berlin."] },
    { type: "ecoute", audio: "Und es ward Licht.", traduction: "Et la lumière fut.", options: ["Und es ward Licht.", "Er erwachte aus unruhigen Träumen.", "Goethe war ein großer Dichter."], reponse: "Und es ward Licht." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Faust » est de", options: ["Goethe", "Kafka", "Brecht"], reponse: "Goethe" },
    { type: "ordre", question: "Tu connais un poème par cœur ?", mots: ["Kannst", "du", "ein", "Gedicht", "auswendig?"], reponses: ["Kannst du ein Gedicht auswendig?"] },
    { type: "dictee", audio: "Goethe war ein großer Dichter.", traduction: "Goethe était un grand poète.", reponses: ["Goethe war ein großer Dichter."] },
  ],
});
