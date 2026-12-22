Cours.lecon("anglais", {
  id: "b2-u02-l01",
  titre: "If I had known : le troisième conditionnel",
  objectifs: ["Refaire le passé en imagination", "Former if + had, would have", "Mélanger passé et présent"],
  vocabulaire: [
    { id: "en.if-i-had-known", en: "if I had known", fr: "si j'avais su", exemple: { en: "If I had known, I would have come.", fr: "Si j'avais su, je serais venu." } },
    { id: "en.would-have", en: "would have", fr: "aurait / serait (+ participe)", exemple: { en: "She would have helped you.", fr: "Elle t'aurait aidé." } },
    { id: "en.wouldn-t-have", en: "wouldn't have", fr: "n'aurait pas", exemple: { en: "I wouldn't have said that.", fr: "Je n'aurais pas dit ça." } },
    { id: "en.could-have", en: "could have", fr: "aurait pu", exemple: { en: "We could have won the match.", fr: "Nous aurions pu gagner le match." } },
    { id: "en.might-have", en: "might have", fr: "aurait peut-être", exemple: { en: "You might have missed your flight.", fr: "Tu aurais peut-être raté ton vol." } },
    { id: "en.otherwise-b2-u02-l01", en: "otherwise", fr: "sinon / autrement", exemple: { en: "Otherwise, I would have called you.", fr: "Sinon, je t'aurais appelé." } },
    { id: "en.regret", en: "regret", fr: "regretter / regret", exemple: { en: "I regret not studying harder.", fr: "Je regrette de ne pas avoir étudié davantage." } },
    { id: "en.by-now", en: "by now", fr: "à l'heure qu'il est", exemple: { en: "You'd be a doctor by now.", fr: "Tu serais médecin à l'heure qu'il est." } },
  ],
  grammaire: `## If + had + participe, would have + participe
*If I **had known**, I **would have come**.* — Si j'**avais su**, je **serais venu**. Trop tard : c'est l'irréel du passé.

## Les trois conditionnels
| | If… | Résultat |
|---|---|---|
| 1, possible | *I have time* | *I'll come* |
| 2, imaginaire | *I had time* | *I'd come* |
| 3, trop tard | *I had had time* | *I'd have come* |

## Le conditionnel mixte
Cause passée, conséquence **présente** : *If I had studied medicine, I **would be** a doctor now.*

## À l'oral
*would have* s'entend « would've » ou « woulda ». On ne l'écrit **jamais** « would of ».

## Style soutenu
*Had I known, I would have come.* : on supprime *if* et on inverse.`,
  exercices: [
    { type: "trous", question: "If I had ___ (know), I would have come.", indice: "savoir", reponses: ["known"] },
    { type: "paires", paires: [["if I had known", "si j'avais su"], ["would have", "aurait / serait (+ participe)"], ["wouldn't have", "n'aurait pas"], ["could have", "aurait pu"], ["might have", "aurait peut-être"]] },
    { type: "trous", question: "She would ___ helped you.", indice: "auxiliaire", reponses: ["have"] },
    { type: "ordre", question: "Si j'avais su, je serais venu.", mots: ["If", "I", "had", "known,", "I", "would", "have", "come."], reponses: ["If I had known, I would have come."] },
    { type: "trous", question: "If I had studied medicine, I ___ be a doctor now.", indice: "conséquence présente", reponses: ["would / 'd"] },
    { type: "dictee", audio: "She would have helped you.", traduction: "Elle t'aurait aidé.", reponses: ["She would have helped you."] },
    { type: "traduction", sens: "fr-en", question: "Si j'avais su, je serais venu.", reponses: ["If I had known, I would have come. / If I'd known, I would have come. / If I'd known, I'd have come. / Had I known, I would have come."] },
    { type: "ecoute", audio: "I wouldn't have said that.", traduction: "Je n'aurais pas dit ça.", options: ["I wouldn't have said that.", "We could have won the match.", "You might have missed your flight."], reponse: "I wouldn't have said that." },
    { type: "traduction", sens: "fr-en", question: "Nous aurions pu gagner.", reponses: ["We could have won."] },
    { type: "ordre", question: "Tu serais médecin à l'heure qu'il est.", mots: ["You'd", "be", "a", "doctor", "by", "now."], reponses: ["You'd be a doctor by now."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["If you had asked, I'd have helped.", "If you would have asked, I'd have helped.", "If you asked, I would of helped."], reponse: "If you had asked, I'd have helped." },
    { type: "dictee", audio: "I regret not studying harder.", traduction: "Je regrette de ne pas avoir étudié davantage.", reponses: ["I regret not studying harder."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Had I known » =", options: ["If I had known", "I had known", "Have I known"], reponse: "If I had known" },
  ],
});
