Cours.lecon("neerlandais", {
  id: "a1-u04-l02",
  titre: "Niet ou geen ?",
  objectifs: ["Choisir niet ou geen", "Placer niet", "Dire ne… plus, pas encore"],
  vocabulaire: [
    { id: "nl.niet", en: "niet", fr: "ne… pas", exemple: { en: "Ik werk vandaag niet.", fr: "Je ne travaille pas aujourd'hui." } },
    { id: "nl.geen", en: "geen", fr: "pas de", exemple: { en: "Ik heb geen geld.", fr: "Je n'ai pas d'argent." } },
    { id: "nl.geen-idee", en: "geen idee", fr: "aucune idée", exemple: { en: "Sorry, ik heb geen idee.", fr: "Désolé, je n'ai aucune idée." } },
    { id: "nl.nog-niet", en: "nog niet", fr: "pas encore", exemple: { en: "Ik ben nog niet klaar.", fr: "Je ne suis pas encore prêt." } },
    { id: "nl.jawel", en: "jawel", fr: "si (après une négation)", exemple: { en: "Jawel, ik kom!", fr: "Si, je viens !" } },
    { id: "nl.de-auto", en: "de auto", fr: "la voiture", exemple: { en: "Wij hebben geen auto.", fr: "Nous n'avons pas de voiture." } },
  ],
  grammaire: `## Geen nie « un » ou rien
- *Ik heb **een** auto.* → *Ik heb **geen** auto.*
- *Ik heb tijd.* → *Ik heb **geen** tijd.*

Une seule forme pour tous les noms.

## Niet nie tout le reste
| Place | Exemple |
|---|---|
| en fin de phrase | *Ik begrijp het **niet**.* |
| avant un adjectif | *Het is **niet** duur.* |
| avant une préposition | *Ik woon **niet** in Gent.* |

## Encore, plus
*nog niet* (pas encore), *niet meer* (ne… plus), *geen … meer* : *Ik heb **geen** geld **meer**.*`,
  exercices: [
    { type: "trous", question: "Ik heb ___ tijd.", indice: "pas le", reponses: ["geen"] },
    { type: "paires", paires: [["niet", "ne… pas"], ["geen", "pas de"], ["geen idee", "aucune idée"], ["nog niet", "pas encore"], ["jawel", "si (après une négation)"]] },
    { type: "trous", question: "Het is ___ duur.", indice: "pas", reponses: ["niet"] },
    { type: "ordre", question: "Je ne travaille pas aujourd'hui.", mots: ["Ik", "werk", "vandaag", "niet."], reponses: ["Ik werk vandaag niet."] },
    { type: "traduction", sens: "fr-en", question: "Je ne comprends pas.", reponses: ["Ik begrijp het niet. / Ik snap het niet."] },
    { type: "dictee", audio: "Ik heb geen geld.", traduction: "Je n'ai pas d'argent.", reponses: ["Ik heb geen geld."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'as pas faim ? — Si ! »", options: ["Jawel!", "Ja niet!", "Geen!"], reponse: "Jawel!" },
    { type: "ecoute", audio: "Sorry, ik heb geen idee.", traduction: "Désolé, je n'ai aucune idée.", options: ["Sorry, ik heb geen idee.", "Ik ben nog niet klaar.", "Jawel, ik kom!"], reponse: "Sorry, ik heb geen idee." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai plus d'argent. »", options: ["Ik heb geen geld meer.", "Ik heb niet geld meer.", "Ik heb nog geen geld."], reponse: "Ik heb geen geld meer." },
    { type: "ordre", question: "Nous n'avons pas de voiture.", mots: ["Wij", "hebben", "geen", "auto."], reponses: ["Wij hebben geen auto."] },
    { type: "dictee", audio: "Jawel, ik kom!", traduction: "Si, je viens !", reponses: ["Jawel, ik kom!"] },
  ],
});
