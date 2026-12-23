Cours.lecon("neerlandais", {
  id: "b1-u08-l01",
  titre: "Ik ben aan het koken : être en train de",
  objectifs: ["Dire « être en train de »", "Employer zitten, staan, liggen, lopen te", "Le dire au passé"],
  vocabulaire: [
    { id: "nl.aan-het-koken-zijn", en: "aan het koken zijn", fr: "être en train de cuisiner", exemple: { en: "Ik ben aan het koken.", fr: "Je suis en train de cuisiner." } },
    { id: "nl.aan-het-koken", en: "aan het koken", fr: "en train de cuisiner", exemple: { en: "Papa is aan het koken.", fr: "Papa est en train de cuisiner." } },
    { id: "nl.zitten-te-lezen", en: "zitten te lezen", fr: "lire (assis)", exemple: { en: "Hij zit de krant te lezen.", fr: "Il est en train de lire le journal." } },
    { id: "nl.staan-te-wachten", en: "staan te wachten", fr: "attendre (debout)", exemple: { en: "Wij staan op de bus te wachten.", fr: "Nous attendons le bus." } },
    { id: "nl.liggen-te-slapen", en: "liggen te slapen", fr: "dormir (couché)", exemple: { en: "De baby ligt lekker te slapen.", fr: "Le bébé dort bien." } },
    { id: "nl.op-het-punt-staan", en: "op het punt staan", fr: "être sur le point de", exemple: { en: "Ik sta op het punt te vertrekken.", fr: "Je suis sur le point de partir." } },
  ],
  grammaire: `## Être en train de
| Forme | Exemple |
|---|---|
| *zijn + **aan het** + infinitif* | *Ze is **aan het bellen**.* |
| *zitten **te*** (assis) | *Ik **zit te** werken.* |
| *staan **te*** (debout) | *Hij **staat te** koken.* |
| *liggen **te*** (couché) | *Ze **ligt te** slapen.* |
| *lopen **te*** (en marchant, ou plainte) | *Hij **loopt te** zeuren.* (râler) |

Typiquement néerlandais : on dit **dans quelle position** !

## Le complément se glisse avant
*Ik ben **de afwas** aan het doen.* — *Ik zit **een boek** te lezen.*

## Au passé
- imparfait : *Ik **was** aan het koken. Ik **zat** te lezen.*
- parfait : *te* disparaît, deux infinitifs : *Ik heb **zitten lezen**.*

## Le présent simple suffit souvent
*Ik lees.* = je lis, ou je suis en train de lire.`,
  exercices: [
    { type: "trous", question: "Ik ben ___ het koken.", indice: "en train de", reponses: ["aan"] },
    { type: "paires", paires: [["aan het koken zijn", "être en train de cuisiner"], ["aan het koken", "en train de cuisiner"], ["zitten te lezen", "lire (assis)"], ["staan te wachten", "attendre (debout)"], ["liggen te slapen", "dormir (couché)"]] },
    { type: "traduction", sens: "fr-en", question: "Je suis en train de lire.", reponses: ["Ik ben aan het lezen. / Ik zit te lezen."] },
    { type: "ordre", question: "Je suis en train de cuisiner.", mots: ["Ik", "ben", "aan", "het", "koken."], reponses: ["Ik ben aan het koken."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Elle dort. » (couchée)", options: ["Ze ligt te slapen.", "Ze staat te slapen.", "Ze ligt slapen aan."], reponse: "Ze ligt te slapen." },
    { type: "dictee", audio: "Papa is aan het koken.", traduction: "Papa est en train de cuisiner.", reponses: ["Papa is aan het koken."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'étais en train de cuisiner. »", options: ["Ik was aan het koken.", "Ik heb aan het koken.", "Ik was te koken."], reponse: "Ik was aan het koken." },
    { type: "ecoute", audio: "Hij zit de krant te lezen.", traduction: "Il est en train de lire le journal.", options: ["Hij zit de krant te lezen.", "Wij staan op de bus te wachten.", "De baby ligt lekker te slapen."], reponse: "Hij zit de krant te lezen." },
    { type: "trous", question: "Wij ___ op de bus te wachten. (debout)", indice: "sommes", reponses: ["staan"] },
    { type: "ordre", question: "Je suis sur le point de partir.", mots: ["Ik", "sta", "op", "het", "punt", "te", "vertrekken."], reponses: ["Ik sta op het punt te vertrekken."] },
    { type: "dictee", audio: "De baby ligt lekker te slapen.", traduction: "Le bébé dort bien.", reponses: ["De baby ligt lekker te slapen."] },
  ],
});
