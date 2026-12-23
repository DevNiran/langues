Cours.lecon("allemand", {
  id: "c1-u06-l01",
  titre: "Ver-, be-, er-, zer-, ent-",
  objectifs: ["Deviner un verbe par son préfixe", "Éviter les confusions", "Enrichir son vocabulaire"],
  vocabulaire: [
    { id: "de.sich-versprechen", en: "sich versprechen", fr: "faire un lapsus", exemple: { en: "Entschuldigung, ich habe mich versprochen.", fr: "Pardon, ma langue a fourché." } },
    { id: "de.erkennen", en: "erkennen", fr: "reconnaître", exemple: { en: "Ich habe dich sofort erkannt.", fr: "Je t'ai reconnu tout de suite." } },
    { id: "de.zerbrechen", en: "zerbrechen", fr: "(se) briser", exemple: { en: "Das Glas ist zerbrochen.", fr: "Le verre s'est brisé." } },
    { id: "de.entdecken", en: "entdecken", fr: "découvrir", exemple: { en: "Wir haben ein tolles Café entdeckt.", fr: "Nous avons découvert un café génial." } },
    { id: "de.besprechen", en: "besprechen", fr: "discuter de, évoquer", exemple: { en: "Wir müssen etwas Wichtiges besprechen.", fr: "Nous devons discuter de quelque chose d'important." } },
    { id: "de.verschlafen", en: "verschlafen", fr: "ne pas se réveiller à temps", exemple: { en: "Ich habe heute verschlafen.", fr: "Je ne me suis pas réveillé aujourd'hui." } },
  ],
  grammaire: `## L'idée derrière chaque préfixe
| Préfixe | Idée | Exemples |
|---|---|---|
| *ver-* | erreur, disparition, transformation | *sich **ver**laufen, **ver**gehen, **ver**größern* |
| *be-* | rend transitif | *antworten **auf** → etwas **be**antworten* |
| *er-* | résultat atteint, début | ***er**reichen, **er**finden, **er**blühen* |
| *zer-* | en morceaux | ***zer**reißen, **zer**stören* |
| *ent-* | éloignement, retrait | ***ent**fernen, **ent**kommen* |
| *miss-* | mal | ***miss**verstehen* |

Ces préfixes ne sont **jamais** accentués, ne se séparent **jamais** et suppriment le *ge-* : *verstanden, besucht*.

## Une racine, dix verbes : sprechen
| Verbe | Sens |
|---|---|
| *versprechen* | promettre |
| *sich versprechen* | faire un lapsus |
| *besprechen* | discuter de |
| *entsprechen* + datif | correspondre à |
| *widersprechen* + datif | contredire |
| *ansprechen* | aborder |
| *absprechen* | convenir de |

## Quatre préfixes à double jeu
*über, um, unter, durch* : séparés au sens concret, soudés au sens figuré.
- *Ich setze **über**.* — Je passe (la rivière). / *Ich **übersetze**.* — Je traduis.
- *Er fährt den Hund **um**.* — Il renverse le chien. / *Er **umfährt** den Hund.* — Il contourne le chien !`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Das Glas ist zerbrochen. »", options: ["Le verre est en morceaux.", "Le verre est vide.", "Le verre a disparu."], reponse: "Le verre est en morceaux." },
    { type: "paires", paires: [["sich versprechen", "faire un lapsus"], ["erkennen", "reconnaître"], ["zerbrechen", "(se) briser"], ["entdecken", "découvrir"], ["besprechen", "discuter de, évoquer"]] },
    { type: "trous", question: "Ich habe mich ___laufen.", indice: "perdu (préfixe)", reponses: ["ver"] },
    { type: "ordre", question: "Pardon, ma langue a fourché.", mots: ["Entschuldigung,", "ich", "habe", "mich", "versprochen."], reponses: ["Entschuldigung, ich habe mich versprochen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Er umfährt den Hund. »", options: ["Il contourne le chien.", "Il renverse le chien.", "Il promène le chien."], reponse: "Il contourne le chien." },
    { type: "dictee", audio: "Ich habe dich sofort erkannt.", traduction: "Je t'ai reconnu tout de suite.", reponses: ["Ich habe dich sofort erkannt."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "répondre à la question :", options: ["die Frage beantworten", "die Frage antworten", "auf die Frage beantworten"], reponse: "die Frage beantworten" },
    { type: "ecoute", audio: "Das Glas ist zerbrochen.", traduction: "Le verre s'est brisé.", options: ["Das Glas ist zerbrochen.", "Wir haben ein tolles Café entdeckt.", "Wir müssen etwas Wichtiges besprechen."], reponse: "Das Glas ist zerbrochen." },
    { type: "traduction", sens: "fr-en", question: "Je t'ai reconnu tout de suite.", reponses: ["Ich habe dich sofort erkannt. / Ich habe dich gleich erkannt."] },
    { type: "ordre", question: "Je ne me suis pas réveillé aujourd'hui.", mots: ["Ich", "habe", "heute", "verschlafen."], reponses: ["Ich habe heute verschlafen."] },
    { type: "dictee", audio: "Wir müssen etwas Wichtiges besprechen.", traduction: "Nous devons discuter de quelque chose d'important.", reponses: ["Wir müssen etwas Wichtiges besprechen."] },
  ],
});
