Cours.lecon("neerlandais", {
  id: "a2-u06-l02",
  titre: "Ik ga, ik zal : le futur",
  objectifs: ["Choisir entre trois futurs", "Conjuguer zullen", "Promettre"],
  vocabulaire: [
    { id: "nl.ik-ga", en: "ik ga", fr: "je vais (+ verbe)", exemple: { en: "Ik ga morgen zwemmen.", fr: "Demain, je vais nager." } },
    { id: "nl.ik-zal", en: "ik zal", fr: "je (+ futur)", exemple: { en: "Ik zal je helpen.", fr: "Je t'aiderai." } },
    { id: "nl.straks", en: "straks", fr: "tout à l'heure", exemple: { en: "Ik doe het straks.", fr: "Je le ferai tout à l'heure." } },
    { id: "nl.binnenkort", en: "binnenkort", fr: "bientôt", exemple: { en: "Binnenkort gaan we verhuizen.", fr: "Nous allons bientôt déménager." } },
    { id: "nl.beloven", en: "beloven", fr: "promettre", exemple: { en: "Ik beloof het je.", fr: "Je te le promets." } },
    { id: "nl.waarschijnlijk", en: "waarschijnlijk", fr: "probablement", exemple: { en: "Het gaat waarschijnlijk regenen.", fr: "Il va probablement pleuvoir." } },
  ],
  grammaire: `## Trois futurs
| Forme | Emploi | Exemple |
|---|---|---|
| présent + temps | le plus courant | *Ik kom **morgen**.* |
| **gaan** + infinitif | intention, évidence | *Ik **ga** koken.* |
| **zullen** + infinitif | promesse, prévision | *Ik **zal** bellen.* |

## Zullen
| | |
|---|---|
| ik, hij, zij | *zal* |
| jij, u | *zult / zal* |
| wij, jullie, zij | *zullen* |

## L'infinitif à la fin
*Ik **ga** morgen met Tim **zwemmen**.*

## Pas gaan deux fois
« Je vais y aller » → *Ik **ga** morgen.* (jamais « ik ga gaan » aux Pays-Bas ; en Flandre, on l'entend)

## Supposer
*Hij **zal** wel ziek zijn.* — Il doit être malade.`,
  exercices: [
    { type: "trous", question: "Ik ___ morgen zwemmen.", indice: "vais", reponses: ["ga"] },
    { type: "paires", paires: [["ik ga", "je vais (+ verbe)"], ["ik zal", "je (+ futur)"], ["straks", "tout à l'heure"], ["binnenkort", "bientôt"], ["beloven", "promettre"]] },
    { type: "traduction", sens: "fr-en", question: "Je t'aiderai.", reponses: ["Ik zal je helpen. / Ik zal jou helpen."] },
    { type: "ordre", question: "Demain, je vais nager.", mots: ["Ik", "ga", "morgen", "zwemmen."], reponses: ["Ik ga morgen zwemmen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Le plus naturel pour « Je viens demain. »", options: ["Ik kom morgen.", "Ik zal gaan komen morgen.", "Ik wil morgen kom."], reponse: "Ik kom morgen." },
    { type: "dictee", audio: "Ik zal je helpen.", traduction: "Je t'aiderai.", reponses: ["Ik zal je helpen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Hij zal wel ziek zijn. »", options: ["Il doit être malade.", "Il veut être malade.", "Il était malade."], reponse: "Il doit être malade." },
    { type: "ecoute", audio: "Ik doe het straks.", traduction: "Je le ferai tout à l'heure.", options: ["Ik doe het straks.", "Binnenkort gaan we verhuizen.", "Ik beloof het je."], reponse: "Ik doe het straks." },
    { type: "trous", question: "Wij ___ het niet vergeten. (zullen)", indice: "(futur)", reponses: ["zullen"] },
    { type: "ordre", question: "Il va probablement pleuvoir.", mots: ["Het", "gaat", "waarschijnlijk", "regenen."], reponses: ["Het gaat waarschijnlijk regenen."] },
    { type: "dictee", audio: "Ik beloof het je.", traduction: "Je te le promets.", reponses: ["Ik beloof het je."] },
  ],
});
