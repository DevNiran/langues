Cours.lecon("espagnol", {
  id: "a2-u08-l02",
  titre: "Ya, todavía : déjà, encore",
  objectifs: ["Placer ya et todavía", "Dire « ne… plus »", "Dire « pas encore »"],
  vocabulaire: [
    { id: "es.ya-no", en: "ya no", fr: "ne… plus", exemple: { en: "Ya no vivo en París.", fr: "Je n'habite plus à Paris." } },
    { id: "es.todavia", en: "todavía", fr: "encore / toujours", exemple: { en: "Todavía estoy en la oficina.", fr: "Je suis encore au bureau." } },
    { id: "es.aun", en: "aún", fr: "encore", note: "Synonyme de todavía ; « aun » sans accent = même.", exemple: { en: "Aún queda pan.", fr: "Il reste encore du pain." } },
    { id: "es.ya-voy", en: "ya voy", fr: "j'arrive !", exemple: { en: "¡Ya voy, un momento!", fr: "J'arrive, un instant !" } },
    { id: "es.otra-vez", en: "otra vez", fr: "encore une fois", exemple: { en: "¿Puedes repetirlo otra vez?", fr: "Peux-tu le répéter encore une fois ?" } },
    { id: "es.terminar", en: "terminar", fr: "finir", exemple: { en: "¿Ya has terminado?", fr: "Tu as déjà fini ?" } },
  ],
  grammaire: `## Quatre combinaisons
| Mot | Sens | Exemple |
|---|---|---|
| ya | déjà, ça y est | *Ya he comido.* |
| ya no | ne… plus | *Ya no fumo.* |
| todavía / aún | encore | *Todavía llueve.* |
| todavía no | pas encore | *Todavía no ha llegado.* |

## Question et réponses
*¿**Ya** has comido?*
- *Sí, **ya** he comido.* — Oui, j'ai déjà mangé.
- *No, **todavía no**.* — Non, pas encore.

## « Encore » a deux traductions
| Français | Espagnol |
|---|---|
| il pleut **encore** (ça continue) | ***todavía** llueve* |
| **encore** une fois (de nouveau) | ***otra** vez* |
| **encore** un café | ***otro** café* (sans « un » !) |

## Ya, le mot magique
*¡**Ya** está!* Ça y est ! — *¡**Ya** voy!* J'arrive ! — ***Ya** lo sé.* Je le sais bien.`,
  exercices: [
    { type: "trous", question: "___ no fumo.", indice: "ne… plus", reponses: ["Ya"] },
    { type: "paires", paires: [["ya no", "ne… plus"], ["todavía", "encore / toujours"], ["aún", "encore"], ["ya voy", "j'arrive !"], ["otra vez", "encore une fois"]] },
    { type: "traduction", sens: "fr-en", question: "Je n'habite plus ici.", reponses: ["Ya no vivo aquí."] },
    { type: "ordre", question: "Je n'habite plus à Paris.", mots: ["Ya", "no", "vivo", "en", "París."], reponses: ["Ya no vivo en París."] },
    { type: "traduction", sens: "fr-en", question: "Il pleut encore.", reponses: ["Todavía llueve. / Aún llueve. / Todavía está lloviendo. / Sigue lloviendo."] },
    { type: "dictee", audio: "Todavía estoy en la oficina.", traduction: "Je suis encore au bureau.", reponses: ["Todavía estoy en la oficina."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« encore un café »", options: ["otro café", "un otro café", "todavía café"], reponse: "otro café" },
    { type: "ecoute", audio: "Aún queda pan.", traduction: "Il reste encore du pain.", options: ["Aún queda pan.", "¡Ya voy, un momento!", "¿Puedes repetirlo otra vez?"], reponse: "Aún queda pan." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Tu as mangé ? — Pas encore. »", options: ["Todavía no.", "Ya no.", "No más."], reponse: "Todavía no." },
    { type: "ordre", question: "Tu as déjà fini ?", mots: ["¿Ya", "has", "terminado?"], reponses: ["¿Ya has terminado?"] },
    { type: "dictee", audio: "¿Puedes repetirlo otra vez?", traduction: "Peux-tu le répéter encore une fois ?", reponses: ["¿Puedes repetirlo otra vez?"] },
  ],
});
