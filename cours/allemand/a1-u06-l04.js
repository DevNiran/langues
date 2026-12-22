Cours.lecon("allemand", {
  id: "a1-u06-l04",
  titre: "Les questions",
  objectifs: ["Poser une question fermée", "Employer les mots en w-", "Répondre"],
  vocabulaire: [
    { id: "de.wer", en: "wer", fr: "qui", exemple: { en: "Wer ist das?", fr: "Qui est-ce ?" } },
    { id: "de.was", en: "was", fr: "que / quoi", exemple: { en: "Was willst du essen?", fr: "Que veux-tu manger ?" } },
    { id: "de.wo", en: "wo", fr: "où", exemple: { en: "Wo wohnst du?", fr: "Où habites-tu ?" } },
    { id: "de.wann", en: "wann", fr: "quand", exemple: { en: "Wann kommt der Zug?", fr: "Quand arrive le train ?" } },
    { id: "de.warum", en: "warum", fr: "pourquoi", exemple: { en: "Warum lernst du Deutsch?", fr: "Pourquoi apprends-tu l'allemand ?" } },
    { id: "de.wie-viel", en: "wie viel", fr: "combien", exemple: { en: "Wie viel kostet das?", fr: "Combien ça coûte ?" } },
  ],
  grammaire: `## Oui ou non : le verbe en tête
***Kommst** du mit?* — *Ja. / Nein.*

## Mot en w- : le verbe en 2
| Mot | Sens |
|---|---|
| *wer* | qui |
| *was* | quoi |
| *wo / wohin / woher* | où / vers où / d'où |
| *wann* | quand |
| *wie* | comment |
| *warum* | pourquoi |
| *wie viel / wie viele* | combien (de) |
| *welcher, welche, welches* | quel |

## Le piège
***wer*** = **qui**, ***wo*** = **où**. (Rien à voir avec l'anglais *where*, *who* !)`,
  exercices: [
    { type: "trous", question: "___ wohnst du?", indice: "où", reponses: ["Wo"] },
    { type: "paires", paires: [["wer", "qui"], ["was", "que / quoi"], ["wo", "où"], ["wann", "quand"], ["warum", "pourquoi"]] },
    { type: "trous", question: "___ ist das? Das ist Paul.", indice: "qui", reponses: ["Wer"] },
    { type: "ordre", question: "Qui est-ce ?", mots: ["Wer", "ist", "das?"], reponses: ["Wer ist das?"] },
    { type: "traduction", sens: "fr-en", question: "Quand arrive le train ?", reponses: ["Wann kommt der Zug? / Wann kommt der Zug an?"] },
    { type: "dictee", audio: "Was willst du essen?", traduction: "Que veux-tu manger ?", reponses: ["Was willst du essen?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Où vas-tu ? »", options: ["Wohin gehst du?", "Woher gehst du?", "Wer gehst du?"], reponse: "Wohin gehst du?" },
    { type: "ecoute", audio: "Wo wohnst du?", traduction: "Où habites-tu ?", options: ["Wo wohnst du?", "Wann kommt der Zug?", "Warum lernst du Deutsch?"], reponse: "Wo wohnst du?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« combien d'enfants »", options: ["wie viele Kinder", "wie viel Kinder", "was Kinder"], reponse: "wie viele Kinder" },
    { type: "ordre", question: "Combien ça coûte ?", mots: ["Wie", "viel", "kostet", "das?"], reponses: ["Wie viel kostet das?"] },
    { type: "dictee", audio: "Warum lernst du Deutsch?", traduction: "Pourquoi apprends-tu l'allemand ?", reponses: ["Warum lernst du Deutsch?"] },
  ],
});
