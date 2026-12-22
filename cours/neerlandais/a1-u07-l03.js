Cours.lecon("neerlandais", {
  id: "a1-u07-l03",
  titre: "Ik sta op : les verbes séparables",
  objectifs: ["Reconnaître un verbe séparable", "Placer la particule", "Raconter sa journée"],
  vocabulaire: [
    { id: "nl.opstaan", en: "opstaan", fr: "se lever", exemple: { en: "Ik sta om zeven uur op.", fr: "Je me lève à sept heures." } },
    { id: "nl.opbellen", en: "opbellen", fr: "appeler (téléphone)", exemple: { en: "Ik bel je morgen op.", fr: "Je t'appelle demain." } },
    { id: "nl.meegaan", en: "meegaan", fr: "venir avec", exemple: { en: "Ga je mee naar de markt?", fr: "Tu viens au marché ?" } },
    { id: "nl.aankomen", en: "aankomen", fr: "arriver", exemple: { en: "De trein komt om tien uur aan.", fr: "Le train arrive à dix heures." } },
    { id: "nl.schoonmaken", en: "schoonmaken", fr: "nettoyer", exemple: { en: "Zaterdag maak ik het huis schoon.", fr: "Samedi, je nettoie la maison." } },
    { id: "nl.zich-wassen", en: "zich wassen", fr: "se laver", exemple: { en: "Hij wast zich met koud water.", fr: "Il se lave à l'eau froide." } },
  ],
  grammaire: `## La particule va à la fin
| Infinitif | Phrase |
|---|---|
| ***op**staan* | *Ik sta om zeven uur **op**.* |
| ***mee**gaan* | *Ga je **mee**?* |
| ***uit**gaan* | *We gaan vanavond **uit**.* |

La particule porte l'**accent** : *ÓPstaan*. Celles en *be-, ge-, ver-, ont-, her-* ne se séparent pas : *Ik **be**taal.*

## Avec un modal, tout reste collé
*Ik moet vroeg **opstaan**.*

## La routine
*wakker worden* (se réveiller), *ontbijten* (petit-déjeuner), *naar het werk gaan*, *koken* (cuisiner), *naar bed gaan*

## Se laver
*ik was **me**, jij wast **je**, hij wast **zich**, wij wassen **ons***. *Opstaan* n'est **pas** pronominal.`,
  exercices: [
    { type: "trous", question: "Ik sta om zeven uur ___.", indice: "particule de opstaan", reponses: ["op"] },
    { type: "paires", paires: [["opstaan", "se lever"], ["opbellen", "appeler (téléphone)"], ["meegaan", "venir avec"], ["aankomen", "arriver"], ["schoonmaken", "nettoyer"]] },
    { type: "trous", question: "Ga je ___?", indice: "particule de meegaan", reponses: ["mee"] },
    { type: "ordre", question: "Je me lève à sept heures.", mots: ["Ik", "sta", "om", "zeven", "uur", "op."], reponses: ["Ik sta om zeven uur op."] },
    { type: "traduction", sens: "fr-en", question: "Je me lève à huit heures.", reponses: ["Ik sta om acht uur op."] },
    { type: "dictee", audio: "Ik bel je morgen op.", traduction: "Je t'appelle demain.", reponses: ["Ik bel je morgen op."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Lequel est séparable ?", options: ["opbellen", "betalen", "vertellen"], reponse: "opbellen" },
    { type: "ecoute", audio: "Ga je mee naar de markt?", traduction: "Tu viens au marché ?", options: ["Ga je mee naar de markt?", "De trein komt om tien uur aan.", "Zaterdag maak ik het huis schoon."], reponse: "Ga je mee naar de markt?" },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Quelle phrase est correcte ?", options: ["Ik moet vroeg opstaan.", "Ik moet vroeg staan op.", "Ik moet op vroeg staan."], reponse: "Ik moet vroeg opstaan." },
    { type: "ordre", question: "Il se lave à l'eau froide.", mots: ["Hij", "wast", "zich", "met", "koud", "water."], reponses: ["Hij wast zich met koud water."] },
    { type: "dictee", audio: "Zaterdag maak ik het huis schoon.", traduction: "Samedi, je nettoie la maison.", reponses: ["Zaterdag maak ik het huis schoon."] },
  ],
});
