Cours.lecon("anglais", {
  id: "a2-u06-l04",
  titre: "Someone, anything, nobody",
  objectifs: ["Dire quelqu'un, quelque chose, quelque part", "Choisir some-, any- ou no-", "Ne pas faire de double négation"],
  vocabulaire: [
    { id: "en.someone", en: "someone", fr: "quelqu'un", note: "= somebody.", exemple: { en: "Someone called you this morning.", fr: "Quelqu'un t'a appelé ce matin." } },
    { id: "en.something", en: "something", fr: "quelque chose", exemple: { en: "I'd like something to drink.", fr: "Je voudrais quelque chose à boire." } },
    { id: "en.anyone", en: "anyone", fr: "quelqu'un (question) / personne (négation)", exemple: { en: "Did anyone see you?", fr: "Est-ce que quelqu'un t'a vu ?" } },
    { id: "en.anything", en: "anything", fr: "quelque chose (question) / rien (négation)", exemple: { en: "I didn't buy anything.", fr: "Je n'ai rien acheté." } },
    { id: "en.nobody", en: "nobody", fr: "personne", exemple: { en: "Nobody knows the answer.", fr: "Personne ne connaît la réponse." } },
    { id: "en.somewhere", en: "somewhere", fr: "quelque part", exemple: { en: "I left my phone somewhere.", fr: "J'ai laissé mon téléphone quelque part." } },
    { id: "en.everything", en: "everything", fr: "tout", note: "Suivi du singulier.", exemple: { en: "Everything is ready for the party.", fr: "Tout est prêt pour la fête." } },
  ],
  grammaire: `## Le tableau
| | some- | any- | no- | every- |
|---|---|---|---|---|
| personne | *someone* | *anyone* | *no one* | *everyone* |
| chose | *something* | *anything* | *nothing* | *everything* |
| lieu | *somewhere* | *anywhere* | *nowhere* | *everywhere* |

*-one* et *-body* sont équivalents : *someone = somebody*.

## La même règle que some et any
| Phrase | Forme | Exemple |
|---|---|---|
| affirmation | some- | *I saw **someone**.* |
| question | any- | *Did you see **anyone**?* |
| négation | not + any- | *I did**n't** see **anyone**.* |

Pour offrir : *Would you like **something** to eat?*

## Une seule négation
« Je n'ai rien vu » :
- *I did**n't** see **anything**.* ✔
- *I saw **nothing**.* ✔ (plus fort)
- « I didn't see nothing » ✘

En tête de phrase, seulement no- : ***Nobody** came.*

## Toujours singulier
*Everyone **is** here. Nobody **knows**.*

## Avec un adjectif, sans « de »
*something **new*** — quelque chose **de** nouveau`,
  exercices: [
    { type: "trous", question: "___ called you this morning.", indice: "quelqu'un", reponses: ["Someone / Somebody"] },
    { type: "paires", paires: [["someone", "quelqu'un"], ["something", "quelque chose"], ["anyone", "quelqu'un (question) / personne (négation)"], ["anything", "quelque chose (question) / rien (négation)"], ["nobody", "personne"]] },
    { type: "trous", question: "I didn't buy ___.", indice: "rien (négation)", reponses: ["anything"] },
    { type: "ordre", question: "Quelqu'un t'a appelé ce matin.", mots: ["Someone", "called", "you", "this", "morning."], reponses: ["Someone called you this morning."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai vu personne. »", options: ["I didn't see anyone.", "I didn't see nobody.", "I don't saw anyone."], reponse: "I didn't see anyone." },
    { type: "dictee", audio: "I'd like something to drink.", traduction: "Je voudrais quelque chose à boire.", reponses: ["I'd like something to drink."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« quelque chose de nouveau »", options: ["something new", "something of new", "new something"], reponse: "something new" },
    { type: "ecoute", audio: "Did anyone see you?", traduction: "Est-ce que quelqu'un t'a vu ?", options: ["Did anyone see you?", "I didn't buy anything.", "Nobody knows the answer."], reponse: "Did anyone see you?" },
    { type: "trous", question: "Everyone ___ here.", indice: "est", reponses: ["is / 's"] },
    { type: "ordre", question: "Tout est prêt pour la fête.", mots: ["Everything", "is", "ready", "for", "the", "party."], reponses: ["Everything is ready for the party."] },
    { type: "traduction", sens: "fr-en", question: "Personne ne connaît la réponse.", reponses: ["Nobody knows the answer. / No one knows the answer."] },
    { type: "dictee", audio: "I left my phone somewhere.", traduction: "J'ai laissé mon téléphone quelque part.", reponses: ["I left my phone somewhere."] },
  ],
});
