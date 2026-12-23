Cours.lecon("italien", {
  id: "c2-u01-l01",
  titre: "Humour et ironie",
  objectifs: ["Saisir l'ironie", "Répondre avec humour", "Reconnaître des références"],
  vocabulaire: [
    { id: "it.la-battuta", en: "la battuta", fr: "la blague / la réplique", exemple: { en: "Era solo una battuta.", fr: "C'était juste une blague." } },
    { id: "it.bravo-furbo", en: "bravo furbo", fr: "gros malin (ironique)", exemple: { en: "Bravo furbo, e adesso?", fr: "Gros malin, et maintenant ?" } },
    { id: "it.gattopardesco", en: "gattopardesco", fr: "qui change tout pour ne rien changer", exemple: { en: "È una riforma gattopardesca.", fr: "C'est une réforme où tout change pour que rien ne change." } },
    { id: "it.figuriamoci", en: "figuriamoci", fr: "tu parles / pensez donc", exemple: { en: "Lui puntuale? Figuriamoci!", fr: "Lui, ponctuel ? Tu parles !" } },
    { id: "it.la-presa-in-giro", en: "la presa in giro", fr: "la moquerie", note: "De « prendere in giro ».", exemple: { en: "Sembra una presa in giro.", fr: "On dirait une plaisanterie." } },
    { id: "it.scherzare", en: "scherzare", fr: "plaisanter", exemple: { en: "Dai, stavo scherzando!", fr: "Allez, je plaisantais !" } },
  ],
  grammaire: `## Dire le contraire
| Phrase | Sens réel |
|---|---|
| ***Bella** roba!* | C'est du joli ! |
| ***Complimenti!*** | Bravo… (reproche) |
| *Sei **un genio**.* | Quel génie… (à celui qui a tout cassé) |
| ***Ci mancava solo questa!*** | Il ne manquait plus que ça ! |

## L'absurde
*Se mia nonna avesse le ruote, sarebbe una carriola.* — Avec des si, on mettrait Paris en bouteille. (littéralement : si ma grand-mère avait des roues, ce serait une brouette)

## Références
| Référence | Ce qu'on en dit |
|---|---|
| *Il Gattopardo* (Tomasi di Lampedusa) | *gattopardesco* : tout change, rien ne change |
| *Fantozzi* | l'employé malchanceux : *una giornata **fantozziana*** |
| *Pinocchio* | *Hai il naso lungo!* — Tu mens ! |

## Comment la repérer ?
Un adjectif trop beau, une voix traînante, un *eh* final : *Bravo, eh!*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Bella roba! »", options: ["C'est du joli !", "Belle robe !", "Beau vol !"], reponse: "C'est du joli !" },
    { type: "paires", paires: [["la battuta", "la blague / la réplique"], ["bravo furbo", "gros malin (ironique)"], ["gattopardesco", "qui change tout pour ne rien changer"], ["figuriamoci", "tu parles / pensez donc"], ["la presa in giro", "la moquerie"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« una giornata fantozziana »", options: ["une journée où tout rate", "une journée fantastique", "une journée de repos"], reponse: "une journée où tout rate" },
    { type: "ordre", question: "C'était juste une blague.", mots: ["Era", "solo", "una", "battuta."], reponses: ["Era solo una battuta."] },
    { type: "trous", question: "Lui puntuale? ___!", indice: "tu parles", reponses: ["Figuriamoci"] },
    { type: "dictee", audio: "Bravo furbo, e adesso?", traduction: "Gros malin, et maintenant ?", reponses: ["Bravo furbo, e adesso?"] },
    { type: "traduction", sens: "fr-en", question: "C'était juste une blague.", reponses: ["Era solo una battuta. / Era solo uno scherzo."] },
    { type: "ecoute", audio: "È una riforma gattopardesca.", traduction: "C'est une réforme où tout change pour que rien ne change.", options: ["È una riforma gattopardesca.", "Lui puntuale? Figuriamoci!", "Sembra una presa in giro."], reponse: "È una riforma gattopardesca." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Ci mancava solo questa! »", options: ["Il ne manquait plus que ça !", "Elle seule me manquait !", "Il en manque une !"], reponse: "Il ne manquait plus que ça !" },
    { type: "ordre", question: "Allez, je plaisantais !", mots: ["Dai,", "stavo", "scherzando!"], reponses: ["Dai, stavo scherzando!"] },
    { type: "dictee", audio: "Sembra una presa in giro.", traduction: "On dirait une plaisanterie.", reponses: ["Sembra una presa in giro."] },
  ],
});
