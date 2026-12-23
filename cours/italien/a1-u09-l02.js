Cours.lecon("italien", {
  id: "a1-u09-l02",
  titre: "Quanto costa? : les prix",
  objectifs: ["Demander un prix", "Demander une quantité", "Payer"],
  vocabulaire: [
    { id: "it.quanto-costa", en: "quanto costa?", fr: "combien ça coûte ?", exemple: { en: "Quanto costa questa borsa?", fr: "Combien coûte ce sac ?" } },
    { id: "it.caro", en: "caro", fr: "cher", exemple: { en: "È troppo caro per me.", fr: "C'est trop cher pour moi." } },
    { id: "it.un-etto", en: "un etto", fr: "cent grammes", exemple: { en: "Un etto di prosciutto, per favore.", fr: "Cent grammes de jambon, s'il vous plaît." } },
    { id: "it.la-taglia", en: "la taglia", fr: "la taille (vêtement)", exemple: { en: "Che taglia porta?", fr: "Quelle taille faites-vous ?" } },
    { id: "it.pagare", en: "pagare", fr: "payer", exemple: { en: "Posso pagare con la carta?", fr: "Je peux payer par carte ?" } },
    { id: "it.lo-scontrino", en: "lo scontrino", fr: "le ticket de caisse", exemple: { en: "Ecco lo scontrino.", fr: "Voici le ticket de caisse." } },
  ],
  grammaire: `## Demander le prix
- *Quanto cost**a** la giacca?* / *Quanto cost**ano** le scarpe?*
- *Quant'è?* — Ça fait combien ?
- *Viene dieci euro.* — Ça fait dix euros.

Une virgule se dit *e* : 2,50 € = *due **e** cinquanta*.

## Les quantités
| Italien | Français |
|---|---|
| *un chilo di mele* | un kilo de pommes |
| *mezzo chilo* | un demi-kilo |
| *un etto* | 100 g |
| *un litro di latte* | un litre de lait |
| *una bottiglia d'acqua* | une bouteille d'eau |

## Avec le vendeur
- *Mi dica!* — Je vous écoute !
- *Altro? — Basta così, grazie.* — Autre chose ? — Ce sera tout, merci.
- *C'è uno sconto?* — Il y a une réduction ?

## Décider
*Lo prendo.* — Je le prends. *Ci penso.* — Je vais y réfléchir.`,
  exercices: [
    { type: "trous", question: "Quanto ___ le scarpe?", indice: "coûtent", reponses: ["costano"] },
    { type: "paires", paires: [["quanto costa?", "combien ça coûte ?"], ["caro", "cher"], ["un etto", "cent grammes"], ["la taglia", "la taille (vêtement)"], ["pagare", "payer"]] },
    { type: "traduction", sens: "fr-en", question: "C'est trop cher.", reponses: ["È troppo caro. / È troppo cara."] },
    { type: "ordre", question: "Combien coûte ce sac ?", mots: ["Quanto", "costa", "questa", "borsa?"], reponses: ["Quanto costa questa borsa?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« un etto »", options: ["100 g", "1 kg", "500 g"], reponse: "100 g" },
    { type: "dictee", audio: "È troppo caro per me.", traduction: "C'est trop cher pour moi.", reponses: ["È troppo caro per me."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je le prends. »", options: ["Lo prendo.", "Il prendo.", "Prendo ne."], reponse: "Lo prendo." },
    { type: "ecoute", audio: "Un etto di prosciutto, per favore.", traduction: "Cent grammes de jambon, s'il vous plaît.", options: ["Un etto di prosciutto, per favore.", "Che taglia porta?", "Posso pagare con la carta?"], reponse: "Un etto di prosciutto, per favore." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Basta così. »", options: ["Ce sera tout.", "C'est trop bas.", "Encore un peu."], reponse: "Ce sera tout." },
    { type: "ordre", question: "Voici le ticket de caisse.", mots: ["Ecco", "lo", "scontrino."], reponses: ["Ecco lo scontrino."] },
    { type: "dictee", audio: "Posso pagare con la carta?", traduction: "Je peux payer par carte ?", reponses: ["Posso pagare con la carta?"] },
  ],
});
