Cours.lecon("italien", {
  id: "a1-u08-l01",
  titre: "Mi piace, mi piacciono",
  objectifs: ["Dire ce qu'on aime", "Choisir piace ou piacciono", "Répondre moi aussi, moi non plus"],
  vocabulaire: [
    { id: "it.mi-piace", en: "mi piace", fr: "j'aime (+ singulier ou verbe)", exemple: { en: "Mi piace la pizza.", fr: "J'aime la pizza." } },
    { id: "it.mi-piacciono", en: "mi piacciono", fr: "j'aime (+ pluriel)", exemple: { en: "Mi piacciono i cani.", fr: "J'aime les chiens." } },
    { id: "it.non-mi-piace", en: "non mi piace", fr: "je n'aime pas", exemple: { en: "Non mi piace il pesce.", fr: "Je n'aime pas le poisson." } },
    { id: "it.a-me", en: "a me", fr: "à moi / moi", exemple: { en: "A me piace molto.", fr: "Moi, j'aime beaucoup." } },
    { id: "it.neanche", en: "neanche", fr: "non plus", exemple: { en: "Neanche a me piace.", fr: "Moi non plus, je n'aime pas." } },
    { id: "it.cucinare", en: "cucinare", fr: "cuisiner", exemple: { en: "Ti piace cucinare?", fr: "Tu aimes cuisiner ?" } },
  ],
  grammaire: `## « La pizza me plaît »
| À qui ? | Verbe | Quoi ? |
|---|---|---|
| *mi, ti, gli, le* | *piace* | *la pizza*, *leggere* |
| *ci, vi, gli* | *piacciono* | *i gatti* |

- *gli piace* : **il** aime (à lui) ; *le piace* : **elle** aime (à elle)
- *A Marco **piace** il mare.* — Marco aime la mer.

## Moi aussi
*Mi piace. — **Anche a me**.* / *Non mi piace. — **Neanche a me**.*

## Aimer quelqu'un
***Ti amo*** (amour) — ***Ti voglio bene*** (affection : famille, amis)`,
  exercices: [
    { type: "trous", question: "Mi ___ i gatti.", indice: "aime (pluriel)", reponses: ["piacciono"] },
    { type: "paires", paires: [["mi piace", "j'aime (+ singulier ou verbe)"], ["mi piacciono", "j'aime (+ pluriel)"], ["non mi piace", "je n'aime pas"], ["a me", "à moi / moi"], ["neanche", "non plus"]] },
    { type: "trous", question: "___ Marco piace il mare.", indice: "à", reponses: ["A"] },
    { type: "ordre", question: "J'aime la pizza.", mots: ["Mi", "piace", "la", "pizza."], reponses: ["Mi piace la pizza."] },
    { type: "traduction", sens: "fr-en", question: "J'aime lire.", reponses: ["Mi piace leggere."] },
    { type: "dictee", audio: "Mi piacciono i cani.", traduction: "J'aime les chiens.", reponses: ["Mi piacciono i cani."] },
    { type: "traduction", sens: "fr-en", question: "Tu aimes le café ?", reponses: ["Ti piace il caffè?"] },
    { type: "ecoute", audio: "Non mi piace il pesce.", traduction: "Je n'aime pas le poisson.", options: ["Non mi piace il pesce.", "A me piace molto.", "Neanche a me piace."], reponse: "Non mi piace il pesce." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À sa maman, on dit :", options: ["Ti voglio bene.", "Mi piaci bene.", "Ti piace, mamma."], reponse: "Ti voglio bene." },
    { type: "ordre", question: "Tu aimes cuisiner ?", mots: ["Ti", "piace", "cucinare?"], reponses: ["Ti piace cucinare?"] },
    { type: "dictee", audio: "Neanche a me piace.", traduction: "Moi non plus, je n'aime pas.", reponses: ["Neanche a me piace."] },
  ],
});
