Cours.lecon("neerlandais", {
  id: "a1-u03-l03",
  titre: "Ik ben twintig : l'âge",
  objectifs: ["Demander l'âge", "Dire son âge", "Féliciter à la néerlandaise"],
  vocabulaire: [
    { id: "nl.hoe-oud", en: "hoe oud", fr: "quel âge", exemple: { en: "Hoe oud ben je?", fr: "Quel âge as-tu ?" } },
    { id: "nl.ik-ben-jaar", en: "ik ben … jaar", fr: "j'ai … ans", exemple: { en: "Ik ben dertig jaar.", fr: "J'ai trente ans." } },
    { id: "nl.jarig-zijn", en: "jarig zijn", fr: "fêter son anniversaire", exemple: { en: "Ik ben vandaag jarig.", fr: "C'est mon anniversaire aujourd'hui." } },
    { id: "nl.jong", en: "jong", fr: "jeune", exemple: { en: "Je bent nog zo jong!", fr: "Tu es encore si jeune !" } },
    { id: "nl.oud", en: "oud", fr: "vieux, âgé", exemple: { en: "Onze hond is al oud.", fr: "Notre chien est déjà vieux." } },
    { id: "nl.gefeliciteerd", en: "gefeliciteerd", fr: "félicitations", exemple: { en: "Gefeliciteerd met je verjaardag!", fr: "Joyeux anniversaire !" } },
  ],
  grammaire: `## L'âge avec zijn
| | |
|---|---|
| *Ik **ben** twintig (jaar).* | J'ai vingt ans. |
| *Hoe oud **ben** je?* | Quel âge as-tu ? |
| *Hoe oud **bent** u?* | Quel âge avez-vous ? |
| *Mijn zoon **is** drie.* | Mon fils a trois ans. |

« ans » reste au singulier : *twintig **jaar***. Jamais « ik heb twintig jaar ».

## L'anniversaire
- *Wanneer ben je **jarig**?* — C'est quand, ton anniversaire ?
- *Ik ben in mei jarig.* — Mon anniversaire est en mai.

## On félicite tout le monde
Pas seulement le héros du jour : *Gefeliciteerd met je broer!* — Félicitations pour (l'anniversaire de) ton frère !`,
  exercices: [
    { type: "trous", question: "Ik ___ dertig jaar.", indice: "ai", reponses: ["ben"] },
    { type: "paires", paires: [["hoe oud", "quel âge"], ["ik ben … jaar", "j'ai … ans"], ["jarig zijn", "fêter son anniversaire"], ["jong", "jeune"], ["oud", "vieux, âgé"]] },
    { type: "traduction", sens: "fr-en", question: "Quel âge as-tu ?", reponses: ["Hoe oud ben je? / Hoe oud ben jij?"] },
    { type: "ordre", question: "Quel âge as-tu ?", mots: ["Hoe", "oud", "ben", "je?"], reponses: ["Hoe oud ben je?"] },
    { type: "traduction", sens: "fr-en", question: "J'ai vingt ans.", reponses: ["Ik ben twintig. / Ik ben twintig jaar. / Ik ben twintig jaar oud."] },
    { type: "dictee", audio: "Ik ben dertig jaar.", traduction: "J'ai trente ans.", reponses: ["Ik ben dertig jaar."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Mon fils a trois ans. »", options: ["Mijn zoon is drie.", "Mijn zoon heeft drie.", "Mijn zoon heeft drie jaren."], reponse: "Mijn zoon is drie." },
    { type: "ecoute", audio: "Ik ben vandaag jarig.", traduction: "C'est mon anniversaire aujourd'hui.", options: ["Ik ben vandaag jarig.", "Je bent nog zo jong!", "Onze hond is al oud."], reponse: "Ik ben vandaag jarig." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "On vous dit « Gefeliciteerd met je broer! » :", options: ["c'est l'anniversaire de votre frère", "votre frère a perdu", "on cherche votre frère"], reponse: "c'est l'anniversaire de votre frère" },
    { type: "ordre", question: "Joyeux anniversaire !", mots: ["Gefeliciteerd", "met", "je", "verjaardag!"], reponses: ["Gefeliciteerd met je verjaardag!"] },
    { type: "dictee", audio: "Onze hond is al oud.", traduction: "Notre chien est déjà vieux.", reponses: ["Onze hond is al oud."] },
  ],
});
