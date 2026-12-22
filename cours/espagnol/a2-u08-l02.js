Cours.lecon("espagnol", {
  id: "a2-u08-l02",
  titre: "Ya, todavía, también, tampoco",
  objectifs: ["Placer ya et todavía", "Répondre también ou tampoco", "Nuancer une phrase"],
  vocabulaire: [
    { id: "es.ya-no", en: "ya no", fr: "ne… plus", exemple: { en: "Ya no vivo en París.", fr: "Je n'habite plus à Paris." } },
    { id: "es.todavia", en: "todavía", fr: "encore / toujours", exemple: { en: "Todavía estoy en la oficina.", fr: "Je suis encore au bureau." } },
    { id: "es.tambien", en: "también", fr: "aussi", exemple: { en: "Yo también quiero ir.", fr: "Moi aussi, je veux y aller." } },
    { id: "es.tampoco", en: "tampoco", fr: "non plus", exemple: { en: "Yo tampoco lo sé.", fr: "Moi non plus, je ne le sais pas." } },
    { id: "es.casi", en: "casi", fr: "presque", exemple: { en: "Son casi las doce.", fr: "Il est presque midi." } },
    { id: "es.solo", en: "solo", fr: "seulement", exemple: { en: "Solo tengo diez euros.", fr: "J'ai seulement dix euros." } },
  ],
  grammaire: `## Ya et todavía
| Mot | Sens | Exemple |
|---|---|---|
| ya | déjà, ça y est | *Ya he comido.* |
| ya no | ne… plus | *Ya no fumo.* |
| todavía / aún | encore | *Todavía llueve.* |
| todavía no | pas encore | *Todavía no ha llegado.* |

## También, tampoco
- *Tengo hambre. — Yo **también**.*
- *No tengo hambre. — Yo **tampoco**.*
- désaccord : *Yo **sí**.* / *Yo **no**.*

## Muy ou mucho ?
*muy* + adjectif : *muy bueno* ; *mucho* + nom ou après un verbe : *trabajo mucho*.`,
  exercices: [
    { type: "trous", question: "___ no fumo.", indice: "ne… plus", reponses: ["Ya"] },
    { type: "paires", paires: [["ya no", "ne… plus"], ["todavía", "encore / toujours"], ["también", "aussi"], ["tampoco", "non plus"], ["casi", "presque"]] },
    { type: "trous", question: "« No me gusta. » « A mí ___. »", indice: "non plus", reponses: ["tampoco"] },
    { type: "ordre", question: "Je n'habite plus à Paris.", mots: ["Ya", "no", "vivo", "en", "París."], reponses: ["Ya no vivo en París."] },
    { type: "traduction", sens: "fr-en", question: "Je n'habite plus ici.", reponses: ["Ya no vivo aquí."] },
    { type: "dictee", audio: "Todavía estoy en la oficina.", traduction: "Je suis encore au bureau.", reponses: ["Todavía estoy en la oficina."] },
    { type: "traduction", sens: "fr-en", question: "Il pleut encore.", reponses: ["Todavía llueve. / Aún llueve. / Todavía está lloviendo. / Sigue lloviendo."] },
    { type: "ecoute", audio: "Yo también quiero ir.", traduction: "Moi aussi, je veux y aller.", options: ["Yo también quiero ir.", "Yo tampoco lo sé.", "Son casi las doce."], reponse: "Yo también quiero ir." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« très fatigué »", options: ["muy cansado", "mucho cansado", "muy mucho cansado"], reponse: "muy cansado" },
    { type: "ordre", question: "J'ai seulement dix euros.", mots: ["Solo", "tengo", "diez", "euros."], reponses: ["Solo tengo diez euros."] },
    { type: "dictee", audio: "Son casi las doce.", traduction: "Il est presque midi.", reponses: ["Son casi las doce."] },
  ],
});
