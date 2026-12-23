Cours.lecon("espagnol", {
  id: "a2-u08-l03",
  titre: "También, tampoco, solo",
  objectifs: ["Répondre « moi aussi »", "Répondre « moi non plus »", "Exprimer un désaccord"],
  vocabulaire: [
    { id: "es.tambien", en: "también", fr: "aussi", exemple: { en: "Yo también quiero ir.", fr: "Moi aussi, je veux y aller." } },
    { id: "es.tampoco", en: "tampoco", fr: "non plus", exemple: { en: "Yo tampoco lo sé.", fr: "Moi non plus, je ne le sais pas." } },
    { id: "es.solo", en: "solo", fr: "seulement", exemple: { en: "Solo tengo diez euros.", fr: "J'ai seulement dix euros." } },
    { id: "es.yo-si", en: "yo sí", fr: "moi, si / moi, oui", exemple: { en: "Él no viene, pero yo sí.", fr: "Il ne vient pas, mais moi si." } },
    { id: "es.incluso", en: "incluso", fr: "même (y compris)", exemple: { en: "Trabaja incluso los domingos.", fr: "Il travaille même le dimanche." } },
    { id: "es.ni-ni", en: "ni … ni", fr: "ni … ni", exemple: { en: "No bebo ni té ni café.", fr: "Je ne bois ni thé ni café." } },
  ],
  grammaire: `## D'accord ou pas ?
| On me dit | Pareil | Différent |
|---|---|---|
| *Tengo hambre.* | *Yo **también**.* | *Yo **no**.* |
| *No tengo hambre.* | *Yo **tampoco**.* | *Yo **sí**.* |

## Yo ou a mí ?
La réponse suit la phrase de départ :
- ***Yo** trabajo mucho. — **Yo** también.*
- ***Me gusta** el té. — **A mí** también.*

## Tampoco devant ou derrière
***Tampoco** lo sé.* = ***No** lo sé **tampoco**.* : devant le verbe, *no* disparaît, comme avec *nunca*.

## Ne… que
***Solo** quiero agua.* = ***No** quiero **más que** agua.* — Je ne veux que de l'eau.`,
  exercices: [
    { type: "trous", question: "« No me gusta. » « A mí ___. »", indice: "non plus", reponses: ["tampoco"] },
    { type: "paires", paires: [["también", "aussi"], ["tampoco", "non plus"], ["solo", "seulement"], ["yo sí", "moi, si / moi, oui"], ["incluso", "même (y compris)"]] },
    { type: "trous", question: "« Tengo sed. » « Yo ___. »", indice: "aussi", reponses: ["también"] },
    { type: "ordre", question: "Moi aussi, je veux y aller.", mots: ["Yo", "también", "quiero", "ir."], reponses: ["Yo también quiero ir."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Je n'ai pas faim. — Moi, si. »", options: ["Yo sí.", "Yo también.", "Yo si."], reponse: "Yo sí." },
    { type: "dictee", audio: "Yo tampoco lo sé.", traduction: "Moi non plus, je ne le sais pas.", reponses: ["Yo tampoco lo sé."] },
    { type: "traduction", sens: "fr-en", question: "J'ai seulement dix euros.", reponses: ["Solo tengo diez euros. / Tengo solo diez euros. / No tengo más que diez euros."] },
    { type: "ecoute", audio: "Solo tengo diez euros.", traduction: "J'ai seulement dix euros.", options: ["Solo tengo diez euros.", "Él no viene, pero yo sí.", "Trabaja incluso los domingos."], reponse: "Solo tengo diez euros." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« ni thé ni café »", options: ["ni té ni café", "no té no café", "y té y café no"], reponse: "ni té ni café" },
    { type: "ordre", question: "Je ne bois ni thé ni café.", mots: ["No", "bebo", "ni", "té", "ni", "café."], reponses: ["No bebo ni té ni café."] },
    { type: "dictee", audio: "Trabaja incluso los domingos.", traduction: "Il travaille même le dimanche.", reponses: ["Trabaja incluso los domingos."] },
  ],
});
