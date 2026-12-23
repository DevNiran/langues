Cours.lecon("allemand", {
  id: "c2-u04-l03",
  titre: "Dass ou das, anscheinend ou scheinbar",
  objectifs: ["Éviter les fautes des natifs", "Distinguer les faux jumeaux", "Relire un texte"],
  vocabulaire: [
    { id: "de.anscheinend", en: "anscheinend", fr: "apparemment", exemple: { en: "Anscheinend hat er es vergessen.", fr: "Apparemment, il l'a oublié." } },
    { id: "de.scheinbar", en: "scheinbar", fr: "en apparence (seulement)", exemple: { en: "Das Problem ist nur scheinbar einfach.", fr: "Le problème n'est simple qu'en apparence." } },
    { id: "de.dasselbe", en: "dasselbe", fr: "le même (un seul objet)", exemple: { en: "Wir wohnen in demselben Haus.", fr: "Nous habitons la même maison." } },
    { id: "de.das-gleiche", en: "das gleiche", fr: "le même (identique)", exemple: { en: "Sie trägt das gleiche Kleid wie ich.", fr: "Elle porte la même robe que moi." } },
    { id: "de.seid", en: "seid", fr: "êtes (ihr)", exemple: { en: "Ihr seid zu früh.", fr: "Vous êtes en avance." } },
    { id: "de.die-rechtschreibung", en: "die Rechtschreibung", fr: "l'orthographe", exemple: { en: "Die deutsche Rechtschreibung ist logisch.", fr: "L'orthographe allemande est logique." } },
  ],
  grammaire: `## Das ou dass ?
Si l'on peut dire *dieses* ou *welches* : un seul **s**.
- *das Buch, **das** ich lese* (= *welches*)
- *Ich weiß, **dass** er kommt.*

## Les faux jumeaux
| | |
|---|---|
| *anscheinend* : c'est probable | *scheinbar* : c'est faux |
| *dasselbe* : le même objet | *das gleiche* : un objet identique |
| *seit* : depuis | *seid* : vous êtes |
| *wieder* : de nouveau | *wider* : contre |
| *der See* : le lac | *die See* : la mer |
| *das Band* : le ruban | *der Band* : le volume |

## Majuscule ou non ?
*heute **A**bend*, *am **A**bend*, mais *abend**s*** ; *etwas **S**chönes* ; *das **L**esen*

## La virgule
Obligatoire devant **toute** subordonnée : *Ich weiß**,** dass…*, *Der Mann**,** der…*`,
  exercices: [
    { type: "trous", question: "Ich weiß, ___ er kommt. (das / dass)", indice: "que", reponses: ["dass"] },
    { type: "paires", paires: [["anscheinend", "apparemment"], ["scheinbar", "en apparence (seulement)"], ["dasselbe", "le même (un seul objet)"], ["das gleiche", "le même (identique)"], ["seid", "êtes (ihr)"]] },
    { type: "trous", question: "Das Buch, ___ ich lese (das / dass)", indice: "que", reponses: ["das"] },
    { type: "ordre", question: "Apparemment, il l'a oublié.", mots: ["Anscheinend", "hat", "er", "es", "vergessen."], reponses: ["Anscheinend hat er es vergessen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Il semble malade, et il l'est sans doute :", options: ["Er ist anscheinend krank.", "Er ist scheinbar krank.", "Er ist schön krank."], reponse: "Er ist anscheinend krank." },
    { type: "dictee", audio: "Das Problem ist nur scheinbar einfach.", traduction: "Le problème n'est simple qu'en apparence.", reponses: ["Das Problem ist nur scheinbar einfach."] },
    { type: "trous", question: "Ihr ___ zu früh. (seit / seid)", indice: "êtes", reponses: ["seid"] },
    { type: "ecoute", audio: "Wir wohnen in demselben Haus.", traduction: "Nous habitons la même maison.", options: ["Wir wohnen in demselben Haus.", "Sie trägt das gleiche Kleid wie ich.", "Ihr seid zu früh."], reponse: "Wir wohnen in demselben Haus." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« die See »", options: ["la mer", "le lac", "la vue"], reponse: "la mer" },
    { type: "ordre", question: "L'orthographe allemande est logique.", mots: ["Die", "deutsche", "Rechtschreibung", "ist", "logisch."], reponses: ["Die deutsche Rechtschreibung ist logisch."] },
    { type: "dictee", audio: "Ihr seid zu früh.", traduction: "Vous êtes en avance.", reponses: ["Ihr seid zu früh."] },
  ],
});
