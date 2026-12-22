Cours.lecon("neerlandais", {
  id: "a1-u02-l05",
  titre: "L'alphabet et épeler",
  objectifs: ["Dire l'alphabet", "Épeler son nom", "Lire ij, oe, ui, eu"],
  vocabulaire: [
    { id: "nl.de-letter", en: "de letter", fr: "la lettre", exemple: { en: "Dat is een moeilijke letter.", fr: "C'est une lettre difficile." } },
    { id: "nl.spellen", en: "spellen", fr: "épeler", exemple: { en: "Kunt u dat spellen?", fr: "Pouvez-vous épeler ça ?" } },
    { id: "nl.de-naam", en: "de naam", fr: "le nom", exemple: { en: "Mijn naam is Jansen.", fr: "Mon nom est Jansen." } },
    { id: "nl.hoe-schrijf-je", en: "hoe schrijf je", fr: "comment écrit-on", exemple: { en: "Hoe schrijf je dat?", fr: "Comment écrit-on ça ?" } },
    { id: "nl.het-woord", en: "het woord", fr: "le mot", exemple: { en: "Dat woord ken ik niet.", fr: "Je ne connais pas ce mot." } },
    { id: "nl.de-muis", en: "de muis", fr: "la souris", exemple: { en: "De muis eet kaas.", fr: "La souris mange du fromage." } },
  ],
  grammaire: `## Quelques lettres
| Lettre | Se dit à peu près |
|---|---|
| E | « é » |
| G | « khé » |
| H | « ha » |
| J | « yé » |
| V | « vé » |
| W | « wé » |
| IJ | « èï » |

## Les combinaisons
| Écrit | Son | Exemple |
|---|---|---|
| **oe** | ou | *boek* |
| **ij, ei** | èï | *mijn, klein* |
| **ui** | entre « euil » et « aou » | *huis* |
| **eu** | eu | *deur* |
| **ou, au** | aou | *oud* |
| **g, ch** | r raclé, sans voix | *goed, acht* |

## Voyelle longue ou courte
*man* (court) / *maan* (long, la lune). Au pluriel, une seule lettre suffit en syllabe ouverte : *maan → manen* ; et on **double la consonne** pour garder le son court : *man → mannen*.

*IJ* prend deux majuscules : ***IJ**sland*.`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« oe » se lit", options: ["ou", "eu", "oé"], reponse: "ou" },
    { type: "paires", paires: [["de letter", "la lettre"], ["spellen", "épeler"], ["de naam", "le nom"], ["hoe schrijf je", "comment écrit-on"], ["het woord", "le mot"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Islande » s'écrit", options: ["IJsland", "Ijsland", "Ysland"], reponse: "IJsland" },
    { type: "ordre", question: "C'est une lettre difficile.", mots: ["Dat", "is", "een", "moeilijke", "letter."], reponses: ["Dat is een moeilijke letter."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "pluriel de « man »", options: ["mannen", "manen", "mans"], reponse: "mannen" },
    { type: "dictee", audio: "Kunt u dat spellen?", traduction: "Pouvez-vous épeler ça ?", reponses: ["Kunt u dat spellen?"] },
    { type: "trous", question: "Mijn ___ is Jansen.", indice: "nom", reponses: ["naam"] },
    { type: "ecoute", audio: "Mijn naam is Jansen.", traduction: "Mon nom est Jansen.", options: ["Mijn naam is Jansen.", "Hoe schrijf je dat?", "Dat woord ken ik niet."], reponse: "Mijn naam is Jansen." },
    { type: "traduction", sens: "fr-en", question: "Comment écrit-on ça ?", reponses: ["Hoe schrijf je dat?"] },
    { type: "ordre", question: "La souris mange du fromage.", mots: ["De", "muis", "eet", "kaas."], reponses: ["De muis eet kaas."] },
    { type: "dictee", audio: "Dat woord ken ik niet.", traduction: "Je ne connais pas ce mot.", reponses: ["Dat woord ken ik niet."] },
  ],
});
