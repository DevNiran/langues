Cours.lecon("allemand", {
  id: "a2-u01-l02",
  titre: "Ich bin gegangen",
  objectifs: ["Employer sein au passé", "Savoir quels verbes le prennent", "Raconter un déplacement"],
  vocabulaire: [
    { id: "de.ich-bin-gegangen", en: "ich bin gegangen", fr: "je suis allé", exemple: { en: "Ich bin nach Hause gegangen.", fr: "Je suis rentré à la maison." } },
    { id: "de.gefahren", en: "gefahren", fr: "allé (véhicule)", exemple: { en: "Wir sind nach Prag gefahren.", fr: "Nous sommes allés à Prague." } },
    { id: "de.geblieben", en: "geblieben", fr: "resté", exemple: { en: "Er ist zu Hause geblieben.", fr: "Il est resté à la maison." } },
    { id: "de.gekommen", en: "gekommen", fr: "venu", exemple: { en: "Sie ist spät gekommen.", fr: "Elle est venue tard." } },
    { id: "de.aufgestanden", en: "aufgestanden", fr: "levé", exemple: { en: "Ich bin früh aufgestanden.", fr: "Je me suis levé tôt." } },
    { id: "de.passiert", en: "passiert", fr: "arrivé (événement)", exemple: { en: "Was ist passiert?", fr: "Que s'est-il passé ?" } },
  ],
  grammaire: `## Sein pour…
1. **un déplacement** : *gehen, fahren, fliegen, kommen, laufen, reisen, **schwimmen***
2. **un changement d'état** : *aufstehen, einschlafen, sterben, werden, wachsen*
3. trois à part : ***sein** (gewesen), **bleiben** (geblieben), **passieren** (passiert)*

## Pas d'accord
*Sie ist gegangen.* — *Wir sind gegangen.* : le participe est **invariable**.

## Différences avec le français
| Français | Allemand |
|---|---|
| j'**ai** été | *ich **bin** gewesen* |
| j'**ai** couru | *ich **bin** gelaufen* |
| je me **suis** lavé | *ich **habe** mich gewaschen* |`,
  exercices: [
    { type: "trous", question: "Ich ___ nach Hause gegangen.", indice: "suis", reponses: ["bin"] },
    { type: "paires", paires: [["ich bin gegangen", "je suis allé"], ["gefahren", "allé (véhicule)"], ["geblieben", "resté"], ["gekommen", "venu"], ["aufgestanden", "levé"]] },
    { type: "trous", question: "Wir ___ geblieben.", indice: "sommes", reponses: ["sind"] },
    { type: "ordre", question: "Je suis rentré à la maison.", mots: ["Ich", "bin", "nach", "Hause", "gegangen."], reponses: ["Ich bin nach Hause gegangen."] },
    { type: "trous", question: "Ich ___ mich gewaschen.", indice: "suis (se laver)", reponses: ["habe"] },
    { type: "dictee", audio: "Wir sind nach Prag gefahren.", traduction: "Nous sommes allés à Prague.", reponses: ["Wir sind nach Prag gefahren."] },
    { type: "traduction", sens: "fr-en", question: "Que s'est-il passé ?", reponses: ["Was ist passiert?"] },
    { type: "ecoute", audio: "Er ist zu Hause geblieben.", traduction: "Il est resté à la maison.", options: ["Er ist zu Hause geblieben.", "Sie ist spät gekommen.", "Ich bin früh aufgestanden."], reponse: "Er ist zu Hause geblieben." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« J'ai couru. »", options: ["Ich bin gelaufen.", "Ich habe gelaufen.", "Ich bin gelauft."], reponse: "Ich bin gelaufen." },
    { type: "ordre", question: "Que s'est-il passé ?", mots: ["Was", "ist", "passiert?"], reponses: ["Was ist passiert?"] },
    { type: "dictee", audio: "Ich bin früh aufgestanden.", traduction: "Je me suis levé tôt.", reponses: ["Ich bin früh aufgestanden."] },
  ],
});
