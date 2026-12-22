Cours.lecon("anglais", {
  id: "a2-u05-l02",
  titre: "Should : donner un conseil",
  objectifs: ["Donner un conseil", "Demander un avis", "Adoucir un conseil"],
  vocabulaire: [
    { id: "en.should", en: "should", fr: "devrais / devrait", exemple: { en: "You should see a doctor.", fr: "Tu devrais voir un médecin." } },
    { id: "en.shouldn-t", en: "shouldn't", fr: "ne devrais pas", exemple: { en: "You shouldn't eat so fast.", fr: "Tu ne devrais pas manger si vite." } },
    { id: "en.advice", en: "advice", fr: "conseil(s)", note: "Indénombrable : a piece of advice.", exemple: { en: "Can you give me some advice?", fr: "Peux-tu me donner des conseils ?" } },
    { id: "en.i-think-you-should", en: "I think you should", fr: "je pense que tu devrais", exemple: { en: "I think you should apologise.", fr: "Je pense que tu devrais t'excuser." } },
    { id: "en.take-a-break", en: "take a break", fr: "faire une pause", exemple: { en: "You should take a break.", fr: "Tu devrais faire une pause." } },
    { id: "en.try", en: "try", fr: "essayer", exemple: { en: "You should try this cake.", fr: "Tu devrais essayer ce gâteau." } },
    { id: "en.worry", en: "worry", fr: "s'inquiéter", exemple: { en: "You shouldn't worry so much.", fr: "Tu ne devrais pas tant t'inquiéter." } },
    { id: "en.if-i-were-you", en: "if I were you", fr: "à ta place", exemple: { en: "If I were you, I'd say yes.", fr: "À ta place, je dirais oui." } },
  ],
  grammaire: `## Should + verbe de base
| + | − | ? |
|---|---|---|
| *You should rest.* | *You shouldn't smoke.* | *Should I call her?* |

*Should* = « devrais » : c'est un **conseil**, pas un ordre. Même forme pour tous.

## Du plus fort au plus doux
| Force | Exemple |
|---|---|
| ordre | *You must stop.* |
| conseil | *You should stop.* |
| suggestion | *Why don't you stop?* |
| très doux | *Maybe you could stop.* |

## Demander conseil
- *What should I do?* — Que devrais-je faire ?
- *What do you think I should say?*

## Advice et advise
*advice* (le nom, son « s ») ; *to advise* (le verbe, son « z »).`,
  exercices: [
    { type: "trous", question: "You ___ see a doctor.", indice: "devrais", reponses: ["should"] },
    { type: "paires", paires: [["should", "devrais / devrait"], ["shouldn't", "ne devrais pas"], ["advice", "conseil(s)"], ["I think you should", "je pense que tu devrais"], ["take a break", "faire une pause"]] },
    { type: "trous", question: "Can I give you some ___?", indice: "conseils", reponses: ["advice"] },
    { type: "ordre", question: "Tu devrais voir un médecin.", mots: ["You", "should", "see", "a", "doctor."], reponses: ["You should see a doctor."] },
    { type: "traduction", sens: "fr-en", question: "Que devrais-je faire ?", reponses: ["What should I do?"] },
    { type: "dictee", audio: "You shouldn't eat so fast.", traduction: "Tu ne devrais pas manger si vite.", reponses: ["You shouldn't eat so fast. / You should not eat so fast."] },
    { type: "traduction", sens: "fr-en", question: "Tu devrais faire une pause.", reponses: ["You should take a break. / You should have a break."] },
    { type: "ecoute", audio: "Can you give me some advice?", traduction: "Peux-tu me donner des conseils ?", options: ["Can you give me some advice?", "I think you should apologise.", "You should take a break."], reponse: "Can you give me some advice?" },
    { type: "traduction", sens: "fr-en", question: "Tu ne devrais pas fumer.", reponses: ["You shouldn't smoke. / You should not smoke."] },
    { type: "ordre", question: "À ta place, je dirais oui.", mots: ["If", "I", "were", "you,", "I'd", "say", "yes."], reponses: ["If I were you, I'd say yes."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un conseil »", options: ["a piece of advice", "an advice", "an advise"], reponse: "a piece of advice" },
    { type: "dictee", audio: "You shouldn't worry so much.", traduction: "Tu ne devrais pas tant t'inquiéter.", reponses: ["You shouldn't worry so much. / You should not worry so much."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il devrait essayer. »", options: ["He should try.", "He should to try.", "He shoulds try."], reponse: "He should try." },
  ],
});
