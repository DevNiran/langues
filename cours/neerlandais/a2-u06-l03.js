Cours.lecon("neerlandais", {
  id: "a2-u06-l03",
  titre: "Zullen we…? : proposer, inviter",
  objectifs: ["Proposer une sortie", "Offrir son aide", "Accepter ou refuser"],
  vocabulaire: [
    { id: "nl.zullen-we", en: "zullen we", fr: "et si on", exemple: { en: "Zullen we iets drinken?", fr: "Et si on buvait quelque chose ?" } },
    { id: "nl.zal-ik", en: "zal ik", fr: "veux-tu que je", exemple: { en: "Zal ik koffie zetten?", fr: "Tu veux que je fasse du café ?" } },
    { id: "nl.afspreken", en: "afspreken", fr: "se donner rendez-vous", exemple: { en: "We spreken om acht uur af.", fr: "On se donne rendez-vous à huit heures." } },
    { id: "nl.lijkt-me-leuk", en: "lijkt me leuk", fr: "ça me tente", exemple: { en: "Ja, dat lijkt me leuk!", fr: "Oui, ça me tente !" } },
    { id: "nl.helaas", en: "helaas", fr: "malheureusement", exemple: { en: "Helaas kan ik niet.", fr: "Malheureusement, je ne peux pas." } },
    { id: "nl.zin-hebben-in", en: "zin hebben in", fr: "avoir envie de", exemple: { en: "Heb je zin in een ijsje?", fr: "Tu as envie d'une glace ?" } },
  ],
  grammaire: `## Proposer
| Néerlandais | Français |
|---|---|
| ***Zullen we** gaan?* | On y va ? |
| ***Zal ik** helpen?* | Tu veux que je t'aide ? |
| ***Heb je zin om** te eten?* | Tu as envie de manger ? |
| ***Ga je mee?*** | Tu viens avec nous ? |

## Accepter
*Ja, leuk! — Goed idee! — Dat lijkt me gezellig! — Prima, tot dan!*

## Refuser gentiment
*Helaas, ik kan niet. — Sorry, ik heb al een afspraak. — Een andere keer, misschien?*

## L'agenda, objet sacré
Aux Pays-Bas, on passe rarement à l'improviste : on **spreekt af**, parfois des semaines à l'avance. *Wanneer kun jij?* — Quand es-tu libre ?`,
  exercices: [
    { type: "trous", question: "___ we iets drinken?", indice: "et si on", reponses: ["Zullen"] },
    { type: "paires", paires: [["zullen we", "et si on"], ["zal ik", "veux-tu que je"], ["afspreken", "se donner rendez-vous"], ["lijkt me leuk", "ça me tente"], ["helaas", "malheureusement"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Zal ik helpen? »", options: ["Tu veux que je t'aide ?", "Tu m'aideras ?", "Dois-tu aider ?"], reponse: "Tu veux que je t'aide ?" },
    { type: "ordre", question: "Et si on buvait quelque chose ?", mots: ["Zullen", "we", "iets", "drinken?"], reponses: ["Zullen we iets drinken?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour accepter :", options: ["Dat lijkt me leuk!", "Dat lijkt op mij!", "Ik lijk leuk!"], reponse: "Dat lijkt me leuk!" },
    { type: "dictee", audio: "Zal ik koffie zetten?", traduction: "Tu veux que je fasse du café ?", reponses: ["Zal ik koffie zetten?"] },
    { type: "trous", question: "Heb je ___ in een ijsje?", indice: "envie", reponses: ["zin"] },
    { type: "ecoute", audio: "We spreken om acht uur af.", traduction: "On se donne rendez-vous à huit heures.", options: ["We spreken om acht uur af.", "Ja, dat lijkt me leuk!", "Helaas kan ik niet."], reponse: "We spreken om acht uur af." },
    { type: "traduction", sens: "fr-en", question: "Malheureusement, je ne peux pas.", reponses: ["Helaas kan ik niet. / Helaas, ik kan niet. / Ik kan helaas niet."] },
    { type: "ordre", question: "Tu as envie d'une glace ?", mots: ["Heb", "je", "zin", "in", "een", "ijsje?"], reponses: ["Heb je zin in een ijsje?"] },
    { type: "dictee", audio: "Helaas kan ik niet.", traduction: "Malheureusement, je ne peux pas.", reponses: ["Helaas kan ik niet."] },
  ],
});
