Cours.lecon("anglais", {
  id: "b1-u01-l02",
  titre: "Just, already, yet, still",
  objectifs: ["Situer une action récente", "Placer just, already et yet", "Montrer sa surprise ou son impatience"],
  vocabulaire: [
    { id: "en.have-just", en: "have just", fr: "venir de", exemple: { en: "They've just left the office.", fr: "Ils viennent de quitter le bureau." } },
    { id: "en.already", en: "already", fr: "déjà", exemple: { en: "I've already seen this film.", fr: "J'ai déjà vu ce film." } },
    { id: "en.yet", en: "yet", fr: "déjà (question) / encore (négation)", note: "Toujours à la fin.", exemple: { en: "Have you finished yet?", fr: "As-tu déjà fini ?" } },
    { id: "en.not-yet", en: "not yet", fr: "pas encore", exemple: { en: "The shop hasn't opened yet.", fr: "Le magasin n'a pas encore ouvert." } },
    { id: "en.still-haven-t", en: "still haven't", fr: "toujours pas", exemple: { en: "They still haven't answered me.", fr: "Ils ne m'ont toujours pas répondu." } },
    { id: "en.lately", en: "lately", fr: "ces derniers temps", exemple: { en: "I haven't slept well lately.", fr: "Je ne dors pas bien ces derniers temps." } },
    { id: "en.book", en: "book", fr: "réserver", exemple: { en: "Have you booked the hotel yet?", fr: "As-tu déjà réservé l'hôtel ?" } },
    { id: "en.recently", en: "recently", fr: "récemment", exemple: { en: "He has recently changed jobs.", fr: "Il a récemment changé de travail." } },
  ],
  grammaire: `## Quatre petits mots
| Mot | Place | Exemple |
|---|---|---|
| just | entre have et le participe | *I've **just** eaten.* |
| already | entre have et le participe | *I've **already** eaten.* |
| yet | à la fin | *I haven't eaten **yet**.* |
| still | avant haven't | *I **still** haven't eaten.* |

## Deux façons de dire « déjà »
- question neutre : *Have you eaten **yet**?*
- surprise : *Have you **already** eaten?!* — Quoi, déjà ?
- expérience : *Have you **ever** eaten sushi?*

## Britannique et américain
Aux États-Unis, on entend souvent le prétérit : *I just ate.* *Did you eat yet?* Les deux sont corrects.`,
  exercices: [
    { type: "trous", question: "Have you finished ___?", indice: "déjà, en fin de question", reponses: ["yet"] },
    { type: "paires", paires: [["have just", "venir de"], ["already", "déjà"], ["yet", "déjà (question) / encore (négation)"], ["not yet", "pas encore"], ["still haven't", "toujours pas"]] },
    { type: "trous", question: "They've ___ left, you missed them by a minute.", indice: "viennent de", reponses: ["just"] },
    { type: "ordre", question: "Ils viennent de quitter le bureau.", mots: ["They've", "just", "left", "the", "office."], reponses: ["They've just left the office."] },
    { type: "trous", question: "I ___ haven't found my keys.", indice: "toujours pas", reponses: ["still"] },
    { type: "dictee", audio: "I've already seen this film.", traduction: "J'ai déjà vu ce film.", reponses: ["I've already seen this film. / I have already seen this film."] },
    { type: "traduction", sens: "fr-en", question: "J'ai déjà mangé.", reponses: ["I've already eaten. / I already ate. / I have already eaten."] },
    { type: "ecoute", audio: "Have you finished yet?", traduction: "As-tu déjà fini ?", options: ["Have you finished yet?", "The shop hasn't opened yet.", "They still haven't answered me."], reponse: "Have you finished yet?" },
    { type: "traduction", sens: "fr-en", question: "Je n'ai pas encore fini.", reponses: ["I haven't finished yet. / I'm not finished yet. / I have not finished yet. / I am not finished yet."] },
    { type: "ordre", question: "Il a récemment changé de travail.", mots: ["He", "has", "recently", "changed", "jobs."], reponses: ["He has recently changed jobs."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Où va « yet » ?", options: ["He hasn't called yet.", "He hasn't yet called me that.", "He yet hasn't called."], reponse: "He hasn't called yet." },
    { type: "dictee", audio: "Have you booked the hotel yet?", traduction: "As-tu déjà réservé l'hôtel ?", reponses: ["Have you booked the hotel yet?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Vous êtes surpris :", options: ["Have you already finished?", "Have you ever finished?", "Have you since finished?"], reponse: "Have you already finished?" },
  ],
});
