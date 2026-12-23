Cours.lecon("espagnol", {
  id: "b1-u12-l01",
  titre: "Texte : perdu à Mexico",
  objectifs: ["Suivre un récit complet", "Repérer les deux passés", "Raconter à son tour"],
  vocabulaire: [
    { id: "es.perderse", en: "perderse", fr: "se perdre", exemple: { en: "Me perdí en el centro.", fr: "Je me suis perdu dans le centre." } },
    { id: "es.sin-bateria", en: "sin batería", fr: "sans batterie", exemple: { en: "Me quedé sin batería.", fr: "Je me suis retrouvé sans batterie." } },
    { id: "es.de-repente", en: "de repente", fr: "soudain", exemple: { en: "De repente empezó a llover.", fr: "Soudain, il s'est mis à pleuvoir." } },
    { id: "es.una-anciana", en: "una anciana", fr: "une vieille dame", exemple: { en: "Una anciana me ayudó.", fr: "Une vieille dame m'a aidé." } },
    { id: "es.acompanar", en: "acompañar", fr: "accompagner", exemple: { en: "Me acompañó hasta el metro.", fr: "Elle m'a accompagné jusqu'au métro." } },
    { id: "es.no-olvidare", en: "no olvidaré", fr: "je n'oublierai pas", exemple: { en: "Nunca olvidaré aquel día.", fr: "Je n'oublierai jamais ce jour-là." } },
  ],
  grammaire: `## Le texte
Touchez chaque phrase pour l'écouter. Essayez de comprendre avant de lire la traduction.

*Mi primer día en Ciudad de México me perdí.* *Hacía muchísimo calor y mi teléfono se había quedado sin batería.*

*Caminé durante casi dos horas, pero no lograba encontrar el hotel.* *Estaba tan cansado que ya no podía más.*

*De repente vi a una anciana que vendía mangos en la calle.* *Le pregunté dónde estaba el metro.*

*Ella sonrió y me dijo: «Primero siéntese un ratito».* *Me trajo un vaso de agua fresca y me regaló un mango.*

*Quise pagarle, pero no aceptó el dinero.* *Después me acompañó hasta la estación.*

*Han pasado muchos años, pero nunca olvidaré aquel día.*

## La traduction
Mon premier jour à Mexico, je me suis perdu. Il faisait extrêmement chaud et mon téléphone n'avait plus de batterie. J'ai marché pendant près de deux heures, mais je n'arrivais pas à trouver l'hôtel. J'étais si fatigué que je n'en pouvais plus. Soudain, j'ai vu une vieille dame qui vendait des mangues dans la rue. Je lui ai demandé où était le métro. Elle a souri et m'a dit : « Asseyez-vous d'abord un petit moment. » Elle m'a apporté un verre d'eau fraîche et m'a offert une mangue. J'ai voulu la payer, mais elle n'a pas accepté l'argent. Ensuite, elle m'a accompagné jusqu'à la station. Bien des années ont passé, mais je n'oublierai jamais ce jour-là.

## À remarquer
- décor à l'**imparfait** : *hacía calor, estaba cansado, vendía*
- actions au **prétérit** : *me perdí, vi, sonrió, me trajo*
- *vi **a** una anciana* — le petit *a* devant une personne
- *tan cansado **que*** — si fatigué que ; *ya no* — ne… plus
- *un **ratito*** — un petit moment, très mexicain`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "¿Por qué no podía más?", options: ["Estaba muy cansado.", "Tenía hambre.", "Estaba enfermo."], reponse: "Estaba muy cansado." },
    { type: "paires", paires: [["perderse", "se perdre"], ["sin batería", "sans batterie"], ["de repente", "soudain"], ["una anciana", "une vieille dame"], ["acompañar", "accompagner"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "¿Qué vendía la anciana?", options: ["mangos", "agua", "billetes de metro"], reponse: "mangos" },
    { type: "ordre", question: "Je me suis perdu dans le centre.", mots: ["Me", "perdí", "en", "el", "centro."], reponses: ["Me perdí en el centro."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "A-t-elle accepté l'argent ?", options: ["Non.", "Oui, un peu.", "Il ne lui en a pas proposé."], reponse: "Non." },
    { type: "dictee", audio: "Me quedé sin batería.", traduction: "Je me suis retrouvé sans batterie.", reponses: ["Me quedé sin batería."] },
    { type: "trous", question: "Vi ___ una anciana en la calle.", indice: "(devant une personne)", reponses: ["a"] },
    { type: "ecoute", audio: "De repente empezó a llover.", traduction: "Soudain, il s'est mis à pleuvoir.", options: ["De repente empezó a llover.", "Una anciana me ayudó.", "Me acompañó hasta el metro."], reponse: "De repente empezó a llover." },
    { type: "traduction", sens: "fr-en", question: "Je me suis perdu.", reponses: ["Me perdí. / Me he perdido."] },
    { type: "ordre", question: "Je n'oublierai jamais ce jour-là.", mots: ["Nunca", "olvidaré", "aquel", "día."], reponses: ["Nunca olvidaré aquel día."] },
    { type: "dictee", audio: "Me acompañó hasta el metro.", traduction: "Elle m'a accompagné jusqu'au métro.", reponses: ["Me acompañó hasta el metro."] },
  ],
});
