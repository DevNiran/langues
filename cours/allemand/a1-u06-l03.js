Cours.lecon("allemand", {
  id: "a1-u06-l03",
  titre: "Le verbe en 2e position",
  objectifs: ["Placer le verbe", "Commencer par autre chose que le sujet", "Relier avec und, aber, oder"],
  vocabulaire: [
    { id: "de.heute", en: "heute", fr: "aujourd'hui", exemple: { en: "Heute arbeite ich nicht.", fr: "Aujourd'hui, je ne travaille pas." } },
    { id: "de.morgen", en: "morgen", fr: "demain", exemple: { en: "Morgen fahren wir nach Wien.", fr: "Demain, nous allons à Vienne." } },
    { id: "de.dann", en: "dann", fr: "ensuite / alors", exemple: { en: "Dann gehe ich nach Hause.", fr: "Ensuite, je rentre à la maison." } },
    { id: "de.aber", en: "aber", fr: "mais", exemple: { en: "Er ist nett, aber faul.", fr: "Il est gentil, mais paresseux." } },
    { id: "de.vielleicht", en: "vielleicht", fr: "peut-être", exemple: { en: "Vielleicht kommt sie später.", fr: "Elle viendra peut-être plus tard." } },
    { id: "de.immer", en: "immer", fr: "toujours", exemple: { en: "Er kommt immer zu spät.", fr: "Il arrive toujours en retard." } },
  ],
  grammaire: `## La règle d'or
Dans une phrase simple, le verbe conjugué est **toujours en 2ᵉ position**.
| 1 | 2 | 3 | suite |
|---|---|---|---|
| *Ich* | *arbeite* | *heute* | *zu Hause.* |
| *Heute* | *arbeite* | *ich* | *zu Hause.* |
| *Zu Hause* | *arbeite* | *ich* | *heute.* |

Si autre chose que le sujet ouvre la phrase, le sujet passe **après** le verbe.

« Position 2 » = 2ᵉ **bloc**, pas 2ᵉ mot : *Am nächsten Montag **kommt** er.*

## Position 0
*und, aber, oder, denn* (car) ne comptent pas : *Ich bin müde, **aber** ich **arbeite**.*

## L'ordre des compléments
**Quand – comment – où** : *Ich fahre morgen mit dem Bus nach Köln.*`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, je travaille.", reponses: ["Heute arbeite ich. / Ich arbeite heute."] },
    { type: "paires", paires: [["heute", "aujourd'hui"], ["morgen", "demain"], ["dann", "ensuite / alors"], ["aber", "mais"], ["vielleicht", "peut-être"]] },
    { type: "traduction", sens: "fr-en", question: "Demain, il vient.", reponses: ["Morgen kommt er. / Er kommt morgen."] },
    { type: "ordre", question: "Aujourd'hui, je ne travaille pas.", mots: ["Heute", "arbeite", "ich", "nicht."], reponses: ["Heute arbeite ich nicht."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Heute gehe ich ins Kino.", "Heute ich gehe ins Kino.", "Heute ins Kino ich gehe."], reponse: "Heute gehe ich ins Kino." },
    { type: "dictee", audio: "Morgen fahren wir nach Wien.", traduction: "Demain, nous allons à Vienne.", reponses: ["Morgen fahren wir nach Wien."] },
    { type: "trous", question: "Er ist nett, ___ faul.", indice: "mais", reponses: ["aber"] },
    { type: "ecoute", audio: "Dann gehe ich nach Hause.", traduction: "Ensuite, je rentre à la maison.", options: ["Dann gehe ich nach Hause.", "Er ist nett, aber faul.", "Vielleicht kommt sie später."], reponse: "Dann gehe ich nach Hause." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "L'ordre des compléments :", options: ["quand, comment, où", "où, quand, comment", "comment, où, quand"], reponse: "quand, comment, où" },
    { type: "ordre", question: "Il arrive toujours en retard.", mots: ["Er", "kommt", "immer", "zu", "spät."], reponses: ["Er kommt immer zu spät."] },
    { type: "dictee", audio: "Vielleicht kommt sie später.", traduction: "Elle viendra peut-être plus tard.", reponses: ["Vielleicht kommt sie später."] },
  ],
});
