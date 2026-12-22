Cours.lecon("italien", {
  id: "c2-u01-l01",
  titre: "Humour et ironie",
  objectifs: ["Saisir l'ironie", "Comprendre les gestes", "Reconnaître des références"],
  vocabulaire: [
    { id: "it.la-battuta", en: "la battuta", fr: "la blague / la réplique", exemple: { en: "Era solo una battuta.", fr: "C'était juste une blague." } },
    { id: "it.bravo-furbo", en: "bravo furbo", fr: "gros malin (ironique)", exemple: { en: "Bravo furbo, e adesso?", fr: "Gros malin, et maintenant ?" } },
    { id: "it.il-gesto", en: "il gesto", fr: "le geste", exemple: { en: "Gli italiani parlano con i gesti.", fr: "Les Italiens parlent avec des gestes." } },
    { id: "it.gattopardesco", en: "gattopardesco", fr: "qui change tout pour ne rien changer", exemple: { en: "È una riforma gattopardesca.", fr: "C'est une réforme où tout change pour que rien ne change." } },
    { id: "it.la-bella-figura", en: "la bella figura", fr: "la bonne impression", exemple: { en: "Vuole fare bella figura.", fr: "Il veut faire bonne impression." } },
    { id: "it.figuriamoci", en: "figuriamoci", fr: "tu parles / pensez donc", exemple: { en: "Lui puntuale? Figuriamoci!", fr: "Lui, ponctuel ? Tu parles !" } },
  ],
  grammaire: `## L'ironie
- ***Bella** roba!* — C'est du joli !
- ***Complimenti!*** — Bravo… (reproche)
- *Sei **un genio**.* — Quel génie… (à celui qui a tout cassé)
- *Se mia nonna avesse le ruote, sarebbe una carriola.* — Avec des si, on mettrait Paris en bouteille. (littéralement : si ma grand-mère avait des roues, ce serait une brouette)

## Les gestes
| Geste | Sens |
|---|---|
| doigts réunis vers le haut | *Ma che vuoi?* — Mais qu'est-ce que tu veux ? |
| doigt qui tourne dans la joue | *Buono!* — Délicieux ! |
| main sous le menton, vers l'avant | *Non me ne frega niente.* — Je m'en fiche. |
| toucher du **fer** | contre le mauvais sort (*toccare ferro*) |

## Références
*Il Gattopardo* (Tomasi di Lampedusa), *Fantozzi* (l'employé malchanceux), *Pinocchio* : *Hai il naso lungo!*`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Bella roba! »", options: ["C'est du joli !", "Belle robe !", "Beau vol !"], reponse: "C'est du joli !" },
    { type: "paires", paires: [["la battuta", "la blague / la réplique"], ["bravo furbo", "gros malin (ironique)"], ["il gesto", "le geste"], ["gattopardesco", "qui change tout pour ne rien changer"], ["la bella figura", "la bonne impression"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« fare bella figura »", options: ["faire bonne impression", "faire un beau dessin", "avoir un beau visage"], reponse: "faire bonne impression" },
    { type: "ordre", question: "C'était juste une blague.", mots: ["Era", "solo", "una", "battuta."], reponses: ["Era solo una battuta."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Pour conjurer le sort, un Italien touche", options: ["du fer", "du bois seulement", "sa tête"], reponse: "du fer" },
    { type: "dictee", audio: "Bravo furbo, e adesso?", traduction: "Gros malin, et maintenant ?", reponses: ["Bravo furbo, e adesso?"] },
    { type: "trous", question: "Lui puntuale? ___!", indice: "tu parles", reponses: ["Figuriamoci"] },
    { type: "ecoute", audio: "Gli italiani parlano con i gesti.", traduction: "Les Italiens parlent avec des gestes.", options: ["Gli italiani parlano con i gesti.", "È una riforma gattopardesca.", "Vuole fare bella figura."], reponse: "Gli italiani parlano con i gesti." },
    { type: "traduction", sens: "fr-en", question: "C'était juste une blague.", reponses: ["Era solo una battuta. / Era solo uno scherzo."] },
    { type: "ordre", question: "Lui, ponctuel ? Tu parles !", mots: ["Lui", "puntuale?", "Figuriamoci!"], reponses: ["Lui puntuale? Figuriamoci!"] },
    { type: "dictee", audio: "Vuole fare bella figura.", traduction: "Il veut faire bonne impression.", reponses: ["Vuole fare bella figura."] },
  ],
});
