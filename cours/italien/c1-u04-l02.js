Cours.lecon("italien", {
  id: "c1-u04-l02",
  titre: "Les proverbes",
  objectifs: ["Retenir des proverbes", "Trouver l'équivalent français", "Les citer dans une conversation"],
  vocabulaire: [
    { id: "it.il-proverbio", en: "il proverbio", fr: "le proverbe", exemple: { en: "Conosci questo proverbio?", fr: "Tu connais ce proverbe ?" } },
    { id: "it.meglio-tardi-che-mai", en: "meglio tardi che mai", fr: "mieux vaut tard que jamais", exemple: { en: "Sei arrivato! Meglio tardi che mai.", fr: "Te voilà ! Mieux vaut tard que jamais." } },
    { id: "it.chi-dorme-non-piglia-pesci", en: "chi dorme non piglia pesci", fr: "l'avenir appartient à ceux qui se lèvent tôt", note: "« Qui dort n'attrape pas de poissons ».", exemple: { en: "Alzati! Chi dorme non piglia pesci.", fr: "Debout ! L'avenir appartient à ceux qui se lèvent tôt." } },
    { id: "it.piove-sul-bagnato", en: "piove sul bagnato", fr: "un malheur n'arrive jamais seul", note: "« Il pleut sur du mouillé ».", exemple: { en: "Anche la multa? Piove sul bagnato.", fr: "L'amende en plus ? Un malheur n'arrive jamais seul." } },
    { id: "it.l-abito-non-fa-il-monaco", en: "l'abito non fa il monaco", fr: "l'habit ne fait pas le moine", exemple: { en: "Attento, l'abito non fa il monaco.", fr: "Attention, l'habit ne fait pas le moine." } },
    { id: "it.il-saggio", en: "il saggio", fr: "le sage / l'essai", exemple: { en: "Mia nonna era una donna saggia.", fr: "Ma grand-mère était une femme sage." } },
  ],
  grammaire: `## Avec leur équivalent
| Italien | Français |
|---|---|
| *Tra il dire e il fare c'è di mezzo il mare.* | Entre dire et faire, il y a un monde. |
| *Chi va piano va sano e va lontano.* | Qui veut voyager loin ménage sa monture. |
| *Chi trova un amico trova un tesoro.* | Qui trouve un ami trouve un trésor. |
| *Non è tutto oro quello che luccica.* | Tout ce qui brille n'est pas or. |
| *A caval donato non si guarda in bocca.* | À cheval donné on ne regarde pas les dents. |
| *Can che abbaia non morde.* | Chien qui aboie ne mord pas. |

## Leur grammaire
- ***Chi*** + singulier = « celui qui » : *Chi **cerca** trova.*
- des finales tombent, pour le rythme : *caval(lo), can(e)*

## Les amener
*Come si suol dire…* — comme on dit ; *Il proverbio dice che…* ; on ne dit souvent que la **première** moitié : *Eh, chi dorme…*`,
  exercices: [
    { type: "trous", question: "Meglio ___ che mai.", indice: "tard", reponses: ["tardi"] },
    { type: "paires", paires: [["il proverbio", "le proverbe"], ["meglio tardi che mai", "mieux vaut tard que jamais"], ["chi dorme non piglia pesci", "l'avenir appartient à ceux qui se lèvent tôt"], ["piove sul bagnato", "un malheur n'arrive jamais seul"], ["l'abito non fa il monaco", "l'habit ne fait pas le moine"]] },
    { type: "trous", question: "Chi va ___ va sano e va lontano.", indice: "lentement", reponses: ["piano"] },
    { type: "ordre", question: "Tu connais ce proverbe ?", mots: ["Conosci", "questo", "proverbio?"], reponses: ["Conosci questo proverbio?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Can che abbaia non morde. »", options: ["Chien qui aboie ne mord pas.", "Le chien mord tout le monde.", "Il ne faut pas réveiller le chien."], reponse: "Chien qui aboie ne mord pas." },
    { type: "dictee", audio: "Sei arrivato! Meglio tardi che mai.", traduction: "Te voilà ! Mieux vaut tard que jamais.", reponses: ["Sei arrivato! Meglio tardi che mai."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Piove sul bagnato. »", options: ["Un malheur n'arrive jamais seul.", "Il pleut des cordes.", "Après la pluie, le beau temps."], reponse: "Un malheur n'arrive jamais seul." },
    { type: "ecoute", audio: "Alzati! Chi dorme non piglia pesci.", traduction: "Debout ! L'avenir appartient à ceux qui se lèvent tôt.", options: ["Alzati! Chi dorme non piglia pesci.", "Anche la multa? Piove sul bagnato.", "Attento, l'abito non fa il monaco."], reponse: "Alzati! Chi dorme non piglia pesci." },
    { type: "traduction", sens: "fr-en", question: "Qui cherche trouve.", reponses: ["Chi cerca trova."] },
    { type: "ordre", question: "Ma grand-mère était une femme sage.", mots: ["Mia", "nonna", "era", "una", "donna", "saggia."], reponses: ["Mia nonna era una donna saggia."] },
    { type: "dictee", audio: "Attento, l'abito non fa il monaco.", traduction: "Attention, l'habit ne fait pas le moine.", reponses: ["Attento, l'abito non fa il monaco."] },
  ],
});
