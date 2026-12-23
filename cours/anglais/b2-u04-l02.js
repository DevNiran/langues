Cours.lecon("anglais", {
  id: "b2-u04-l02",
  titre: "He is said to be rich : on dit que, être censé",
  objectifs: ["Rapporter une rumeur", "Dire « être censé »", "Rendre un verbe à deux compléments au passif"],
  vocabulaire: [
    { id: "en.is-said-to-be", en: "is said to be", fr: "on dit qu'il est", exemple: { en: "He's said to be very rich.", fr: "On dit qu'il est très riche." } },
    { id: "en.supposed-to", en: "supposed to", fr: "censé", exemple: { en: "You're supposed to be at school.", fr: "Tu es censé être à l'école." } },
    { id: "en.is-expected-to", en: "is expected to", fr: "devrait / on s'attend à ce que", exemple: { en: "The price is expected to rise.", fr: "Le prix devrait augmenter." } },
    { id: "en.it-is-believed-that", en: "it is believed that", fr: "on pense que", exemple: { en: "It is believed that he left.", fr: "On pense qu'il est parti." } },
    { id: "en.be-made-to", en: "be made to", fr: "être obligé de", exemple: { en: "I was made to wait outside.", fr: "On m'a obligé à attendre dehors." } },
    { id: "en.be-given", en: "be given", fr: "recevoir / se voir donner", exemple: { en: "I was given a second chance.", fr: "On m'a donné une seconde chance." } },
  ],
  grammaire: `## On dit que : deux constructions
| Impersonnelle | Personnelle |
|---|---|
| ***It is said that** he is rich.* | ***He is said to** be rich.* |
| ***It is thought that** she left.* | ***She is thought to** have left.* |

Verbes possibles : *say, think, believe, know, report, expect*.

## Présent ou passé ?
- maintenant : *He is said **to be** rich.*
- avant : *He is said **to have been** rich.*

## Être censé
*be supposed to* : ce qui devrait se passer
- *You**'re supposed to** ring first.* — On est censé sonner d'abord.
- *You**'re not supposed to** smoke here.* — Ce n'est pas permis.

## La personne devient sujet
| Actif | Passif |
|---|---|
| *They gave **me** a book.* | ***I** was given a book.* |
| *They told **her** to wait.* | ***She** was told to wait.* |
| *They made **us** pay.* | ***We** were made **to** pay.* |`,
  exercices: [
    { type: "traduction", sens: "fr-en", question: "On dit qu'il est très riche.", reponses: ["He's said to be very rich. / People say he's very rich. / They say he's very rich. / He is said to be very rich. / People say he is very rich. / They say he is very rich."] },
    { type: "paires", paires: [["is said to be", "on dit qu'il est"], ["supposed to", "censé"], ["is expected to", "devrait / on s'attend à ce que"], ["it is believed that", "on pense que"], ["be made to", "être obligé de"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« On m'a obligé à attendre. »", options: ["I was made to wait.", "I was made wait.", "I was let to wait."], reponse: "I was made to wait." },
    { type: "ordre", question: "On dit qu'il est très riche.", mots: ["He's", "said", "to", "be", "very", "rich."], reponses: ["He's said to be very rich."] },
    { type: "trous", question: "You're ___ to be at school!", indice: "censé", reponses: ["supposed / meant"] },
    { type: "dictee", audio: "You're supposed to be at school.", traduction: "Tu es censé être à l'école.", reponses: ["You're supposed to be at school. / You are supposed to be at school."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« On pense qu'elle est partie. »", options: ["She is thought to have left.", "She is thought having left.", "One thinks she to leave."], reponse: "She is thought to have left." },
    { type: "ecoute", audio: "The price is expected to rise.", traduction: "Le prix devrait augmenter.", options: ["The price is expected to rise.", "It is believed that he left.", "I was made to wait outside."], reponse: "The price is expected to rise." },
    { type: "trous", question: "I was ___ a second chance.", indice: "donné", reponses: ["given"] },
    { type: "ordre", question: "On m'a donné une seconde chance.", mots: ["I", "was", "given", "a", "second", "chance."], reponses: ["I was given a second chance."] },
    { type: "dictee", audio: "I was made to wait outside.", traduction: "On m'a obligé à attendre dehors.", reponses: ["I was made to wait outside."] },
  ],
});
