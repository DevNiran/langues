Cours.lecon("anglais", {
  id: "a2-u07-l02",
  titre: "Say ou tell ? Bring ou take ?",
  objectifs: ["Choisir entre say et tell", "Choisir entre bring et take", "Construire la phrase juste"],
  vocabulaire: [
    { id: "en.say-something", en: "say something", fr: "dire quelque chose", exemple: { en: "Did you say something?", fr: "Tu as dit quelque chose ?" } },
    { id: "en.tell-someone", en: "tell someone", fr: "dire à quelqu'un", exemple: { en: "Tell me your name.", fr: "Dis-moi ton nom." } },
    { id: "en.tell-the-truth", en: "tell the truth", fr: "dire la vérité", exemple: { en: "You should tell the truth.", fr: "Tu devrais dire la vérité." } },
    { id: "en.tell-a-lie", en: "tell a lie", fr: "mentir / dire un mensonge", exemple: { en: "He never tells lies.", fr: "Il ne dit jamais de mensonges." } },
    { id: "en.bring", en: "bring", fr: "apporter (vers ici)", exemple: { en: "Bring me a glass, please.", fr: "Apporte-moi un verre, s'il te plaît." } },
    { id: "en.take-a2-u07-l02", en: "take", fr: "emporter / emmener (vers là-bas)", exemple: { en: "Take an umbrella with you.", fr: "Prends un parapluie avec toi." } },
    { id: "en.borrow", en: "borrow", fr: "emprunter", exemple: { en: "Can I borrow your pen?", fr: "Puis-je t'emprunter ton stylo ?" } },
    { id: "en.lend", en: "lend", fr: "prêter", note: "Passé : lent.", exemple: { en: "Can you lend me ten euros?", fr: "Peux-tu me prêter dix euros ?" } },
  ],
  grammaire: `## Say ou tell ?
| Verbe | Construction | Exemple |
|---|---|---|
| say | dire **quelque chose** | *She said hello.* |
| tell | dire **à quelqu'un** | *She told me her name.* |

- *She said (that) she was tired.* ✔
- *She told **me** (that) she was tired.* ✔
- « She said me » est **faux**. Au besoin : *She said **to** me*.

## Expressions avec tell
*tell the truth*, *tell a story*, *tell a joke* (une blague), *tell the time*

## Bring ou take ?
- *bring* : vers la personne qui parle ou écoute — *Bring it here.*
- *take* : vers un autre endroit — *Take it there.*

## Borrow ou lend ?
*I **borrow** from you, you **lend** to me.*`,
  exercices: [
    { type: "trous", question: "She ___ me her name. (passé)", indice: "a dit", reponses: ["told"] },
    { type: "paires", paires: [["say something", "dire quelque chose"], ["tell someone", "dire à quelqu'un"], ["tell the truth", "dire la vérité"], ["tell a lie", "mentir / dire un mensonge"], ["bring", "apporter (vers ici)"]] },
    { type: "trous", question: "He ___ hello and left. (passé)", indice: "a dit", reponses: ["said"] },
    { type: "ordre", question: "Tu as dit quelque chose ?", mots: ["Did", "you", "say", "something?"], reponses: ["Did you say something?"] },
    { type: "trous", question: "Can I ___ your pen?", indice: "emprunter", reponses: ["borrow"] },
    { type: "dictee", audio: "Tell me your name.", traduction: "Dis-moi ton nom.", reponses: ["Tell me your name."] },
    { type: "traduction", sens: "fr-en", question: "Dis-moi la vérité.", reponses: ["Tell me the truth."] },
    { type: "ecoute", audio: "You should tell the truth.", traduction: "Tu devrais dire la vérité.", options: ["You should tell the truth.", "He never tells lies.", "Bring me a glass, please."], reponse: "You should tell the truth." },
    { type: "traduction", sens: "fr-en", question: "Peux-tu me prêter dix euros ?", reponses: ["Can you lend me ten euros? / Could you lend me ten euros?"] },
    { type: "ordre", question: "Peux-tu me prêter dix euros ?", mots: ["Can", "you", "lend", "me", "ten", "euros?"], reponses: ["Can you lend me ten euros?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il m'a dit que… »", options: ["He told me that…", "He said me that…", "He told that…"], reponse: "He told me that…" },
    { type: "dictee", audio: "Can I borrow your pen?", traduction: "Puis-je t'emprunter ton stylo ?", reponses: ["Can I borrow your pen?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Emmène les enfants à l'école. »", options: ["Take the children to school.", "Bring the children to school.", "Carry the children at school."], reponse: "Take the children to school." },
  ],
});
