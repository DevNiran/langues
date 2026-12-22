Cours.lecon("allemand", {
  id: "a1-u08-l02",
  titre: "Ich möchte…",
  objectifs: ["Demander poliment", "Exprimer un souhait", "Proposer"],
  vocabulaire: [
    { id: "de.ich-mochte", en: "ich möchte", fr: "je voudrais", exemple: { en: "Ich möchte einen Tee.", fr: "Je voudrais un thé." } },
    { id: "de.ich-hatte-gern", en: "ich hätte gern", fr: "j'aimerais avoir", exemple: { en: "Ich hätte gern zwei Brötchen.", fr: "J'aimerais deux petits pains." } },
    { id: "de.vielen-dank", en: "vielen Dank", fr: "merci beaucoup", exemple: { en: "Vielen Dank für die Einladung.", fr: "Merci beaucoup pour l'invitation." } },
    { id: "de.lieber", en: "lieber", fr: "plutôt", exemple: { en: "Ich möchte lieber Wasser.", fr: "Je voudrais plutôt de l'eau." } },
    { id: "de.noch-etwas", en: "noch etwas", fr: "encore quelque chose", exemple: { en: "Möchten Sie noch etwas?", fr: "Voulez-vous encore quelque chose ?" } },
    { id: "de.gerne", en: "gerne", fr: "volontiers", exemple: { en: "Ja, sehr gerne!", fr: "Oui, très volontiers !" } },
  ],
  grammaire: `## Möchte : le « je voudrais » allemand
| | |
|---|---|
| ich, er, sie | *möchte* |
| du | *möchtest* |
| wir, sie, Sie | *möchten* |
| ihr | *möchtet* |

- avec un nom : *Ich möchte **einen** Kaffee.* (accusatif)
- avec un verbe : *Ich möchte nach Hause **gehen**.* (infinitif à la fin)

## Plus ou moins poli
| Forme | Ton |
|---|---|
| *Ich will einen Kaffee.* | brusque |
| *Ich möchte einen Kaffee.* | poli |
| *Ich hätte gern einen Kaffee.* | très poli |

## Proposer
*Möchtest du…? Wollen wir…?* (On… ?) : ***Wollen wir** ins Kino gehen?*`,
  exercices: [
    { type: "trous", question: "Ich ___ einen Tee.", indice: "voudrais", reponses: ["möchte"] },
    { type: "paires", paires: [["ich möchte", "je voudrais"], ["ich hätte gern", "j'aimerais avoir"], ["vielen Dank", "merci beaucoup"], ["lieber", "plutôt"], ["noch etwas", "encore quelque chose"]] },
    { type: "trous", question: "Ich ___ gern zwei Brötchen.", indice: "aimerais avoir", reponses: ["hätte"] },
    { type: "ordre", question: "Je voudrais un thé.", mots: ["Ich", "möchte", "einen", "Tee."], reponses: ["Ich möchte einen Tee."] },
    { type: "traduction", sens: "fr-en", question: "Je voudrais un café.", reponses: ["Ich möchte einen Kaffee. / Ich hätte gern einen Kaffee. / Ich hätte gerne einen Kaffee."] },
    { type: "dictee", audio: "Ich hätte gern zwei Brötchen.", traduction: "J'aimerais deux petits pains.", reponses: ["Ich hätte gern zwei Brötchen."] },
    { type: "traduction", sens: "fr-en", question: "Je voudrais rentrer à la maison.", reponses: ["Ich möchte nach Hause gehen. / Ich möchte nach Hause."] },
    { type: "ecoute", audio: "Vielen Dank für die Einladung.", traduction: "Merci beaucoup pour l'invitation.", options: ["Vielen Dank für die Einladung.", "Ich möchte lieber Wasser.", "Möchten Sie noch etwas?"], reponse: "Vielen Dank für die Einladung." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus poli :", options: ["Ich hätte gern ein Bier.", "Ich will ein Bier.", "Ein Bier!"], reponse: "Ich hätte gern ein Bier." },
    { type: "ordre", question: "Oui, très volontiers !", mots: ["Ja,", "sehr", "gerne!"], reponses: ["Ja, sehr gerne!"] },
    { type: "dictee", audio: "Möchten Sie noch etwas?", traduction: "Voulez-vous encore quelque chose ?", reponses: ["Möchten Sie noch etwas?"] },
  ],
});
