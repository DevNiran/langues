Cours.lecon("allemand", {
  id: "b1-u10-l01",
  titre: "Ich lasse mein Auto reparieren : lassen",
  objectifs: ["Dire « faire faire »", "Dire « laisser »", "Employer lassen au passé"],
  vocabulaire: [
    { id: "de.lassen", en: "lassen", fr: "laisser, faire (faire)", exemple: { en: "Ich lasse mein Auto reparieren.", fr: "Je fais réparer ma voiture." } },
    { id: "de.sich-die-haare-schneiden-lassen", en: "sich die Haare schneiden lassen", fr: "se faire couper les cheveux", exemple: { en: "Sie lässt sich die Haare schneiden.", fr: "Elle se fait couper les cheveux." } },
    { id: "de.lass-mich", en: "lass mich", fr: "laisse-moi", exemple: { en: "Lass mich in Ruhe!", fr: "Laisse-moi tranquille !" } },
    { id: "de.das-lasst-sich-machen", en: "das lässt sich machen", fr: "c'est faisable", exemple: { en: "Kein Problem, das lässt sich machen.", fr: "Pas de problème, c'est faisable." } },
    { id: "de.lass-uns", en: "lass uns", fr: "et si on…", exemple: { en: "Lass uns ins Kino gehen!", fr: "Et si on allait au cinéma !" } },
    { id: "de.der-handwerker", en: "der Handwerker", fr: "l'artisan, le réparateur", exemple: { en: "Wir lassen den Handwerker kommen.", fr: "Nous faisons venir le réparateur." } },
  ],
  grammaire: `## Lassen, quatre sens
| Sens | Exemple |
|---|---|
| faire faire | *Ich **lasse** das Dach **reparieren**.* |
| laisser faire | ***Lass** mich **schlafen**!* |
| laisser quelque part | *Ich habe den Schlüssel zu Hause **gelassen**.* |
| c'est faisable | *Das **lässt sich** leicht **erklären**.* |

## Faire faire : attention à machen
« Je fais réparer » n'est **jamais** « ich mache reparieren ».

## Les formes
*ich lasse, du **lässt**, er **lässt**, wir lassen, ihr lasst, sie lassen* ; prétérit *ließ*

## Au parfait : double infinitif
*Ich habe mein Auto reparieren **lassen**.* (et non « gelassen »)

## Et si on… ?
***Lass uns** gehen!* (à une personne), ***Lasst uns** gehen!* (à plusieurs)`,
  exercices: [
    { type: "trous", question: "Ich ___ mein Auto reparieren.", indice: "fais (faire)", reponses: ["lasse"] },
    { type: "paires", paires: [["lassen", "laisser, faire (faire)"], ["sich die Haare schneiden lassen", "se faire couper les cheveux"], ["lass mich", "laisse-moi"], ["das lässt sich machen", "c'est faisable"], ["lass uns", "et si on…"]] },
    { type: "traduction", sens: "fr-en", question: "Elle se fait couper les cheveux.", reponses: ["Sie lässt sich die Haare schneiden."] },
    { type: "ordre", question: "Je fais réparer ma voiture.", mots: ["Ich", "lasse", "mein", "Auto", "reparieren."], reponses: ["Ich lasse mein Auto reparieren."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai fait réparer ma voiture. »", options: ["Ich habe mein Auto reparieren lassen.", "Ich habe mein Auto reparieren gelassen.", "Ich habe mein Auto gemacht reparieren."], reponse: "Ich habe mein Auto reparieren lassen." },
    { type: "dictee", audio: "Sie lässt sich die Haare schneiden.", traduction: "Elle se fait couper les cheveux.", reponses: ["Sie lässt sich die Haare schneiden."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das lässt sich machen. »", options: ["C'est faisable.", "Ça se laisse tomber.", "Laisse faire."], reponse: "C'est faisable." },
    { type: "ecoute", audio: "Lass mich in Ruhe!", traduction: "Laisse-moi tranquille !", options: ["Lass mich in Ruhe!", "Kein Problem, das lässt sich machen.", "Lass uns ins Kino gehen!"], reponse: "Lass mich in Ruhe!" },
    { type: "trous", question: "___ mich schlafen!", indice: "laisse", reponses: ["Lass"] },
    { type: "ordre", question: "Nous faisons venir le réparateur.", mots: ["Wir", "lassen", "den", "Handwerker", "kommen."], reponses: ["Wir lassen den Handwerker kommen."] },
    { type: "dictee", audio: "Lass uns ins Kino gehen!", traduction: "Et si on allait au cinéma !", reponses: ["Lass uns ins Kino gehen!"] },
  ],
});
