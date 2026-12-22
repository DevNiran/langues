Cours.lecon("anglais", {
  id: "a2-u06-l02",
  titre: "A few, a little",
  objectifs: ["Dire « quelques » et « un peu »", "Sentir la nuance de few et little", "Rester poli"],
  vocabulaire: [
    { id: "en.a-few", en: "a few", fr: "quelques", exemple: { en: "I have a few questions.", fr: "J'ai quelques questions." } },
    { id: "en.a-little", en: "a little", fr: "un peu (de)", exemple: { en: "I speak a little Spanish.", fr: "Je parle un peu espagnol." } },
    { id: "en.few", en: "few", fr: "peu de (dénombrable)", exemple: { en: "Few people know this.", fr: "Peu de gens savent cela." } },
    { id: "en.little", en: "little", fr: "peu de (indénombrable)", exemple: { en: "We have very little time.", fr: "Nous avons très peu de temps." } },
    { id: "en.a-bit", en: "a bit", fr: "un peu", exemple: { en: "I'm a bit tired today.", fr: "Je suis un peu fatigué aujourd'hui." } },
    { id: "en.several", en: "several", fr: "plusieurs", exemple: { en: "I've called several times.", fr: "J'ai appelé plusieurs fois." } },
    { id: "en.a-couple-of", en: "a couple of", fr: "deux ou trois", exemple: { en: "Give me a couple of minutes.", fr: "Donne-moi deux ou trois minutes." } },
    { id: "en.none", en: "none", fr: "aucun", exemple: { en: "None of them came.", fr: "Aucun d'eux n'est venu." } },
  ],
  grammaire: `## Dénombrable ou non
| | Dénombrable | Indénombrable |
|---|---|---|
| quelques, un peu | *a few friends* | *a little money* |
| peu (pas assez) | *few friends* | *little money* |

## Un petit « a » qui change tout
- *I have **a few** friends.* — J'ai quelques amis (c'est bien).
- *I have **few** friends.* — J'ai peu d'amis (c'est triste).

## À l'oral
On remplace souvent *few* et *little* par *not many* et *not much* : *I don't have many friends.*

## A bit, a little
Avec un adjectif, les deux marchent : *a bit cold*, *a little cold*. Devant un nom : *a bit **of** bread*.`,
  exercices: [
    { type: "trous", question: "I have a ___ questions.", indice: "quelques", reponses: ["few"] },
    { type: "paires", paires: [["a few", "quelques"], ["a little", "un peu (de)"], ["few", "peu de (dénombrable)"], ["little", "peu de (indénombrable)"], ["a bit", "un peu"]] },
    { type: "trous", question: "I speak a ___ Spanish.", indice: "un peu", reponses: ["little / bit of"] },
    { type: "ordre", question: "J'ai quelques questions.", mots: ["I", "have", "a", "few", "questions."], reponses: ["I have a few questions."] },
    { type: "traduction", sens: "fr-en", question: "Je suis un peu fatigué.", reponses: ["I'm a bit tired. / I'm a little tired. / I'm a little bit tired. / I am a bit tired. / I am a little tired. / I am a little bit tired."] },
    { type: "dictee", audio: "I speak a little Spanish.", traduction: "Je parle un peu espagnol.", reponses: ["I speak a little Spanish."] },
    { type: "traduction", sens: "fr-en", question: "Donne-moi quelques minutes.", reponses: ["Give me a few minutes. / Give me a couple of minutes."] },
    { type: "ecoute", audio: "Few people know this.", traduction: "Peu de gens savent cela.", options: ["Few people know this.", "We have very little time.", "I'm a bit tired today."], reponse: "Few people know this." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai quelques amis, je suis content. »", options: ["I have a few friends.", "I have few friends.", "I have a little friends."], reponse: "I have a few friends." },
    { type: "ordre", question: "Aucun d'eux n'est venu.", mots: ["None", "of", "them", "came."], reponses: ["None of them came."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un peu d'argent »", options: ["a little money", "a few money", "a little of moneys"], reponse: "a little money" },
    { type: "dictee", audio: "Give me a couple of minutes.", traduction: "Donne-moi deux ou trois minutes.", reponses: ["Give me a couple of minutes."] },
    { type: "traduction", sens: "en-fr", question: "None of them came.", reponses: ["Aucun d'eux n'est venu. / Aucun d'entre eux n'est venu. / Aucune d'elles n'est venue. / Aucun n'est venu."] },
  ],
});
