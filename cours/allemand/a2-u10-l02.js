Cours.lecon("allemand", {
  id: "a2-u10-l02",
  titre: "Beim Arzt",
  objectifs: ["Dire où on a mal", "Comprendre le médecin", "Souhaiter un bon rétablissement"],
  vocabulaire: [
    { id: "de.weh-tun", en: "weh tun", fr: "faire mal", exemple: { en: "Mein Rücken tut weh.", fr: "J'ai mal au dos." } },
    { id: "de.die-kopfschmerzen", en: "die Kopfschmerzen", fr: "le mal de tête", exemple: { en: "Ich habe starke Kopfschmerzen.", fr: "J'ai un fort mal de tête." } },
    { id: "de.das-fieber", en: "das Fieber", fr: "la fièvre", exemple: { en: "Das Kind hat hohes Fieber.", fr: "L'enfant a beaucoup de fièvre." } },
    { id: "de.erkaltet", en: "erkältet", fr: "enrhumé", exemple: { en: "Ich bin seit Montag erkältet.", fr: "Je suis enrhumé depuis lundi." } },
    { id: "de.das-medikament", en: "das Medikament", fr: "le médicament", exemple: { en: "Nehmen Sie dieses Medikament.", fr: "Prenez ce médicament." } },
    { id: "de.gute-besserung", en: "gute Besserung", fr: "bon rétablissement", exemple: { en: "Gute Besserung und bis bald!", fr: "Bon rétablissement et à bientôt !" } },
  ],
  grammaire: `## Avoir mal
- *Mir **tut** der Bauch weh.* / *Mir **tun** die Füße weh.*
- mot composé en **-schmerzen** : *Zahnschmerzen, Halsschmerzen, Rückenschmerzen*

## Le corps
*der Kopf* (tête), *der Hals* (cou, gorge), *der Bauch* (ventre), *der Rücken* (dos), *der Arm*, *das Bein* (jambe), *der Fuß* (pied), *die Hand*

## Chez le médecin
| Allemand | Français |
|---|---|
| *Was fehlt Ihnen?* | Qu'est-ce qui ne va pas ? |
| *Seit wann?* | Depuis quand ? |
| *Ich bin gegen Nüsse allergisch.* | Je suis allergique aux noix. |
| *dreimal täglich* | trois fois par jour |
| *das Rezept* | l'ordonnance |

La pharmacie : *die Apotheke* ; la parapharmacie : *die Drogerie*.`,
  exercices: [
    { type: "trous", question: "Mein Rücken tut ___.", indice: "mal", reponses: ["weh"] },
    { type: "paires", paires: [["weh tun", "faire mal"], ["die Kopfschmerzen", "le mal de tête"], ["das Fieber", "la fièvre"], ["erkältet", "enrhumé"], ["das Medikament", "le médicament"]] },
    { type: "trous", question: "Ich bin seit Montag ___.", indice: "enrhumé", reponses: ["erkältet"] },
    { type: "ordre", question: "J'ai mal au dos.", mots: ["Mein", "Rücken", "tut", "weh."], reponses: ["Mein Rücken tut weh."] },
    { type: "traduction", sens: "fr-en", question: "J'ai mal à la tête.", reponses: ["Ich habe Kopfschmerzen. / Mein Kopf tut weh. / Mir tut der Kopf weh."] },
    { type: "dictee", audio: "Ich habe starke Kopfschmerzen.", traduction: "J'ai un fort mal de tête.", reponses: ["Ich habe starke Kopfschmerzen."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« Gute Besserung! »", options: ["Bon rétablissement !", "Bonne amélioration des notes !", "Bon voyage !"], reponse: "Bon rétablissement !" },
    { type: "ecoute", audio: "Das Kind hat hohes Fieber.", traduction: "L'enfant a beaucoup de fièvre.", options: ["Das Kind hat hohes Fieber.", "Ich bin seit Montag erkältet.", "Nehmen Sie dieses Medikament."], reponse: "Das Kind hat hohes Fieber." },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "Où acheter un médicament ?", options: ["in der Apotheke", "in der Drogerie", "in der Bäckerei"], reponse: "in der Apotheke" },
    { type: "ordre", question: "Bon rétablissement et à bientôt !", mots: ["Gute", "Besserung", "und", "bis", "bald!"], reponses: ["Gute Besserung und bis bald!"] },
    { type: "dictee", audio: "Nehmen Sie dieses Medikament.", traduction: "Prenez ce médicament.", reponses: ["Nehmen Sie dieses Medikament."] },
  ],
});
