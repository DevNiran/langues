Cours.lecon("italien", {
  id: "a2-u05-l01",
  titre: "Vieni, dimmi, fallo",
  objectifs: ["Donner un ordre à un ami", "Coller les pronoms", "Former l'impératif négatif"],
  vocabulaire: [
    { id: "it.vieni", en: "vieni", fr: "viens", exemple: { en: "Vieni qui, per favore.", fr: "Viens ici, s'il te plaît." } },
    { id: "it.dimmi", en: "dimmi", fr: "dis-moi", exemple: { en: "Dimmi la verità.", fr: "Dis-moi la vérité." } },
    { id: "it.fallo", en: "fallo", fr: "fais-le", exemple: { en: "Fallo subito, per favore.", fr: "Fais-le tout de suite, s'il te plaît." } },
    { id: "it.aspetta", en: "aspetta", fr: "attends", exemple: { en: "Aspetta un attimo!", fr: "Attends un instant !" } },
    { id: "it.non-toccare", en: "non toccare", fr: "ne touche pas", exemple: { en: "Non toccare quel vaso.", fr: "Ne touche pas ce vase." } },
    { id: "it.andiamo", en: "andiamo", fr: "allons-y / allons", exemple: { en: "Andiamo, è tardi!", fr: "Allons-y, il est tard !" } },
  ],
  grammaire: `## L'impératif
| | -are | -ere | -ire |
|---|---|---|---|
| tu | *parl**a*** | *prend**i*** | *dorm**i*** |
| voi | *parl**ate*** | *prend**ete*** | *dorm**ite*** |
| Lei | *parl**i*** | *prend**a*** | *dorm**a*** |

## Les très courts
*fa' (fare), di' (dire), da' (dare), va' (andare), sta' (stare)* — le pronom double sa consonne : *fa**mm**i, di**mm**i, da**ll**o*

## Interdire
- tu : ***non* + infinitif** — *Non **parlare**!*
- voi : *Non **parlate**!*

## Pronom collé
*Prendi**lo**! Aspetta**mi**!* Avec Lei, il reste devant : ***Mi** scusi.*`,
  exercices: [
    { type: "trous", question: "___ la verità! (di' + mi)", indice: "dis-moi", reponses: ["Dimmi"] },
    { type: "paires", paires: [["vieni", "viens"], ["dimmi", "dis-moi"], ["fallo", "fais-le"], ["aspetta", "attends"], ["non toccare", "ne touche pas"]] },
    { type: "trous", question: "Non ___ (parlare, tu)!", indice: "parle", reponses: ["parlare"] },
    { type: "ordre", question: "Viens ici, s'il te plaît.", mots: ["Vieni", "qui,", "per", "favore."], reponses: ["Vieni qui, per favore."] },
    { type: "traduction", sens: "fr-en", question: "Attends-moi !", reponses: ["Aspettami!"] },
    { type: "dictee", audio: "Dimmi la verità.", traduction: "Dis-moi la vérité.", reponses: ["Dimmi la verità."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "À une inconnue (Lei) :", options: ["Prenda questo.", "Prendi questo, signora.", "Prendere questo."], reponse: "Prenda questo." },
    { type: "ecoute", audio: "Fallo subito, per favore.", traduction: "Fais-le tout de suite, s'il te plaît.", options: ["Fallo subito, per favore.", "Aspetta un attimo!", "Non toccare quel vaso."], reponse: "Fallo subito, per favore." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ne touche pas ! » (tu)", options: ["Non toccare!", "Non tocca!", "Non tocchi tu!"], reponse: "Non toccare!" },
    { type: "ordre", question: "Allons-y, il est tard !", mots: ["Andiamo,", "è", "tardi!"], reponses: ["Andiamo, è tardi!"] },
    { type: "dictee", audio: "Non toccare quel vaso.", traduction: "Ne touche pas ce vase.", reponses: ["Non toccare quel vaso."] },
  ],
});
