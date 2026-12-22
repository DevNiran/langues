Cours.lecon("anglais", {
  id: "b1-u07-l02",
  titre: "Donner son avis et nuancer",
  objectifs: ["Exprimer une opinion", "Dire son désaccord poliment", "Nuancer"],
  vocabulaire: [
    { id: "en.in-my-opinion", en: "in my opinion", fr: "à mon avis", exemple: { en: "In my opinion, it's too expensive.", fr: "À mon avis, c'est trop cher." } },
    { id: "en.i-agree-with-you", en: "I agree with you", fr: "je suis d'accord avec toi", note: "Jamais « I am agree ».", exemple: { en: "I agree with you on this point.", fr: "Je suis d'accord avec toi sur ce point." } },
    { id: "en.disagree", en: "disagree", fr: "ne pas être d'accord", exemple: { en: "I'm afraid I disagree.", fr: "Je crains de ne pas être d'accord." } },
    { id: "en.it-depends-on", en: "it depends on", fr: "ça dépend de", note: "On, pas « of ».", exemple: { en: "It depends on the weather.", fr: "Ça dépend du temps." } },
    { id: "en.on-the-other-hand", en: "on the other hand", fr: "d'un autre côté", exemple: { en: "On the other hand, it's safer.", fr: "D'un autre côté, c'est plus sûr." } },
    { id: "en.to-be-honest", en: "to be honest", fr: "pour être honnête", exemple: { en: "To be honest, I didn't like it.", fr: "Pour être honnête, je n'ai pas aimé." } },
    { id: "en.as-far-as-i-know", en: "as far as I know", fr: "autant que je sache", exemple: { en: "As far as I know, it's free.", fr: "Autant que je sache, c'est gratuit." } },
    { id: "en.point-of-view", en: "point of view", fr: "point de vue", exemple: { en: "I understand your point of view.", fr: "Je comprends votre point de vue." } },
  ],
  grammaire: `## Donner son avis
- *I think…*, *I believe…*, *I feel that…*
- *In my opinion,…* — jamais « according to me » : *according to* s'emploie pour les autres.
- *If you ask me,…* — si tu veux mon avis

## D'accord ?
| Accord | Désaccord poli |
|---|---|
| *I agree.* | *I see your point, but…* |
| *Exactly!* | *I'm not sure about that.* |
| *You're right.* | *I'm afraid I don't agree.* |

*You're wrong* est très direct : les anglophones adoucissent presque toujours.

## Nuancer
- *a bit*, *rather*, *quite* : plutôt
- *It's not exactly cheap.* — Ce n'est pas vraiment donné.
- *more or less* — plus ou moins`,
  exercices: [
    { type: "trous", question: "I ___ with you.", indice: "suis d'accord", reponses: ["agree"] },
    { type: "paires", paires: [["in my opinion", "à mon avis"], ["I agree with you", "je suis d'accord avec toi"], ["disagree", "ne pas être d'accord"], ["it depends on", "ça dépend de"], ["on the other hand", "d'un autre côté"]] },
    { type: "trous", question: "It depends ___ the weather.", indice: "préposition", reponses: ["on"] },
    { type: "ordre", question: "À mon avis, c'est trop cher.", mots: ["In", "my", "opinion,", "it's", "too", "expensive."], reponses: ["In my opinion, it's too expensive."] },
    { type: "traduction", sens: "fr-en", question: "À mon avis, c'est une erreur.", reponses: ["In my opinion, it's a mistake. / In my opinion, it is an error. / In my opinion, it is a mistake."] },
    { type: "dictee", audio: "I agree with you on this point.", traduction: "Je suis d'accord avec toi sur ce point.", reponses: ["I agree with you on this point."] },
    { type: "traduction", sens: "fr-en", question: "Tu as raison.", reponses: ["You're right. / You are right."] },
    { type: "ecoute", audio: "I'm afraid I disagree.", traduction: "Je crains de ne pas être d'accord.", options: ["I'm afraid I disagree.", "It depends on the weather.", "On the other hand, it's safer."], reponse: "I'm afraid I disagree." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je suis d'accord. »", options: ["I agree.", "I am agree.", "I'm agreed with."], reponse: "I agree." },
    { type: "ordre", question: "Je comprends votre point de vue.", mots: ["I", "understand", "your", "point", "of", "view."], reponses: ["I understand your point of view."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Désaccord poli :", options: ["I see your point, but I'm not sure.", "You're totally wrong.", "No, that's stupid."], reponse: "I see your point, but I'm not sure." },
    { type: "dictee", audio: "As far as I know, it's free.", traduction: "Autant que je sache, c'est gratuit.", reponses: ["As far as I know, it's free. / As far as I know, it is free."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« selon moi »", options: ["in my opinion", "according to me", "after me"], reponse: "in my opinion" },
  ],
});
