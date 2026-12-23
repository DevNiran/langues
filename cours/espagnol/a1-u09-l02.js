Cours.lecon("espagnol", {
  id: "a1-u09-l02",
  titre: "¿Cuánto cuesta? : les prix",
  objectifs: ["Demander un prix", "Parler de quantités", "Payer"],
  vocabulaire: [
    { id: "es.cuanto-cuesta", en: "¿cuánto cuesta?", fr: "combien ça coûte ?", exemple: { en: "¿Cuánto cuesta esta camisa?", fr: "Combien coûte cette chemise ?" } },
    { id: "es.caro", en: "caro", fr: "cher", exemple: { en: "Es demasiado caro.", fr: "C'est trop cher." } },
    { id: "es.barato", en: "barato", fr: "bon marché", exemple: { en: "Este mercado es barato.", fr: "Ce marché est bon marché." } },
    { id: "es.un-kilo-de", en: "un kilo de", fr: "un kilo de", exemple: { en: "Un kilo de tomates, por favor.", fr: "Un kilo de tomates, s'il vous plaît." } },
    { id: "es.la-tarjeta", en: "la tarjeta", fr: "la carte (bancaire)", exemple: { en: "¿Puedo pagar con tarjeta?", fr: "Puis-je payer par carte ?" } },
    { id: "es.la-talla", en: "la talla", fr: "la taille (vêtement)", exemple: { en: "¿Tiene una talla más grande?", fr: "Avez-vous une taille plus grande ?" } },
  ],
  grammaire: `## Demander le prix
| Chose | Question |
|---|---|
| une | *¿Cuánto **cuesta** el libro?* |
| plusieurs | *¿Cuánto **cuestan** los zapatos?* |
| au marché | *¿A cuánto están los tomates?* |
| au total | *¿Cuánto es?* |

2,50 € = *dos **con** cincuenta*.

## Les quantités
*un kilo de manzanas*, *medio kilo* (une livre), *cien gramos de queso*, *una botella de agua*, *una barra de pan* (une baguette)

## Au magasin
- *¿En qué puedo ayudarle?* — Que puis-je pour vous ?
- *Solo estoy mirando.* — Je regarde seulement.
- *¿Dónde están los probadores?* — Où sont les cabines ?
- *¿Algo más? — No, nada más.* — Autre chose ? — Non, c'est tout.

## Décider
*Me lo llevo.* — Je le prends.`,
  exercices: [
    { type: "trous", question: "¿Cuánto ___ los zapatos?", indice: "coûtent", reponses: ["cuestan"] },
    { type: "paires", paires: [["¿cuánto cuesta?", "combien ça coûte ?"], ["caro", "cher"], ["barato", "bon marché"], ["un kilo de", "un kilo de"], ["la tarjeta", "la carte (bancaire)"]] },
    { type: "trous", question: "¿Puedo pagar ___ tarjeta?", indice: "par", reponses: ["con"] },
    { type: "ordre", question: "Combien coûte cette chemise ?", mots: ["¿Cuánto", "cuesta", "esta", "camisa?"], reponses: ["¿Cuánto cuesta esta camisa?"] },
    { type: "traduction", sens: "fr-en", question: "C'est trop cher.", reponses: ["Es demasiado caro. / Es muy caro."] },
    { type: "dictee", audio: "Es demasiado caro.", traduction: "C'est trop cher.", reponses: ["Es demasiado caro."] },
    { type: "traduction", sens: "fr-en", question: "Combien ça coûte ?", reponses: ["¿Cuánto cuesta? / ¿Cuánto es? / ¿Cuánto vale?"] },
    { type: "ecoute", audio: "Este mercado es barato.", traduction: "Ce marché est bon marché.", options: ["Este mercado es barato.", "Un kilo de tomates, por favor.", "¿Puedo pagar con tarjeta?"], reponse: "Este mercado es barato." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je le prends. »", options: ["Me lo llevo.", "Lo tomo de mí.", "Me lo voy."], reponse: "Me lo llevo." },
    { type: "ordre", question: "Avez-vous une taille plus grande ?", mots: ["¿Tiene", "una", "talla", "más", "grande?"], reponses: ["¿Tiene una talla más grande?"] },
    { type: "dictee", audio: "¿Puedo pagar con tarjeta?", traduction: "Puis-je payer par carte ?", reponses: ["¿Puedo pagar con tarjeta?"] },
  ],
});
