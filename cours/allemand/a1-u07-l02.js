Cours.lecon("allemand", {
  id: "a1-u07-l02",
  titre: "Les jours et les mois",
  objectifs: ["Dire le jour", "Donner une date", "Choisir am, im, um"],
  vocabulaire: [
    { id: "de.montag", en: "Montag", fr: "lundi", exemple: { en: "Am Montag habe ich frei.", fr: "Lundi, je suis en congé." } },
    { id: "de.das-wochenende", en: "das Wochenende", fr: "le week-end", exemple: { en: "Am Wochenende schlafen wir lange.", fr: "Le week-end, nous dormons longtemps." } },
    { id: "de.januar", en: "Januar", fr: "janvier", exemple: { en: "Im Januar schneit es oft.", fr: "En janvier, il neige souvent." } },
    { id: "de.der-sommer", en: "der Sommer", fr: "l'été", exemple: { en: "Im Sommer schwimme ich viel.", fr: "En été, je nage beaucoup." } },
    { id: "de.gestern", en: "gestern", fr: "hier", exemple: { en: "Gestern war Sonntag.", fr: "Hier, c'était dimanche." } },
    { id: "de.die-woche", en: "die Woche", fr: "la semaine", exemple: { en: "Die Woche hat sieben Tage.", fr: "La semaine a sept jours." } },
  ],
  grammaire: `## Les jours
*Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag (Sonnabend), Sonntag* — tous **der**

## Les mois
*Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember*

## Am, im, um
| Mot | Avec | Exemple |
|---|---|---|
| **am** | jour, date, moment | *am Montag, am Abend* |
| **im** | mois, saison | *im Mai, im Winter* |
| **um** | heure | *um acht Uhr* |

Exception : *in der Nacht*.

## Chaque lundi
*montag**s*** (minuscule + s) ou *jeden Montag*

## La date
*Heute ist der **dritte** Mai.* — *am dritt**en** Mai*`,
  exercices: [
    { type: "trous", question: "___ Montag habe ich frei.", indice: "le", reponses: ["Am"] },
    { type: "paires", paires: [["Montag", "lundi"], ["das Wochenende", "le week-end"], ["Januar", "janvier"], ["der Sommer", "l'été"], ["gestern", "hier"]] },
    { type: "trous", question: "___ Januar schneit es.", indice: "en", reponses: ["Im"] },
    { type: "ordre", question: "Lundi, je suis en congé.", mots: ["Am", "Montag", "habe", "ich", "frei."], reponses: ["Am Montag habe ich frei."] },
    { type: "trous", question: "___ acht Uhr", indice: "à", reponses: ["Um"] },
    { type: "dictee", audio: "Am Wochenende schlafen wir lange.", traduction: "Le week-end, nous dormons longtemps.", reponses: ["Am Wochenende schlafen wir lange."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "après « Dienstag »", options: ["Mittwoch", "Donnerstag", "Montag"], reponse: "Mittwoch" },
    { type: "ecoute", audio: "Im Januar schneit es oft.", traduction: "En janvier, il neige souvent.", options: ["Im Januar schneit es oft.", "Im Sommer schwimme ich viel.", "Gestern war Sonntag."], reponse: "Im Januar schneit es oft." },
    { type: "traduction", sens: "fr-en", question: "Aujourd'hui, c'est vendredi.", reponses: ["Heute ist Freitag."] },
    { type: "ordre", question: "La semaine a sept jours.", mots: ["Die", "Woche", "hat", "sieben", "Tage."], reponses: ["Die Woche hat sieben Tage."] },
    { type: "dictee", audio: "Gestern war Sonntag.", traduction: "Hier, c'était dimanche.", reponses: ["Gestern war Sonntag."] },
  ],
});
