Cours.lecon("neerlandais", {
  id: "a1-u06-l02",
  titre: "Le verbe en 2e position",
  objectifs: ["Placer le verbe", "Commencer par un autre mot que le sujet", "Ordonner les compléments"],
  vocabulaire: [
    { id: "nl.vandaag", en: "vandaag", fr: "aujourd'hui", exemple: { en: "Vandaag werk ik niet.", fr: "Aujourd'hui, je ne travaille pas." } },
    { id: "nl.morgen", en: "morgen", fr: "demain / le matin", exemple: { en: "Morgen gaan we naar Antwerpen.", fr: "Demain, nous allons à Anvers." } },
    { id: "nl.daarna", en: "daarna", fr: "ensuite", exemple: { en: "Daarna ga ik naar huis.", fr: "Ensuite, je rentre à la maison." } },
    { id: "nl.maar", en: "maar", fr: "mais", exemple: { en: "Hij is aardig, maar lui.", fr: "Il est gentil, mais paresseux." } },
    { id: "nl.misschien", en: "misschien", fr: "peut-être", exemple: { en: "Misschien komt ze later.", fr: "Elle viendra peut-être plus tard." } },
    { id: "nl.altijd", en: "altijd", fr: "toujours", exemple: { en: "Hij komt altijd te laat.", fr: "Il arrive toujours en retard." } },
  ],
  grammaire: `## La règle d'or : verbe en 2ᵉ position
| 1 | 2 | 3 | suite |
|---|---|---|---|
| *Ik* | *werk* | *vandaag* | *thuis.* |
| *Vandaag* | *werk* | *ik* | *thuis.* |
| *Thuis* | *werk* | *ik* | *graag.* |

Si autre chose que le sujet ouvre la phrase, le sujet passe **après** le verbe.

## Ce qui ne compte pas
*en, maar, of, want* (car) : *Ik ben moe, **maar** ik **werk**.*

## L'ordre
**Quand – comment – où** : *Ik ga morgen met de trein naar Brussel.*`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, je travaille.", reponses: ["Vandaag werk ik. / Ik werk vandaag."] },
    { type: "paires", paires: [["vandaag", "aujourd'hui"], ["morgen", "demain / le matin"], ["daarna", "ensuite"], ["maar", "mais"], ["misschien", "peut-être"]] },
    { type: "traduction", sens: "fr-en", question: "Demain, il vient.", reponses: ["Morgen komt hij. / Hij komt morgen."] },
    { type: "ordre", question: "Aujourd'hui, je ne travaille pas.", mots: ["Vandaag", "werk", "ik", "niet."], reponses: ["Vandaag werk ik niet."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Morgen ga ik naar huis.", "Morgen ik ga naar huis.", "Morgen naar huis ik ga."], reponse: "Morgen ga ik naar huis." },
    { type: "dictee", audio: "Morgen gaan we naar Antwerpen.", traduction: "Demain, nous allons à Anvers.", reponses: ["Morgen gaan we naar Antwerpen."] },
    { type: "trous", question: "Hij is aardig, ___ lui.", indice: "mais", reponses: ["maar"] },
    { type: "ecoute", audio: "Daarna ga ik naar huis.", traduction: "Ensuite, je rentre à la maison.", options: ["Daarna ga ik naar huis.", "Hij is aardig, maar lui.", "Misschien komt ze later."], reponse: "Daarna ga ik naar huis." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« want »", options: ["car", "veut", "vent"], reponse: "car" },
    { type: "ordre", question: "Il arrive toujours en retard.", mots: ["Hij", "komt", "altijd", "te", "laat."], reponses: ["Hij komt altijd te laat."] },
    { type: "dictee", audio: "Misschien komt ze later.", traduction: "Elle viendra peut-être plus tard.", reponses: ["Misschien komt ze later."] },
  ],
});
