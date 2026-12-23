Cours.lecon("italien", {
  id: "a2-u06-l01",
  titre: "Ne ho comprati due : ne au passé",
  objectifs: ["Utiliser ne au passé composé", "Accorder le participe", "Le combiner avec un pronom"],
  vocabulaire: [
    { id: "it.ne-ho-due", en: "ne ho due", fr: "j'en ai deux", exemple: { en: "Fratelli? Ne ho due.", fr: "Des frères ? J'en ai deux." } },
    { id: "it.averne-bisogno", en: "averne bisogno", fr: "en avoir besoin", exemple: { en: "Prendilo, ne ho bisogno domani.", fr: "Prends-le, j'en ai besoin demain." } },
    { id: "it.ne-ho-comprati", en: "ne ho comprati", fr: "j'en ai acheté (plusieurs)", exemple: { en: "Libri? Ne ho comprati tre.", fr: "Des livres ? J'en ai acheté trois." } },
    { id: "it.non-ne-ho-piu", en: "non ne ho più", fr: "je n'en ai plus", exemple: { en: "Zucchero? Non ne ho più.", fr: "Du sucre ? Je n'en ai plus." } },
    { id: "it.la-meta", en: "la metà", fr: "la moitié", exemple: { en: "Ne ho mangiata metà.", fr: "J'en ai mangé la moitié." } },
    { id: "it.ne-vale-la-pena", en: "ne vale la pena", fr: "ça en vaut la peine", exemple: { en: "È caro, ma ne vale la pena.", fr: "C'est cher, mais ça en vaut la peine." } },
  ],
  grammaire: `## Le participe s'accorde avec la quantité
| Question | Réponse |
|---|---|
| *Quante pizze hai mangiato?* | ***Ne** ho mangiat**e** due.* |
| | ***Ne** ho mangiat**a** una.* |
| *Quanti libri hai letto?* | ***Ne** ho lett**i** tanti.* |

Le français ne fait pas cet accord.

## « De cela » : pas d'accord
*Hai parlato del problema? — Sì, **ne** ho parlat**o** ieri.*

## Avec un autre pronom
*me ne, te ne, gliene, ce ne, ve ne* : ***Me ne** dai uno?* — Tu m'en donnes un ? ***Gliene** ho parlato.* — Je lui en ai parlé.`,
  exercices: [
    { type: "trous", question: "Caffè? ___ ho bevuti tre.", indice: "en", reponses: ["Ne"] },
    { type: "paires", paires: [["ne ho due", "j'en ai deux"], ["averne bisogno", "en avoir besoin"], ["ne ho comprati", "j'en ai acheté (plusieurs)"], ["non ne ho più", "je n'en ai plus"], ["la metà", "la moitié"]] },
    { type: "trous", question: "Pizze? Ne ho mangiat___ due.", indice: "accord", reponses: ["e"] },
    { type: "ordre", question: "Des frères ? J'en ai deux.", mots: ["Fratelli?", "Ne", "ho", "due."], reponses: ["Fratelli? Ne ho due."] },
    { type: "traduction", sens: "fr-en", question: "J'en ai besoin.", reponses: ["Ne ho bisogno."] },
    { type: "dictee", audio: "Prendilo, ne ho bisogno domani.", traduction: "Prends-le, j'en ai besoin demain.", reponses: ["Prendilo, ne ho bisogno domani."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Quante mele? » —", options: ["Ne ho comprate quattro.", "Ne ho comprato quattro.", "Ci ho comprate quattro."], reponse: "Ne ho comprate quattro." },
    { type: "ecoute", audio: "Libri? Ne ho comprati tre.", traduction: "Des livres ? J'en ai acheté trois.", options: ["Libri? Ne ho comprati tre.", "Zucchero? Non ne ho più.", "Ne ho mangiata metà."], reponse: "Libri? Ne ho comprati tre." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu m'en donnes un ? »", options: ["Me ne dai uno?", "Mi ne dai uno?", "Ne mi dai uno?"], reponse: "Me ne dai uno?" },
    { type: "ordre", question: "C'est cher, mais ça en vaut la peine.", mots: ["È", "caro,", "ma", "ne", "vale", "la", "pena."], reponses: ["È caro, ma ne vale la pena."] },
    { type: "dictee", audio: "Ne ho mangiata metà.", traduction: "J'en ai mangé la moitié.", reponses: ["Ne ho mangiata metà."] },
  ],
});
