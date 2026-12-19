Cours.lecon("allemand", {
  id: "a1-u01-l03",
  titre: "Les sons de l'allemand",
  objectifs: ["Prononcer les deux « ch » et le h aspiré", "Dire ü et ö, ei et ie", "Lire w, v, z, sch, st et sp"],
  vocabulaire: [
    { id: "de.ich", en: "ich", fr: "je", note: "« ch » après i, e, ü, ö : un souffle léger, langue collée au palais, comme un chat qui crache doucement.", exemple: { en: "Ich bin Anna.", fr: "Je suis Anna." } },
    { id: "de.buch", en: "das Buch", fr: "le livre", note: "« ch » après a, o, u : raclé au fond de la gorge, comme la jota espagnole.", exemple: { en: "Das Buch ist gut.", fr: "Le livre est bon." } },
    { id: "de.haus", en: "das Haus", fr: "la maison", note: "h aspiré + « au » = « aou » : « haous ».", exemple: { en: "Das Haus ist groß.", fr: "La maison est grande." } },
    { id: "de.wasser", en: "das Wasser", fr: "l'eau", note: "w = « v ». Et le -er final sonne presque comme un « a ».", exemple: { en: "Ein Wasser, bitte.", fr: "Une eau, s'il vous plaît." } },
    { id: "de.vater", en: "der Vater", fr: "le père", note: "v = « f » dans la plupart des mots allemands : « fater ».", exemple: { en: "Mein Vater heißt Peter.", fr: "Mon père s'appelle Peter." } },
    { id: "de.zeit", en: "die Zeit", fr: "le temps", note: "z = « ts » ; ei = « aï » : « tsaït ».", exemple: { en: "Ich habe keine Zeit.", fr: "Je n'ai pas le temps." } },
    { id: "de.liebe", en: "die Liebe", fr: "l'amour", note: "ie = « i » long. Ne pas confondre avec ei = « aï ».", exemple: { en: "Die Liebe ist schön.", fr: "L'amour, c'est beau." } },
    { id: "de.heute", en: "heute", fr: "aujourd'hui", note: "eu = « oï » : « hoïte ».", exemple: { en: "Heute ist Montag.", fr: "Aujourd'hui, c'est lundi." } },
    { id: "de.gruen", en: "grün", fr: "vert", note: "ü = le « u » français.", exemple: { en: "Das Auto ist grün.", fr: "La voiture est verte." } },
    { id: "de.schoen", en: "schön", fr: "beau / joli", note: "ö = le « eu » français. sch = « ch » français.", exemple: { en: "Berlin ist schön.", fr: "Berlin est beau." } },
    { id: "de.strasse", en: "die Straße", fr: "la rue", note: "st en début de mot = « cht » : « chtrasse ».", exemple: { en: "Die Straße ist lang.", fr: "La rue est longue." } },
    { id: "de.sprechen", en: "sprechen", fr: "parler", note: "sp en début de mot = « chp » : « chprèchen ».", exemple: { en: "Ich spreche Deutsch.", fr: "Je parle allemand." } },
  ],
  grammaire: `## Les deux « ch »
| Après | Son | Exemple |
|---|---|---|
| i, e, ü, ö, ä, consonne | souffle léger, langue en haut | *ich*, *nicht*, *Milch* |
| a, o, u, au | raclement au fond de la gorge | *Buch*, *acht*, *auch* |

Le « ch » allemand n'est **jamais** le « ch » français : celui-ci s'écrit **sch** (*schön*).

## Les voyelles qui n'existent pas en anglais
- **ü** = le « u » français : *grün*.
- **ö** = le « eu » français : *schön*.
- **ä** = « è » : *Mädchen*.
- **u** seul = « ou » : *gut* = « gout ».

Ces sons sont faciles pour un francophone : c'est un avantage !

## Les combinaisons de voyelles
| Écrit | Son | Exemple |
|---|---|---|
| ei | « aï » | *Zeit* |
| ie | « i » long | *Liebe* |
| eu, äu | « oï » | *heute* |
| au | « aou » | *Haus* |

## Les consonnes trompeuses
- **w** = « v » : *Wasser*. **v** = « f » : *Vater*.
- **z** = « ts » : *Zeit*.
- **h** en début de mot : soufflé (*Haus*). Après une voyelle, il la rend longue et ne se prononce pas (*gehen*).
- **st** et **sp** en début de mot : « cht » et « chp » (*Straße*, *sprechen*).
- **r** : raclé dans la gorge comme en français ; en fin de mot (-er), il sonne presque comme « a ».

## Le e final se prononce
*bitte*, *danke*, *heute* : un « e » faible, mais audible.`,
  exercices: [
    { type: "ecoute", audio: "ich", traduction: "je", options: ["ich", "ach"], reponse: "ich", explication: "Après i, le ch est un souffle léger." },
    { type: "ecoute", audio: "die Liebe", traduction: "l'amour", options: ["die Liebe", "die Leibe"], reponse: "die Liebe", explication: "ie = « i » ; ei = « aï »." },
    { type: "qcm", consigne: "Comment se prononce le w de « Wasser » ?", question: "das Wasser", audio: "das Wasser", options: ["comme un v", "comme le w anglais", "comme un f"], reponse: "comme un v" },
    { type: "qcm", consigne: "Comment se prononce « Zeit » ?", question: "die Zeit", audio: "die Zeit", options: ["« tsaït »", "« zéit »", "« tsit »"], reponse: "« tsaït »" },
    { type: "paires", paires: [["das Haus", "la maison"], ["das Buch", "le livre"], ["heute", "aujourd'hui"], ["grün", "vert"]] },
    { type: "dictee", audio: "schön", traduction: "beau / joli", reponses: ["schön / schoen"], explication: "Le son « eu » s'écrit ö. Sans clavier allemand, on peut écrire « oe »." },
    { type: "traduction", sens: "fr-en", question: "Une eau, s'il vous plaît.", reponses: ["Ein Wasser, bitte."] },
    { type: "ecoute", audio: "Heute ist Montag.", traduction: "Aujourd'hui, c'est lundi.", options: ["Heute ist Montag.", "Heute ist Mittwoch.", "Haus ist Montag."], reponse: "Heute ist Montag." },
    { type: "trous", question: "Mein ___ heißt Peter. (père)", indice: "père", reponses: ["Vater"] },
    { type: "qcm", consigne: "Comment se prononce le début de « Straße » ?", question: "die Straße", audio: "die Straße", options: ["« cht »", "« st »", "« ss »"], reponse: "« cht »" },
    { type: "dictee", audio: "Das Buch ist gut.", traduction: "Le livre est bon.", reponses: ["Das Buch ist gut."] },
    { type: "traduction", sens: "fr-en", question: "Je parle allemand.", reponses: ["Ich spreche Deutsch."], explication: "« Deutsch » (la langue) prend une majuscule : c'est un nom." },
    { type: "trous", question: "Ich habe keine ___. (temps)", indice: "temps", reponses: ["Zeit"] },
    { type: "dictee", audio: "Berlin ist schön.", traduction: "Berlin est beau.", reponses: ["Berlin ist schön. / Berlin ist schoen."] },
    { type: "traduction", sens: "en-fr", question: "Das Haus ist groß.", reponses: ["La maison est grande."] },
  ],
});
