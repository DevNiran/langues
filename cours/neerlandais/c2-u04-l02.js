Cours.lecon("neerlandais", {
  id: "c2-u04-l02",
  titre: "Een biertje, een kopje : le diminutif",
  objectifs: ["Former le diminutif", "Sentir ce qu'il ajoute", "Ne pas en abuser"],
  vocabulaire: [
    { id: "nl.het-meisje", en: "het meisje", fr: "la fille", exemple: { en: "Het meisje lacht.", fr: "La fille rit." } },
    { id: "nl.het-biertje", en: "het biertje", fr: "la petite bière", exemple: { en: "We nemen nog een biertje.", fr: "On prend encore une petite bière." } },
    { id: "nl.het-kopje", en: "het kopje", fr: "la tasse", exemple: { en: "Een kopje thee, graag.", fr: "Une tasse de thé, s'il vous plaît." } },
    { id: "nl.het-filmpje", en: "het filmpje", fr: "la petite vidéo", exemple: { en: "Heb je het filmpje gezien?", fr: "Tu as vu la petite vidéo ?" } },
    { id: "nl.een-momentje", en: "een momentje", fr: "un petit instant", exemple: { en: "Een momentje, alstublieft.", fr: "Un petit instant, s'il vous plaît." } },
    { id: "nl.het-cadeautje", en: "het cadeautje", fr: "le petit cadeau", exemple: { en: "Ik heb een cadeautje voor je.", fr: "J'ai un petit cadeau pour toi." } },
  ],
  grammaire: `## Le suffixe suit le son
| Fin du mot | Suffixe | Exemple |
|---|---|---|
| cas général | **-je** | *huisje, kopje* |
| voyelle longue ; long + l, n, r | **-tje** | *biertje, stoeltje* |
| voyelle brève + l, m, n, r, ng | **-etje** | *balletje, mannetje* |
| son long + m, ou -lm, -rm | **-pje** | *filmpje, boompje* |
| -ing | **-kje** | *koninkje* |

Toujours **het**, pluriel en **-s** : *de biertjes*.

## Petit ? Pas seulement
| Phrase | Idée |
|---|---|
| *een terrasje pakken* | le plaisir |
| *een momentje* | la modestie, la politesse |
| *mijn schatje* | la tendresse |
| *een raar mannetje* | le mépris |

## Des mots à part entière
*het meisje* (fille), *het toetje* (dessert), *het kaartje* (billet) n'ont plus de « grand » équivalent.

## Des adverbes aussi
*zachtjes* (tout doucement), *eventjes* (un tout petit moment), *netjes* (soigné)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "diminutif de « boom »", options: ["boompje", "boomtje", "boometje"], reponse: "boompje" },
    { type: "paires", paires: [["het meisje", "la fille"], ["het biertje", "la petite bière"], ["het kopje", "la tasse"], ["het filmpje", "la petite vidéo"], ["een momentje", "un petit instant"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "diminutif de « stoel »", options: ["stoeltje", "stoelje", "stoeletje"], reponse: "stoeltje" },
    { type: "ordre", question: "La fille rit.", mots: ["Het", "meisje", "lacht."], reponses: ["Het meisje lacht."] },
    { type: "traduction", sens: "fr-en", question: "Une tasse de thé, s'il vous plaît.", reponses: ["Een kopje thee, graag. / Een kopje thee, alstublieft. / Een kopje thee, alsjeblieft."] },
    { type: "dictee", audio: "We nemen nog een biertje.", traduction: "On prend encore une petite bière.", reponses: ["We nemen nog een biertje."] },
    { type: "trous", question: "___ meisje lacht.", indice: "la", reponses: ["Het"] },
    { type: "ecoute", audio: "Een kopje thee, graag.", traduction: "Une tasse de thé, s'il vous plaît.", options: ["Een kopje thee, graag.", "Heb je het filmpje gezien?", "Een momentje, alstublieft."], reponse: "Een kopje thee, graag." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« een terrasje pakken »", options: ["prendre un verre en terrasse", "construire une terrasse", "plier une chaise"], reponse: "prendre un verre en terrasse" },
    { type: "ordre", question: "J'ai un petit cadeau pour toi.", mots: ["Ik", "heb", "een", "cadeautje", "voor", "je."], reponses: ["Ik heb een cadeautje voor je."] },
    { type: "dictee", audio: "Een momentje, alstublieft.", traduction: "Un petit instant, s'il vous plaît.", reponses: ["Een momentje, alstublieft."] },
  ],
});
