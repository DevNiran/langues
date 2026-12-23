Cours.lecon("italien", {
  id: "a2-u09-l02",
  titre: "Lentamente, molto, troppo : les adverbes",
  objectifs: ["Former un adverbe en -mente", "Distinguer bene et buono", "Accorder ou non molto"],
  vocabulaire: [
    { id: "it.lentamente", en: "lentamente", fr: "lentement", exemple: { en: "Può parlare più lentamente?", fr: "Pouvez-vous parler plus lentement ?" } },
    { id: "it.facilmente", en: "facilmente", fr: "facilement", exemple: { en: "Si impara facilmente.", fr: "Ça s'apprend facilement." } },
    { id: "it.molto", en: "molto", fr: "très / beaucoup", exemple: { en: "Sono molto contenta.", fr: "Je suis très contente." } },
    { id: "it.troppo", en: "troppo", fr: "trop", exemple: { en: "Hai comprato troppe cose.", fr: "Tu as acheté trop de choses." } },
    { id: "it.quasi", en: "quasi", fr: "presque", exemple: { en: "Sono quasi le nove.", fr: "Il est presque neuf heures." } },
    { id: "it.di-solito", en: "di solito", fr: "d'habitude", exemple: { en: "Di solito cucino io.", fr: "D'habitude, c'est moi qui cuisine." } },
  ],
  grammaire: `## Adjectif au féminin + -mente
| Adjectif | Adverbe |
|---|---|
| *lento → lent**a*** | *lenta**mente*** |
| *veloce* | *veloce**mente*** |
| *faci**le**, regola**re*** | *facil**mente**, regolar**mente*** (le e tombe) |

## Bene et buono
- *buono* : adjectif — *un **buon** vino*
- *bene* : adverbe — *Canta **bene**.*

De même *cattivo* (mauvais) et *male* (mal).

## Molto, poco, troppo, tanto
| Devant | Accord | Exemple |
|---|---|---|
| un nom | **oui** | *molt**e** persone* |
| un adjectif, un verbe | **non** | *Sono molt**o** stanche.* |

## La fréquence
*sempre* > *spesso* > *di solito* > *qualche volta* > *raramente* > *mai* : après le verbe, *Mangio **spesso** fuori.*`,
  exercices: [
    { type: "trous", question: "Può parlare più ___?", indice: "lentement", reponses: ["lentamente / piano"] },
    { type: "paires", paires: [["lentamente", "lentement"], ["facilmente", "facilement"], ["molto", "très / beaucoup"], ["troppo", "trop"], ["quasi", "presque"]] },
    { type: "trous", question: "Ci sono molt___ persone.", indice: "accord", reponses: ["e"] },
    { type: "ordre", question: "Pouvez-vous parler plus lentement ?", mots: ["Può", "parlare", "più", "lentamente?"], reponses: ["Può parlare più lentamente?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "adverbe de « facile »", options: ["facilmente", "facilemente", "facilamente"], reponse: "facilmente" },
    { type: "dictee", audio: "Si impara facilmente.", traduction: "Ça s'apprend facilement.", reponses: ["Si impara facilmente."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elles sont très fatiguées. »", options: ["Sono molto stanche.", "Sono molte stanche.", "Sono molti stanche."], reponse: "Sono molto stanche." },
    { type: "ecoute", audio: "Sono molto contenta.", traduction: "Je suis très contente.", options: ["Sono molto contenta.", "Hai comprato troppe cose.", "Sono quasi le nove."], reponse: "Sono molto contenta." },
    { type: "traduction", sens: "fr-en", question: "Il chante bien.", reponses: ["Canta bene. / Lui canta bene."] },
    { type: "ordre", question: "D'habitude, c'est moi qui cuisine.", mots: ["Di", "solito", "cucino", "io."], reponses: ["Di solito cucino io."] },
    { type: "dictee", audio: "Sono quasi le nove.", traduction: "Il est presque neuf heures.", reponses: ["Sono quasi le nove."] },
  ],
});
