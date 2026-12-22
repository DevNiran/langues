Cours.lecon("italien", {
  id: "a2-u02-l02",
  titre: "L'action et le décor",
  objectifs: ["Combiner imparfait et passé composé", "Distinguer décor et action", "Raconter une histoire courte"],
  vocabulaire: [
    { id: "it.mentre", en: "mentre", fr: "pendant que", exemple: { en: "Mentre mangiavo, è arrivato Luca.", fr: "Pendant que je mangeais, Luca est arrivé." } },
    { id: "it.quando", en: "quando", fr: "quand", exemple: { en: "Dormivo quando hai chiamato.", fr: "Je dormais quand tu as appelé." } },
    { id: "it.all-improvviso", en: "all'improvviso", fr: "soudain", exemple: { en: "All'improvviso si è spenta la luce.", fr: "Soudain, la lumière s'est éteinte." } },
    { id: "it.succedere", en: "succedere", fr: "arriver (se passer)", exemple: { en: "Che cosa è successo?", fr: "Que s'est-il passé ?" } },
    { id: "it.cadere", en: "cadere", fr: "tomber", exemple: { en: "È caduto dalla bici.", fr: "Il est tombé de vélo." } },
    { id: "it.percio", en: "perciò", fr: "donc / c'est pourquoi", exemple: { en: "Pioveva, perciò sono rimasto a casa.", fr: "Il pleuvait, donc je suis resté à la maison." } },
  ],
  grammaire: `## Décor et action
| Imparfait | Passato prossimo |
|---|---|
| *Pioveva.* | *Siamo usciti.* |
| *Dormivo…* | *…quando hai chiamato.* |
| *Mentre leggevo…* | *…è entrato Marco.* |

C'est le même réflexe qu'en français.

## Mentre + imparfait
Deux actions parallèles : *Mentre lui **cucinava**, io **leggevo**.*

## Sens qui bouge
- *sapevo* je savais / *ho saputo* j'ai appris
- *conoscevo* je connaissais / *ho conosciuto* j'ai rencontré`,
  exercices: [
    { type: "trous", question: "Mentre io ___ (dormire), hai chiamato.", indice: "dormais", reponses: ["dormivo"] },
    { type: "paires", paires: [["mentre", "pendant que"], ["quando", "quand"], ["all'improvviso", "soudain"], ["succedere", "arriver (se passer)"], ["cadere", "tomber"]] },
    { type: "trous", question: "Che cosa è ___? (succedere)", indice: "arrivé", reponses: ["successo"] },
    { type: "ordre", question: "Pendant que je mangeais, Luca est arrivé.", mots: ["Mentre", "mangiavo,", "è", "arrivato", "Luca."], reponses: ["Mentre mangiavo, è arrivato Luca."] },
    { type: "traduction", sens: "fr-en", question: "Je dormais quand tu es arrivé.", reponses: ["Dormivo quando sei arrivato. / Dormivo quando sei arrivata. / Stavo dormendo quando sei arrivato."] },
    { type: "dictee", audio: "Dormivo quando hai chiamato.", traduction: "Je dormais quand tu as appelé.", reponses: ["Dormivo quando hai chiamato."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai appris la nouvelle. »", options: ["Ho saputo la notizia.", "Sapevo la notizia.", "Conoscevo la notizia."], reponse: "Ho saputo la notizia." },
    { type: "ecoute", audio: "All'improvviso si è spenta la luce.", traduction: "Soudain, la lumière s'est éteinte.", options: ["All'improvviso si è spenta la luce.", "Che cosa è successo?", "È caduto dalla bici."], reponse: "All'improvviso si è spenta la luce." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le décor se met", options: ["à l'imparfait", "au passé composé", "au futur"], reponse: "à l'imparfait" },
    { type: "ordre", question: "Il pleuvait, donc je suis resté à la maison.", mots: ["Pioveva,", "perciò", "sono", "rimasto", "a", "casa."], reponses: ["Pioveva, perciò sono rimasto a casa."] },
    { type: "dictee", audio: "È caduto dalla bici.", traduction: "Il est tombé de vélo.", reponses: ["È caduto dalla bici."] },
  ],
});
