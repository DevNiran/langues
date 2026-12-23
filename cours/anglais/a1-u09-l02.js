Cours.lecon("anglais", {
  id: "a1-u09-l02",
  titre: "Turn left! L'impératif et le chemin",
  objectifs: ["Donner un ordre simple", "Demander son chemin", "Comprendre les indications"],
  vocabulaire: [
    { id: "en.turn-left", en: "turn left", fr: "tourner à gauche", exemple: { en: "Turn left at the bank.", fr: "Tournez à gauche à la banque." } },
    { id: "en.turn-right", en: "turn right", fr: "tourner à droite", exemple: { en: "Turn right after the bridge.", fr: "Tournez à droite après le pont." } },
    { id: "en.go-straight-on", en: "go straight on", fr: "aller tout droit", note: "Aux États-Unis : go straight.", exemple: { en: "Go straight on for five minutes.", fr: "Allez tout droit pendant cinq minutes." } },
    { id: "en.street", en: "street", fr: "rue", exemple: { en: "It's on this street.", fr: "C'est dans cette rue." } },
    { id: "en.traffic-lights", en: "traffic lights", fr: "feu(x) (de circulation)", exemple: { en: "Turn right at the traffic lights.", fr: "Tournez à droite au feu." } },
    { id: "en.the-corner", en: "the corner", fr: "le coin", exemple: { en: "The shop is on the corner.", fr: "Le magasin est au coin de la rue." } },
    { id: "en.cross", en: "cross", fr: "traverser", exemple: { en: "Don't cross the street here!", fr: "Ne traversez pas la rue ici !" } },
    { id: "en.how-do-i-get-to", en: "how do I get to…?", fr: "comment aller à… ?", exemple: { en: "How do I get to the museum?", fr: "Comment aller au musée ?" } },
  ],
  grammaire: `## L'impératif : le verbe tout seul
- *Turn left.* — Tournez à gauche.
- ***Don't** turn left.* — Ne tournez pas à gauche.

Pas de sujet, et la même forme pour « tu » et « vous ». Pour adoucir : *please*.

## Demander poliment
- *Excuse me, where is the station?*
- *How do I get to the museum?* — Comment aller au musée ?
- *Is there a bank near here?* — Y a-t-il une banque près d'ici ?

## Comprendre la réponse
| Indication | Sens |
|---|---|
| *Take the first left.* | Prenez la première à gauche. |
| *Go past the church.* | Dépassez l'église. |
| *Cross the bridge.* | Traversez le pont. |
| *It's on your right.* | C'est sur votre droite. |
| *You can't miss it.* | Vous ne pouvez pas le rater. |

## Right : deux sens
*Turn **right*** (à droite) ; *That's **right*** (c'est exact). Tout droit se dit *straight on* !`,
  exercices: [
    { type: "trous", question: "Turn ___ at the bank. (←)", indice: "gauche", reponses: ["left"] },
    { type: "paires", paires: [["turn left", "tourner à gauche"], ["turn right", "tourner à droite"], ["go straight on", "aller tout droit"], ["street", "rue"], ["traffic lights", "feu(x) (de circulation)"]] },
    { type: "traduction", sens: "fr-en", question: "Tournez à droite.", reponses: ["Turn right."] },
    { type: "ordre", question: "Tournez à gauche à la banque.", mots: ["Turn", "left", "at", "the", "bank."], reponses: ["Turn left at the bank."] },
    { type: "traduction", sens: "fr-en", question: "Ne tournez pas à gauche.", reponses: ["Don't turn left. / Do not turn left."] },
    { type: "dictee", audio: "Turn right after the bridge.", traduction: "Tournez à droite après le pont.", reponses: ["Turn right after the bridge."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Allez tout droit. »", options: ["Go straight on.", "Go all right.", "Go to straight."], reponse: "Go straight on." },
    { type: "ecoute", audio: "Go straight on for five minutes.", traduction: "Allez tout droit pendant cinq minutes.", options: ["Go straight on for five minutes.", "It's on this street.", "Turn right at the traffic lights."], reponse: "Go straight on for five minutes." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ne traverse pas ! »", options: ["Don't cross!", "Not cross!", "You no cross!"], reponse: "Don't cross!" },
    { type: "ordre", question: "Comment aller au musée ?", mots: ["How", "do", "I", "get", "to", "the", "museum?"], reponses: ["How do I get to the museum?"] },
    { type: "traduction", sens: "fr-en", question: "Comment aller à la gare ?", reponses: ["How do I get to the station? / How do I get to the train station? / How can I get to the station?"] },
    { type: "dictee", audio: "Don't cross the street here!", traduction: "Ne traversez pas la rue ici !", reponses: ["Don't cross the street here! / Do not cross the street here!"] },
  ],
});
