Cours.lecon("allemand", {
  id: "c1-u03-l01",
  titre: "Doch, mal, ja, halt",
  objectifs: ["Sentir les particules modales", "Les placer", "Nuancer comme un natif"],
  vocabulaire: [
    { id: "de.doch-c1-u03-l01", en: "doch", fr: "donc / voyons", exemple: { en: "Komm doch mit!", fr: "Viens donc avec nous !" } },
    { id: "de.mal", en: "mal", fr: "un peu / voir", exemple: { en: "Schau mal, wie schön!", fr: "Regarde un peu comme c'est beau !" } },
    { id: "de.ja", en: "ja", fr: "(tu vois bien)", exemple: { en: "Das ist ja toll!", fr: "Mais c'est super, ça !" } },
    { id: "de.halt-c1-u03-l01", en: "halt", fr: "que veux-tu / ben", exemple: { en: "Er ist halt noch jung.", fr: "Il est encore jeune, que veux-tu." } },
    { id: "de.eigentlich", en: "eigentlich", fr: "au fait / en fait", exemple: { en: "Wie heißt du eigentlich?", fr: "Au fait, comment t'appelles-tu ?" } },
    { id: "de.wohl", en: "wohl", fr: "sans doute", exemple: { en: "Sie ist wohl krank.", fr: "Elle est sans doute malade." } },
  ],
  grammaire: `## De petits mots, jamais accentués
Ils ne changent pas les faits, ils ajoutent une **attitude**.
| Particule | Effet | Exemple |
|---|---|---|
| **mal** | adoucit l'ordre | *Komm **mal** her.* |
| **doch** | encourage, contredit, rappelle | *Das weißt du **doch**!* (tu le sais bien !) |
| **ja** | évidence partagée, surprise | *Es schneit **ja**!* |
| **halt / eben** | résignation | *Das ist **eben** so.* |
| **denn** | intérêt, dans une question | *Was machst du **denn**?* |
| **eigentlich** | changement de sujet | *Hast du **eigentlich** Kinder?* |
| **wohl** | supposition | *Er schläft **wohl**.* |
| **schon** | rassure | *Das wird **schon**.* (ça va aller) |

## La place
Après le verbe et les pronoms : *Gib mir das **doch mal**!*

## Le test
Dites la phrase avec et sans : *Komm!* est un ordre, *Komm **doch mal**!* une invitation.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "La particule d'une question intéressée : *Was machst du ___?*", options: ["denn", "doch", "halt"], reponse: "denn" },
    { type: "paires", paires: [["doch", "donc / voyons"], ["mal", "un peu / voir"], ["ja", "(tu vois bien)"], ["halt", "que veux-tu / ben"], ["eigentlich", "au fait / en fait"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das wird schon. »", options: ["Ça va aller.", "C'est déjà fait.", "Ce sera trop tard."], reponse: "Ça va aller." },
    { type: "ordre", question: "Viens donc avec nous !", mots: ["Komm", "doch", "mit!"], reponses: ["Komm doch mit!"] },
    { type: "trous", question: "Schau ___, wie schön!", indice: "un peu", reponses: ["mal"] },
    { type: "dictee", audio: "Schau mal, wie schön!", traduction: "Regarde un peu comme c'est beau !", reponses: ["Schau mal, wie schön!"] },
    { type: "trous", question: "Komm ___ mit!", indice: "donc", reponses: ["doch"] },
    { type: "ecoute", audio: "Das ist ja toll!", traduction: "Mais c'est super, ça !", options: ["Das ist ja toll!", "Er ist halt noch jung.", "Wie heißt du eigentlich?"], reponse: "Das ist ja toll!" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das ist eben so. » exprime", options: ["la résignation", "la surprise", "la joie"], reponse: "la résignation" },
    { type: "ordre", question: "Elle est sans doute malade.", mots: ["Sie", "ist", "wohl", "krank."], reponses: ["Sie ist wohl krank."] },
    { type: "traduction", sens: "fr-en", question: "Au fait, comment t'appelles-tu ?", reponses: ["Wie heißt du eigentlich?"] },
    { type: "dictee", audio: "Wie heißt du eigentlich?", traduction: "Au fait, comment t'appelles-tu ?", reponses: ["Wie heißt du eigentlich?"] },
  ],
});
