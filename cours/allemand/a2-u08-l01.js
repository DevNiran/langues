Cours.lecon("allemand", {
  id: "a2-u08-l01",
  titre: "Komm! Kommen Sie!",
  objectifs: ["Donner un ordre", "Choisir la bonne personne", "Adoucir une demande"],
  vocabulaire: [
    { id: "de.komm", en: "komm", fr: "viens", exemple: { en: "Komm bitte schnell!", fr: "Viens vite, s'il te plaît !" } },
    { id: "de.kommen-sie", en: "kommen Sie", fr: "venez (poli)", exemple: { en: "Kommen Sie bitte herein.", fr: "Entrez, je vous prie." } },
    { id: "de.nimm", en: "nimm", fr: "prends", exemple: { en: "Nimm noch ein Stück Kuchen.", fr: "Reprends une part de gâteau." } },
    { id: "de.sei", en: "sei", fr: "sois", exemple: { en: "Sei bitte leise!", fr: "Ne fais pas de bruit, s'il te plaît !" } },
    { id: "de.wartet", en: "wartet", fr: "attendez (à des amis)", exemple: { en: "Wartet auf mich!", fr: "Attendez-moi !" } },
    { id: "de.vergiss-nicht", en: "vergiss nicht", fr: "n'oublie pas", exemple: { en: "Vergiss deinen Pass nicht!", fr: "N'oublie pas ton passeport !" } },
  ],
  grammaire: `## Trois formes
| À qui | Forme | Exemple |
|---|---|---|
| **du** | radical | *Komm! Mach das Fenster zu!* |
| **ihr** | comme au présent | *Kommt! Macht das!* |
| **Sie** | infinitif + Sie | *Kommen Sie!* |

## Avec du
- e → i / ie reste : ***Nimm**! **Iss**! **Lies**!*
- a → ä disparaît : ***Fahr** langsam!*
- radical en -t, -d : ***Warte**! **Rede**!*

## Sein
*Sei ruhig! Seid ruhig! Seien Sie ruhig!*

## Adoucir
*bitte* et *mal* : *Komm **mal** her!* — *Gib mir **bitte mal** das Salz.*

## Interdire
*Vergiss das **nicht**! Hab **keine** Angst!* (N'aie pas peur !)`,
  exercices: [
    { type: "trous", question: "___ (nehmen, du) noch Kuchen!", indice: "prends", reponses: ["Nimm"] },
    { type: "paires", paires: [["komm", "viens"], ["kommen Sie", "venez (poli)"], ["nimm", "prends"], ["sei", "sois"], ["wartet", "attendez (à des amis)"]] },
    { type: "trous", question: "___ Sie bitte herein! (kommen)", indice: "entrez", reponses: ["Kommen"] },
    { type: "ordre", question: "Viens vite, s'il te plaît !", mots: ["Komm", "bitte", "schnell!"], reponses: ["Komm bitte schnell!"] },
    { type: "traduction", sens: "fr-en", question: "Sois prudent !", reponses: ["Sei vorsichtig!"] },
    { type: "dictee", audio: "Kommen Sie bitte herein.", traduction: "Entrez, je vous prie.", reponses: ["Kommen Sie bitte herein."] },
    { type: "traduction", sens: "fr-en", question: "Attendez-moi ! (à des amis)", reponses: ["Wartet auf mich!"] },
    { type: "ecoute", audio: "Nimm noch ein Stück Kuchen.", traduction: "Reprends une part de gâteau.", options: ["Nimm noch ein Stück Kuchen.", "Sei bitte leise!", "Wartet auf mich!"], reponse: "Nimm noch ein Stück Kuchen." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« N'aie pas peur ! »", options: ["Hab keine Angst!", "Hab nicht Angst!", "Sei keine Angst!"], reponse: "Hab keine Angst!" },
    { type: "ordre", question: "N'oublie pas ton passeport !", mots: ["Vergiss", "deinen", "Pass", "nicht!"], reponses: ["Vergiss deinen Pass nicht!"] },
    { type: "dictee", audio: "Wartet auf mich!", traduction: "Attendez-moi !", reponses: ["Wartet auf mich!"] },
  ],
});
