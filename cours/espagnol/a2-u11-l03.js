Cours.lecon("espagnol", {
  id: "a2-u11-l03",
  titre: "Porque, como, así que : la cause",
  objectifs: ["Donner une raison", "Donner une conséquence", "Distinguer por qué et porque"],
  vocabulaire: [
    { id: "es.porque", en: "porque", fr: "parce que", exemple: { en: "No salgo porque estoy cansado.", fr: "Je ne sors pas parce que je suis fatigué." } },
    { id: "es.como", en: "como", fr: "comme / puisque", note: "En Amérique, dites « tomo ».", exemple: { en: "Como llueve, cojo el paraguas.", fr: "Comme il pleut, je prends le parapluie." } },
    { id: "es.asi-que", en: "así que", fr: "donc / alors", exemple: { en: "Estoy cansado, así que me quedo.", fr: "Je suis fatigué, donc je reste." } },
    { id: "es.por-eso", en: "por eso", fr: "c'est pourquoi", exemple: { en: "Llovía, por eso no vine.", fr: "Il pleuvait, c'est pourquoi je ne suis pas venu." } },
    { id: "es.a-causa-de", en: "a causa de", fr: "à cause de", exemple: { en: "Cerraron a causa de la lluvia.", fr: "Ils ont fermé à cause de la pluie." } },
    { id: "es.gracias-a", en: "gracias a", fr: "grâce à", exemple: { en: "Aprobé gracias a ti.", fr: "J'ai réussi l'examen grâce à toi." } },
  ],
  grammaire: `## Quatre « por que »
| Forme | Emploi | Exemple |
|---|---|---|
| ***¿por qué?*** | question | *¿**Por qué** lloras?* |
| ***porque*** | réponse | ***Porque** estoy triste.* |
| ***el porqué*** | la raison (nom) | *No sé el **porqué**.* |

## La cause
- *porque* : au milieu
- *como* : **en tête** — ***Como** no llamas, me voy.*
- *es que* : l'excuse à l'oral — ***Es que** no tengo tiempo.* (c'est que…)

## La conséquence
*así que*, *por eso*, *entonces*, *por lo tanto* (soutenu)

## Pero ou sino ?
- *Es caro, **pero** bueno.* — mais
- *No es rojo, **sino** azul.* — pas rouge, **mais** bleu`,
  exercices: [
    { type: "trous", question: "No salgo ___ estoy cansado.", indice: "parce que", reponses: ["porque"] },
    { type: "paires", paires: [["porque", "parce que"], ["como", "comme / puisque"], ["así que", "donc / alors"], ["por eso", "c'est pourquoi"], ["a causa de", "à cause de"]] },
    { type: "trous", question: "___ llueve, cojo el paraguas.", indice: "comme (en tête)", reponses: ["Como"] },
    { type: "ordre", question: "Je ne sors pas parce que je suis fatigué.", mots: ["No", "salgo", "porque", "estoy", "cansado."], reponses: ["No salgo porque estoy cansado."] },
    { type: "trous", question: "No es rojo, ___ azul.", indice: "mais (plutôt)", reponses: ["sino"] },
    { type: "dictee", audio: "Como llueve, cojo el paraguas.", traduction: "Comme il pleut, je prends le parapluie.", reponses: ["Como llueve, cojo el paraguas."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ¿___ lloras? »", options: ["Por qué", "Porque", "El porqué"], reponse: "Por qué" },
    { type: "ecoute", audio: "Estoy cansado, así que me quedo.", traduction: "Je suis fatigué, donc je reste.", options: ["Estoy cansado, así que me quedo.", "Llovía, por eso no vine.", "Cerraron a causa de la lluvia."], reponse: "Estoy cansado, así que me quedo." },
    { type: "traduction", sens: "fr-en", question: "Je suis fatigué, donc je reste.", reponses: ["Estoy cansado, así que me quedo."] },
    { type: "ordre", question: "J'ai réussi l'examen grâce à toi.", mots: ["Aprobé", "gracias", "a", "ti."], reponses: ["Aprobé gracias a ti."] },
    { type: "dictee", audio: "Cerraron a causa de la lluvia.", traduction: "Ils ont fermé à cause de la pluie.", reponses: ["Cerraron a causa de la lluvia."] },
  ],
});
