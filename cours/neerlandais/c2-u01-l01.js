Cours.lecon("neerlandais", {
  id: "c2-u01-l01",
  titre: "Humour, ironie, franc-parler",
  objectifs: ["Comprendre l'humour direct", "Repérer l'ironie", "Ne pas se vexer"],
  vocabulaire: [
    { id: "nl.de-grap", en: "de grap", fr: "la blague", exemple: { en: "Het was maar een grapje.", fr: "C'était juste une petite blague." } },
    { id: "nl.eerlijk-gezegd", en: "eerlijk gezegd", fr: "franchement", exemple: { en: "Eerlijk gezegd vind ik het lelijk.", fr: "Franchement, je trouve ça laid." } },
    { id: "nl.lekker-belangrijk", en: "lekker belangrijk", fr: "on s'en fiche (ironique)", exemple: { en: "Te laat? Lekker belangrijk!", fr: "En retard ? On s'en fiche !" } },
    { id: "nl.leuk-hoor", en: "leuk hoor", fr: "très drôle (vexé)", exemple: { en: "Leuk hoor, heel leuk.", fr: "Très drôle, vraiment très drôle." } },
    { id: "nl.niet-verkeerd", en: "niet verkeerd", fr: "pas mal du tout", exemple: { en: "Die taart is niet verkeerd!", fr: "Il n'est pas mal du tout, ce gâteau !" } },
    { id: "nl.plagen", en: "plagen", fr: "taquiner", exemple: { en: "Mijn broer plaagt me altijd.", fr: "Mon frère me taquine toujours." } },
  ],
  grammaire: `## Le franc-parler
Dire ce qu'on pense est une marque de **respect** : *Dat staat je niet.* (ça ne te va pas) n'est pas une insulte.

## L'ironie
| Phrase | Traduction réelle |
|---|---|
| ***Lekker** dan!* | Super… (sarcastique) |
| ***Leuk hoor.*** | Très drôle. (vexé) |
| ***Interessant…*** | souvent : pas d'accord |
| *Niet verkeerd!* | excellent ! |
| *Nou, gezellig…* | quelle ambiance… |

## La modestie obligée
Se vanter passe mal : *Doe maar gewoon.* On répond à un compliment en le rapetissant : *Mooie jas! — O, die is al oud.*

## Se moquer de soi
L'autodérision ouvre toutes les portes ; se moquer des autres se fait avec *grapje!* (je plaisante !) juste après.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Leuk hoor. » dit sèchement", options: ["Très drôle… (vexé)", "Merci beaucoup", "J'adore"], reponse: "Très drôle… (vexé)" },
    { type: "paires", paires: [["de grap", "la blague"], ["eerlijk gezegd", "franchement"], ["lekker belangrijk", "on s'en fiche (ironique)"], ["leuk hoor", "très drôle (vexé)"], ["niet verkeerd", "pas mal du tout"]] },
    { type: "trous", question: "Het was maar een ___.", indice: "petite blague", reponses: ["grapje"] },
    { type: "ordre", question: "C'était juste une petite blague.", mots: ["Het", "was", "maar", "een", "grapje."], reponses: ["Het was maar een grapje."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Eerlijk gezegd… » annonce", options: ["une opinion franche", "un mensonge", "des excuses"], reponse: "une opinion franche" },
    { type: "dictee", audio: "Eerlijk gezegd vind ik het lelijk.", traduction: "Franchement, je trouve ça laid.", reponses: ["Eerlijk gezegd vind ik het lelijk."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Niet verkeerd! »", options: ["C'est excellent !", "C'est faux !", "Ce n'est pas grave !"], reponse: "C'est excellent !" },
    { type: "ecoute", audio: "Te laat? Lekker belangrijk!", traduction: "En retard ? On s'en fiche !", options: ["Te laat? Lekker belangrijk!", "Leuk hoor, heel leuk.", "Die taart is niet verkeerd!"], reponse: "Te laat? Lekker belangrijk!" },
    { type: "traduction", sens: "fr-en", question: "Franchement, je trouve ça beau.", reponses: ["Eerlijk gezegd vind ik het mooi."] },
    { type: "ordre", question: "Mon frère me taquine toujours.", mots: ["Mijn", "broer", "plaagt", "me", "altijd."], reponses: ["Mijn broer plaagt me altijd."] },
    { type: "dictee", audio: "Die taart is niet verkeerd!", traduction: "Il n'est pas mal du tout, ce gâteau !", reponses: ["Die taart is niet verkeerd!"] },
  ],
});
