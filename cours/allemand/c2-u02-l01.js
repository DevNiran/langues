Cours.lecon("allemand", {
  id: "c2-u02-l01",
  titre: "Littérature et presse",
  objectifs: ["Lire un texte littéraire", "Décoder les titres de presse", "Repérer l'ancien et le poétique"],
  vocabulaire: [
    { id: "de.der-roman", en: "der Roman", fr: "le roman", exemple: { en: "Der Roman spielt in Lübeck.", fr: "Le roman se passe à Lübeck." } },
    { id: "de.die-verwandlung", en: "die Verwandlung", fr: "la métamorphose", exemple: { en: "Kafka schrieb \"Die Verwandlung\".", fr: "Kafka a écrit « La Métamorphose »." } },
    { id: "de.ward", en: "ward", fr: "devint (ancien)", exemple: { en: "Und es ward Licht.", fr: "Et la lumière fut." } },
    { id: "de.die-schlagzeile", en: "die Schlagzeile", fr: "le gros titre", exemple: { en: "Die Schlagzeile ist übertrieben.", fr: "Le gros titre est exagéré." } },
    { id: "de.erwachen", en: "erwachen", fr: "s'éveiller (soutenu)", exemple: { en: "Er erwachte aus unruhigen Träumen.", fr: "Il s'éveilla de rêves agités." } },
    { id: "de.der-dichter", en: "der Dichter", fr: "le poète", exemple: { en: "Goethe war ein großer Dichter.", fr: "Goethe était un grand poète." } },
  ],
  grammaire: `## Un début célèbre
*Als Gregor Samsa eines Morgens aus unruhigen Träumen erwachte, fand er sich in seinem Bett zu einem ungeheueren Ungeziefer verwandelt.* (Kafka, *Die Verwandlung*)

« Lorsque Gregor Samsa s'éveilla un matin de rêves agités, il se trouva dans son lit transformé en une monstrueuse vermine. »

À observer : *als* + verbe final, *eines Morgens* (génitif de temps), et *verwandelt* gardé pour la **fin** : tout le choc est là.

## Ancien et poétique
| Forme | Courant |
|---|---|
| *ward* | *wurde* |
| *das Haupt* | *der Kopf* |
| *dem Manne* (datif en -e) | *dem Mann* |
| *des Vaters Haus* | *das Haus des Vaters* |

## Les titres de presse
- verbe *sein* supprimé : *Täter gefasst* — Le coupable (est) arrêté
- *soll* = selon la rumeur : *Minister **soll** zurücktreten wollen* — Le ministre voudrait démissionner, dit-on`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Der Minister soll reich sein. »", options: ["On dit que le ministre est riche.", "Le ministre doit devenir riche.", "Le ministre veut être riche."], reponse: "On dit que le ministre est riche." },
    { type: "paires", paires: [["der Roman", "le roman"], ["die Verwandlung", "la métamorphose"], ["ward", "devint (ancien)"], ["die Schlagzeile", "le gros titre"], ["erwachen", "s'éveiller (soutenu)"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« eines Morgens »", options: ["un matin", "tous les matins", "demain"], reponse: "un matin" },
    { type: "ordre", question: "Le roman se passe à Lübeck.", mots: ["Der", "Roman", "spielt", "in", "Lübeck."], reponses: ["Der Roman spielt in Lübeck."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ward » est une forme ancienne de", options: ["wurde", "war nicht", "warten"], reponse: "wurde" },
    { type: "dictee", audio: "Kafka schrieb \"Die Verwandlung\".", traduction: "Kafka a écrit « La Métamorphose ».", reponses: ["Kafka schrieb \"Die Verwandlung\"."] },
    { type: "trous", question: "« Die ___ » de Kafka", indice: "La Métamorphose", reponses: ["Verwandlung"] },
    { type: "ecoute", audio: "Und es ward Licht.", traduction: "Et la lumière fut.", options: ["Und es ward Licht.", "Die Schlagzeile ist übertrieben.", "Er erwachte aus unruhigen Träumen."], reponse: "Und es ward Licht." },
    { type: "traduction", sens: "fr-en", question: "Le roman se passe à Berlin.", reponses: ["Der Roman spielt in Berlin."] },
    { type: "ordre", question: "Goethe était un grand poète.", mots: ["Goethe", "war", "ein", "großer", "Dichter."], reponses: ["Goethe war ein großer Dichter."] },
    { type: "dictee", audio: "Er erwachte aus unruhigen Träumen.", traduction: "Il s'éveilla de rêves agités.", reponses: ["Er erwachte aus unruhigen Träumen."] },
  ],
});
