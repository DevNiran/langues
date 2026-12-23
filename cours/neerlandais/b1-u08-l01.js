Cours.lecon("neerlandais", {
  id: "b1-u08-l01",
  titre: "Ik ben aan het koken",
  objectifs: ["Dire « être en train de »", "Employer zitten, staan, liggen, lopen te", "Dire « commencer à » et « continuer à »"],
  vocabulaire: [
    { id: "nl.aan-het-koken-zijn", en: "aan het koken zijn", fr: "être en train de cuisiner", exemple: { en: "Ik ben aan het koken.", fr: "Je suis en train de cuisiner." } },
    { id: "nl.zitten-te-lezen", en: "zitten te lezen", fr: "lire (assis)", exemple: { en: "Hij zit de krant te lezen.", fr: "Il est en train de lire le journal." } },
    { id: "nl.staan-te-wachten", en: "staan te wachten", fr: "attendre (debout)", exemple: { en: "Wij staan op de bus te wachten.", fr: "Nous attendons le bus." } },
    { id: "nl.blijven-slapen", en: "blijven slapen", fr: "rester dormir", exemple: { en: "Je mag vannacht blijven slapen.", fr: "Tu peux rester dormir cette nuit." } },
    { id: "nl.op-het-punt-staan", en: "op het punt staan", fr: "être sur le point de", exemple: { en: "Ik sta op het punt te vertrekken.", fr: "Je suis sur le point de partir." } },
    { id: "nl.beginnen-te", en: "beginnen te", fr: "commencer à", exemple: { en: "Het begint te regenen.", fr: "Il commence à pleuvoir." } },
    { id: "nl.laten-zien", en: "laten zien", fr: "montrer", exemple: { en: "Laat me de foto's zien.", fr: "Montre-moi les photos." } },
  ],
  grammaire: `## Être en train de
| Forme | Exemple |
|---|---|
| *zijn + **aan het** + infinitif* | *Ze is **aan het bellen**.* |
| *zitten **te*** (assis) | *Ik **zit te** werken.* |
| *staan **te*** (debout) | *Hij **staat te** koken.* |
| *liggen **te*** (couché) | *Ze **ligt te** slapen.* |
| *lopen **te*** (en marchant, ou plainte) | *Hij **loopt te** zeuren.* |

Le complément se glisse avant : *Ik ben **de afwas** aan het doen.*

Au parfait, *te* disparaît et on met deux infinitifs : *Ik heb **zitten lezen**.*

## Avec ou sans te
| Sans te | Avec te |
|---|---|
| *kunnen, moeten, willen, mogen, zullen* | *beginnen, proberen, hoeven* |
| *gaan, komen, blijven, laten* | *vergeten, durven* |
| *zien, horen* | *zitten, staan, liggen, lopen* |

## Hoeven : ne pas avoir besoin
*Je **hoeft** niet **te** wachten.* — Tu n'as pas besoin d'attendre. *Je **moet niet** wachten* veut dire « il ne faut pas attendre ».

## Laten
- *Ik laat mijn auto **repareren**.* — Je fais réparer ma voiture.
- ***Laten we** gaan!* — Allons-y !`,
  exercices: [
    { type: "trous", question: "Ik ben ___ het koken.", indice: "en train de", reponses: ["aan"] },
    { type: "paires", paires: [["aan het koken zijn", "être en train de cuisiner"], ["zitten te lezen", "lire (assis)"], ["staan te wachten", "attendre (debout)"], ["blijven slapen", "rester dormir"], ["op het punt staan", "être sur le point de"]] },
    { type: "trous", question: "Je hoeft niet ___ wachten.", indice: "(petit mot)", reponses: ["te"] },
    { type: "ordre", question: "Je suis en train de cuisiner.", mots: ["Ik", "ben", "aan", "het", "koken."], reponses: ["Ik ben aan het koken."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Allons-y ! »", options: ["Laten we gaan!", "Wij laten gaan!", "Laat gaan wij!"], reponse: "Laten we gaan!" },
    { type: "dictee", audio: "Hij zit de krant te lezen.", traduction: "Il est en train de lire le journal.", reponses: ["Hij zit de krant te lezen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu n'as pas besoin de venir. »", options: ["Je hoeft niet te komen.", "Je moet niet komen.", "Je mag niet komen."], reponse: "Je hoeft niet te komen." },
    { type: "ecoute", audio: "Wij staan op de bus te wachten.", traduction: "Nous attendons le bus.", options: ["Wij staan op de bus te wachten.", "Je mag vannacht blijven slapen.", "Ik sta op het punt te vertrekken."], reponse: "Wij staan op de bus te wachten." },
    { type: "traduction", sens: "fr-en", question: "Il commence à pleuvoir.", reponses: ["Het begint te regenen."] },
    { type: "ordre", question: "Montre-moi les photos.", mots: ["Laat", "me", "de", "foto's", "zien."], reponses: ["Laat me de foto's zien."] },
    { type: "dictee", audio: "Het begint te regenen.", traduction: "Il commence à pleuvoir.", reponses: ["Het begint te regenen."] },
  ],
});
