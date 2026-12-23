Cours.lecon("allemand", {
  id: "a1-u03-l03",
  titre: "Ich bin zwanzig : l'âge",
  objectifs: ["Demander l'âge", "Dire son âge", "Souhaiter un anniversaire"],
  vocabulaire: [
    { id: "de.wie-alt", en: "wie alt", fr: "quel âge", exemple: { en: "Wie alt bist du?", fr: "Quel âge as-tu ?" } },
    { id: "de.ich-bin-jahre-alt", en: "ich bin … Jahre alt", fr: "j'ai … ans", exemple: { en: "Ich bin dreißig Jahre alt.", fr: "J'ai trente ans." } },
    { id: "de.der-geburtstag", en: "der Geburtstag", fr: "l'anniversaire", exemple: { en: "Heute ist mein Geburtstag.", fr: "Aujourd'hui, c'est mon anniversaire." } },
    { id: "de.jung", en: "jung", fr: "jeune", exemple: { en: "Du bist noch sehr jung.", fr: "Tu es encore très jeune." } },
    { id: "de.alt", en: "alt", fr: "vieux, âgé", exemple: { en: "Unser Hund ist schon alt.", fr: "Notre chien est déjà vieux." } },
    { id: "de.das-jahr", en: "das Jahr", fr: "l'an, l'année", exemple: { en: "Das Baby ist ein Jahr alt.", fr: "Le bébé a un an." } },
  ],
  grammaire: `## L'âge avec être
L'allemand dit « je **suis** vingt ans vieux » :
| | |
|---|---|
| *Ich **bin** zwanzig (Jahre alt).* | J'ai vingt ans. |
| *Wie alt **bist** du?* | Quel âge as-tu ? |
| *Wie alt **sind** Sie?* | Quel âge avez-vous ? |
| *Mein Sohn **ist** drei.* | Mon fils a trois ans. |

*Jahre alt* peut tomber : *Ich bin zwanzig.* Jamais « ich habe zwanzig Jahre ».

## L'anniversaire
- *Alles Gute zum Geburtstag!* — Joyeux anniversaire !
- *Wann hast du Geburtstag?* — C'est quand, ton anniversaire ?
- *Ich habe **im** Mai Geburtstag.* — Mon anniversaire est en mai.

**Attention** : on ne souhaite **jamais** un anniversaire en avance, cela porte malheur !`,
  exercices: [
    { type: "trous", question: "Ich ___ dreißig Jahre alt.", indice: "ai", reponses: ["bin"] },
    { type: "paires", paires: [["wie alt", "quel âge"], ["ich bin … Jahre alt", "j'ai … ans"], ["der Geburtstag", "l'anniversaire"], ["jung", "jeune"], ["alt", "vieux, âgé"]] },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["Wie alt bist du?"] },
    { type: "ordre", question: "Quel âge as-tu ?", mots: ["Wie", "alt", "bist", "du?"], reponses: ["Wie alt bist du?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["Ich bin zwanzig. / Ich bin zwanzig Jahre alt."] },
    { type: "dictee", audio: "Ich bin dreißig Jahre alt.", traduction: "J'ai trente ans.", reponses: ["Ich bin dreißig Jahre alt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mon fils a trois ans. »", options: ["Mein Sohn ist drei.", "Mein Sohn hat drei.", "Mein Sohn hat drei Jahre alt."], reponse: "Mein Sohn ist drei." },
    { type: "ecoute", audio: "Heute ist mein Geburtstag.", traduction: "Aujourd'hui, c'est mon anniversaire.", options: ["Heute ist mein Geburtstag.", "Du bist noch sehr jung.", "Unser Hund ist schon alt."], reponse: "Heute ist mein Geburtstag." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Joyeux anniversaire ! »", options: ["Alles Gute zum Geburtstag!", "Gute Besserung!", "Guten Geburtstag!"], reponse: "Alles Gute zum Geburtstag!" },
    { type: "ordre", question: "Le bébé a un an.", mots: ["Das", "Baby", "ist", "ein", "Jahr", "alt."], reponses: ["Das Baby ist ein Jahr alt."] },
    { type: "dictee", audio: "Unser Hund ist schon alt.", traduction: "Notre chien est déjà vieux.", reponses: ["Unser Hund ist schon alt."] },
  ],
});
