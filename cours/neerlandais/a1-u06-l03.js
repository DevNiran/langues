Cours.lecon("neerlandais", {
  id: "a1-u06-l03",
  titre: "Les questions",
  objectifs: ["Poser une question fermée", "Employer les mots interrogatifs", "Répondre"],
  vocabulaire: [
    { id: "nl.wie", en: "wie", fr: "qui", exemple: { en: "Wie is dat?", fr: "Qui est-ce ?" } },
    { id: "nl.wat", en: "wat", fr: "que / quoi", exemple: { en: "Wat wil je eten?", fr: "Que veux-tu manger ?" } },
    { id: "nl.waar", en: "waar", fr: "où", exemple: { en: "Waar woon je?", fr: "Où habites-tu ?" } },
    { id: "nl.wanneer", en: "wanneer", fr: "quand", exemple: { en: "Wanneer komt de trein?", fr: "Quand arrive le train ?" } },
    { id: "nl.waarom", en: "waarom", fr: "pourquoi", exemple: { en: "Waarom leer je Nederlands?", fr: "Pourquoi apprends-tu le néerlandais ?" } },
    { id: "nl.hoeveel", en: "hoeveel", fr: "combien", exemple: { en: "Hoeveel kinderen heb je?", fr: "Combien d'enfants as-tu ?" } },
  ],
  grammaire: `## Oui ou non : le verbe en tête
***Kom** je mee?* — *Ja, leuk! / Nee, sorry.*

## Les mots interrogatifs
| Mot | Sens |
|---|---|
| *wie* | qui |
| *wat* | quoi |
| *waar* | où |
| *waar … heen / naartoe* | vers où |
| *waar … vandaan* | d'où |
| *wanneer* | quand |
| *hoe* | comment |
| *waarom* | pourquoi |
| *hoeveel* | combien |
| *welk / welke* | quel (*welk* + het, *welke* + de) |

## Waar se coupe en deux
***Waar** ga je **naartoe**?* — Où vas-tu ? ***Waar** kom je **vandaan**?* — D'où viens-tu ?`,
  exercices: [
    { type: "trous", question: "___ woon je? In Gent.", indice: "où", reponses: ["Waar"] },
    { type: "paires", paires: [["wie", "qui"], ["wat", "que / quoi"], ["waar", "où"], ["wanneer", "quand"], ["waarom", "pourquoi"]] },
    { type: "trous", question: "___ is dat? Dat is Tim.", indice: "qui", reponses: ["Wie"] },
    { type: "ordre", question: "Qui est-ce ?", mots: ["Wie", "is", "dat?"], reponses: ["Wie is dat?"] },
    { type: "traduction", sens: "fr-en", question: "Pourquoi apprends-tu le néerlandais ?", reponses: ["Waarom leer je Nederlands? / Waarom leer jij Nederlands?"] },
    { type: "dictee", audio: "Wat wil je eten?", traduction: "Que veux-tu manger ?", reponses: ["Wat wil je eten?"] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Où vas-tu ? »", options: ["Waar ga je naartoe?", "Waar ga je vandaan?", "Wie ga je naartoe?"], reponse: "Waar ga je naartoe?" },
    { type: "ecoute", audio: "Waar woon je?", traduction: "Où habites-tu ?", options: ["Waar woon je?", "Wanneer komt de trein?", "Waarom leer je Nederlands?"], reponse: "Waar woon je?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« quelle maison » (het huis)", options: ["welk huis", "welke huis", "wie huis"], reponse: "welk huis" },
    { type: "ordre", question: "Combien d'enfants as-tu ?", mots: ["Hoeveel", "kinderen", "heb", "je?"], reponses: ["Hoeveel kinderen heb je?"] },
    { type: "dictee", audio: "Waarom leer je Nederlands?", traduction: "Pourquoi apprends-tu le néerlandais ?", reponses: ["Waarom leer je Nederlands?"] },
  ],
});
