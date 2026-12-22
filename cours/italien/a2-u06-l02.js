Cours.lecon("italien", {
  id: "a2-u06-l02",
  titre: "Me lo, glielo",
  objectifs: ["Combiner deux pronoms", "Former glielo", "Les placer dans la phrase"],
  vocabulaire: [
    { id: "it.me-lo", en: "me lo", fr: "me le", exemple: { en: "Me lo dai?", fr: "Tu me le donnes ?" } },
    { id: "it.te-la", en: "te la", fr: "te la", exemple: { en: "Te la presto volentieri.", fr: "Je te la prête volontiers." } },
    { id: "it.glielo", en: "glielo", fr: "le lui / le leur", exemple: { en: "Glielo dico domani.", fr: "Je le lui dis demain." } },
    { id: "it.ce-ne", en: "ce ne", fr: "nous en", exemple: { en: "Ce ne parla spesso.", fr: "Il nous en parle souvent." } },
    { id: "it.prestare", en: "prestare", fr: "prêter", exemple: { en: "Mi presti la penna?", fr: "Tu me prêtes le stylo ?" } },
    { id: "it.spiegare", en: "spiegare", fr: "expliquer", exemple: { en: "Me lo puoi spiegare?", fr: "Peux-tu me l'expliquer ?" } },
  ],
  grammaire: `## Indirect + direct, et le i devient e
| | lo | la | li | le | ne |
|---|---|---|---|---|---|
| mi | *me lo* | *me la* | *me li* | *me le* | *me ne* |
| ti | *te lo* | *te la* | *te li* | *te le* | *te ne* |
| gli / le | *glielo* | *gliela* | *glieli* | *gliele* | *gliene* |
| ci | *ce lo* | *ce la* | *ce li* | *ce le* | *ce ne* |
| vi | *ve lo* | *ve la* | *ve li* | *ve le* | *ve ne* |

*glielo* : **un seul mot**, pour à lui, à elle, à eux.

## Avec l'infinitif et l'impératif
*Puoi dar**melo**? Di**mmelo**!* — Dis-le-moi !`,
  exercices: [
    { type: "trous", question: "___ lo dai? (à moi)", indice: "me", reponses: ["Me"] },
    { type: "paires", paires: [["me lo", "me le"], ["te la", "te la"], ["glielo", "le lui / le leur"], ["ce ne", "nous en"], ["prestare", "prêter"]] },
    { type: "trous", question: "(a Paolo, il libro) ___ do domani.", indice: "le lui", reponses: ["Glielo"] },
    { type: "ordre", question: "Tu me le donnes ?", mots: ["Me", "lo", "dai?"], reponses: ["Me lo dai?"] },
    { type: "traduction", sens: "fr-en", question: "Dis-le-moi !", reponses: ["Dimmelo!"] },
    { type: "dictee", audio: "Te la presto volentieri.", traduction: "Je te la prête volontiers.", reponses: ["Te la presto volentieri."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je te la prête. »", options: ["Te la presto.", "Ti la presto.", "La ti presto."], reponse: "Te la presto." },
    { type: "ecoute", audio: "Glielo dico domani.", traduction: "Je le lui dis demain.", options: ["Glielo dico domani.", "Ce ne parla spesso.", "Mi presti la penna?"], reponse: "Glielo dico domani." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Il nous en parle. »", options: ["Ce ne parla.", "Ci ne parla.", "Ne ci parla."], reponse: "Ce ne parla." },
    { type: "ordre", question: "Peux-tu me l'expliquer ?", mots: ["Me", "lo", "puoi", "spiegare?"], reponses: ["Me lo puoi spiegare?"] },
    { type: "dictee", audio: "Mi presti la penna?", traduction: "Tu me prêtes le stylo ?", reponses: ["Mi presti la penna?"] },
  ],
});
