Cours.lecon("allemand", {
  id: "a2-u11-l01",
  titre: "Seit, vor, für : la durée",
  objectifs: ["Dire depuis quand", "Dire il y a", "Dire pour ou pendant combien de temps"],
  vocabulaire: [
    { id: "de.seit-zwei-jahren", en: "seit zwei Jahren", fr: "depuis deux ans", exemple: { en: "Ich wohne seit zwei Jahren hier.", fr: "J'habite ici depuis deux ans." } },
    { id: "de.vor-zwei-jahren", en: "vor zwei Jahren", fr: "il y a deux ans", exemple: { en: "Wir haben vor zwei Jahren geheiratet.", fr: "Nous nous sommes mariés il y a deux ans." } },
    { id: "de.in-einer-stunde", en: "in einer Stunde", fr: "dans une heure", exemple: { en: "Der Zug fährt in einer Stunde.", fr: "Le train part dans une heure." } },
    { id: "de.zwei-stunden-lang", en: "zwei Stunden lang", fr: "pendant deux heures", exemple: { en: "Ich habe zwei Stunden lang gewartet.", fr: "J'ai attendu pendant deux heures." } },
    { id: "de.wie-lange", en: "wie lange", fr: "combien de temps", exemple: { en: "Wie lange lernst du schon Deutsch?", fr: "Depuis combien de temps apprends-tu l'allemand ?" } },
    { id: "de.von-bis", en: "von … bis", fr: "de … à", exemple: { en: "Ich arbeite von neun bis fünf.", fr: "Je travaille de neuf à cinq." } },
    { id: "de.fur-a2-u11-l01", en: "für", fr: "pour (durée prévue)", exemple: { en: "Er fährt für eine Woche nach Wien.", fr: "Il part à Vienne pour une semaine." } },
  ],
  grammaire: `## Trois mots, un seul cas : le datif
| Mot | Sens | Exemple |
|---|---|---|
| ***seit*** | depuis | *seit einem Jahr* |
| ***vor*** | il y a | *vor einem Jahr* |
| ***in*** | dans | *in einem Jahr* |

Au pluriel, **-n** : *seit zwei Jahre**n**, vor drei Tage**n***.

## Depuis : le verbe au présent
*Ich **wohne** seit 2020 hier.* — J'habite ici depuis 2020. On ajoute souvent ***schon***.

## Pendant
- *zwei Stunden **lang*** ou *zwei Stunden* tout court
- *für* seulement pour une durée **prévue** : *Ich bleibe **für** eine Woche.*

## Il y a : deux traductions
- ***Es gibt** einen Zug.* — Il y a un train.
- ***vor** einer Stunde* — il y a une heure

## Bis : jusqu'à
*bis morgen, bis Montag, bis fünf Uhr*`,
  exercices: [
    { type: "trous", question: "Ich wohne ___ zwei Jahren hier.", indice: "depuis", reponses: ["seit"] },
    { type: "paires", paires: [["seit zwei Jahren", "depuis deux ans"], ["vor zwei Jahren", "il y a deux ans"], ["in einer Stunde", "dans une heure"], ["zwei Stunden lang", "pendant deux heures"], ["wie lange", "combien de temps"]] },
    { type: "trous", question: "___ einer Stunde habe ich gegessen.", indice: "il y a", reponses: ["Vor"] },
    { type: "ordre", question: "J'habite ici depuis deux ans.", mots: ["Ich", "wohne", "seit", "zwei", "Jahren", "hier."], reponses: ["Ich wohne seit zwei Jahren hier."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« depuis trois jours »", options: ["seit drei Tagen", "seit drei Tage", "vor drei Tagen"], reponse: "seit drei Tagen" },
    { type: "dictee", audio: "Wir haben vor zwei Jahren geheiratet.", traduction: "Nous nous sommes mariés il y a deux ans.", reponses: ["Wir haben vor zwei Jahren geheiratet."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'habite ici depuis 2020. »", options: ["Ich wohne seit 2020 hier.", "Ich habe seit 2020 hier gewohnt.", "Ich wohne vor 2020 hier."], reponse: "Ich wohne seit 2020 hier." },
    { type: "ecoute", audio: "Der Zug fährt in einer Stunde.", traduction: "Le train part dans une heure.", options: ["Der Zug fährt in einer Stunde.", "Ich habe zwei Stunden lang gewartet.", "Wie lange lernst du schon Deutsch?"], reponse: "Der Zug fährt in einer Stunde." },
    { type: "traduction", sens: "fr-en", question: "Le train part dans une heure.", reponses: ["Der Zug fährt in einer Stunde. / Der Zug fährt in einer Stunde ab."] },
    { type: "ordre", question: "Il part à Vienne pour une semaine.", mots: ["Er", "fährt", "für", "eine", "Woche", "nach", "Wien."], reponses: ["Er fährt für eine Woche nach Wien."] },
    { type: "dictee", audio: "Ich arbeite von neun bis fünf.", traduction: "Je travaille de neuf à cinq.", reponses: ["Ich arbeite von neun bis fünf."] },
  ],
});
