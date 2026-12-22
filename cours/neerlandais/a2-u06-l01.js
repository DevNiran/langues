Cours.lecon("neerlandais", {
  id: "a2-u06-l01",
  titre: "Kom! Ik ga…",
  objectifs: ["Donner un ordre", "Parler de l'avenir", "Proposer avec zullen"],
  vocabulaire: [
    { id: "nl.kom", en: "kom", fr: "viens", exemple: { en: "Kom eens hier!", fr: "Viens un peu ici !" } },
    { id: "nl.ik-ga", en: "ik ga", fr: "je vais (+ verbe)", exemple: { en: "Ik ga morgen zwemmen.", fr: "Demain, je vais nager." } },
    { id: "nl.zullen-we", en: "zullen we", fr: "et si on", exemple: { en: "Zullen we iets drinken?", fr: "Et si on buvait quelque chose ?" } },
    { id: "nl.ik-zal", en: "ik zal", fr: "je (+ futur)", exemple: { en: "Ik zal je helpen.", fr: "Je t'aiderai." } },
    { id: "nl.wacht", en: "wacht", fr: "attends", exemple: { en: "Wacht even, ik kom!", fr: "Attends un peu, j'arrive !" } },
    { id: "nl.vergeet-niet", en: "vergeet niet", fr: "n'oublie pas", exemple: { en: "Vergeet je paspoort niet!", fr: "N'oublie pas ton passeport !" } },
  ],
  grammaire: `## L'impératif : le radical
***Kom! Wacht! Ga zitten!*** (assieds-toi) — une seule forme pour tu et vous.

Avec *u* : ***Komt u** binnen!* — Entrez !

*even, eens, maar* adoucissent : *Kom **maar** binnen.*

## Trois futurs
| Forme | Emploi | Exemple |
|---|---|---|
| présent + temps | le plus courant | *Ik kom morgen.* |
| **gaan** + infinitif | intention | *Ik **ga** koken.* |
| **zullen** + infinitif | promesse, prévision | *Ik **zal** bellen.* |

*zullen : ik zal, jij zult / zal, hij zal, wij zullen*

## Proposer
***Zullen we** gaan?* — On y va ? ***Zal ik** helpen?* — Tu veux que je t'aide ?

## Interdire
*Niet roken! — Doe dat niet!*`,
  exercices: [
    { type: "trous", question: "Ik ___ morgen zwemmen.", indice: "vais", reponses: ["ga"] },
    { type: "paires", paires: [["kom", "viens"], ["ik ga", "je vais (+ verbe)"], ["zullen we", "et si on"], ["ik zal", "je (+ futur)"], ["wacht", "attends"]] },
    { type: "trous", question: "___ we iets drinken?", indice: "et si on", reponses: ["Zullen"] },
    { type: "ordre", question: "Viens un peu ici !", mots: ["Kom", "eens", "hier!"], reponses: ["Kom eens hier!"] },
    { type: "traduction", sens: "fr-en", question: "Je t'aiderai.", reponses: ["Ik zal je helpen. / Ik zal jou helpen."] },
    { type: "dictee", audio: "Ik ga morgen zwemmen.", traduction: "Demain, je vais nager.", reponses: ["Ik ga morgen zwemmen."] },
    { type: "traduction", sens: "fr-en", question: "Attends un peu !", reponses: ["Wacht even!"] },
    { type: "ecoute", audio: "Zullen we iets drinken?", traduction: "Et si on buvait quelque chose ?", options: ["Zullen we iets drinken?", "Ik zal je helpen.", "Wacht even, ik kom!"], reponse: "Zullen we iets drinken?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Zal ik helpen? »", options: ["Tu veux que je t'aide ?", "Tu m'aideras ?", "Dois-tu aider ?"], reponse: "Tu veux que je t'aide ?" },
    { type: "ordre", question: "N'oublie pas ton passeport !", mots: ["Vergeet", "je", "paspoort", "niet!"], reponses: ["Vergeet je paspoort niet!"] },
    { type: "dictee", audio: "Wacht even, ik kom!", traduction: "Attends un peu, j'arrive !", reponses: ["Wacht even, ik kom!"] },
  ],
});
