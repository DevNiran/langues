Cours.lecon("allemand", {
  id: "b2-u04-l01",
  titre: "Les mots composés",
  objectifs: ["Décomposer un mot composé", "Trouver son genre", "Reconnaître préfixes et suffixes"],
  vocabulaire: [
    { id: "de.der-handschuh", en: "der Handschuh", fr: "le gant", exemple: { en: "Ich habe einen Handschuh verloren.", fr: "J'ai perdu un gant." } },
    { id: "de.das-krankenhaus", en: "das Krankenhaus", fr: "l'hôpital", exemple: { en: "Das Krankenhaus ist gleich hier.", fr: "L'hôpital est juste ici." } },
    { id: "de.die-geschwindigkeit", en: "die Geschwindigkeit", fr: "la vitesse", exemple: { en: "Die Geschwindigkeit ist begrenzt.", fr: "La vitesse est limitée." } },
    { id: "de.der-kuhlschrank", en: "der Kühlschrank", fr: "le réfrigérateur", exemple: { en: "Der Kühlschrank ist leer.", fr: "Le réfrigérateur est vide." } },
    { id: "de.die-moglichkeit", en: "die Möglichkeit", fr: "la possibilité", exemple: { en: "Es gibt eine andere Möglichkeit.", fr: "Il y a une autre possibilité." } },
    { id: "de.arbeitslos", en: "arbeitslos", fr: "au chômage", exemple: { en: "Er ist seit Mai arbeitslos.", fr: "Il est au chômage depuis mai." } },
  ],
  grammaire: `## Lire de droite à gauche
Le **dernier** mot donne le sens principal et le **genre** :
- *die Hand + **der** Schuh = **der** Handschuh* (chaussure de main)
- *kühl + **der** Schrank = **der** Kühlschrank* (armoire fraîche)
- *krank + **das** Haus = **das** Krankenhaus*

Une petite soudure apparaît souvent : *Arbeit**s**platz, Straße**n**bahn*.

## Les suffixes
| Suffixe | Donne | Exemple |
|---|---|---|
| **-ung** | nom (die) | *wohnen → Wohnung* |
| **-heit, -keit** | nom (die) | *frei → Freiheit* |
| **-er, -erin** | personne | *Lehrer, Lehrerin* |
| **-los** | sans | *arbeitslos, kostenlos* |
| **-bar** | faisable | *essbar, machbar* |
| **-lich, -ig** | adjectif | *freundlich, sonnig* |

## Les préfixes
*un-* : contraire (*unmöglich*) ; *ver-* : souvent erreur ou disparition (*sich verlaufen*, se perdre) ; *zer-* : destruction (*zerbrechen*)`,
  exercices: [
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "genre de « Hausschuh » (das Haus, der Schuh)", options: ["der", "das", "die"], reponse: "der" },
    { type: "paires", paires: [["der Handschuh", "le gant"], ["das Krankenhaus", "l'hôpital"], ["die Geschwindigkeit", "la vitesse"], ["der Kühlschrank", "le réfrigérateur"], ["die Möglichkeit", "la possibilité"]] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« kostenlos »", options: ["gratuit", "cher", "perdu"], reponse: "gratuit" },
    { type: "ordre", question: "J'ai perdu un gant.", mots: ["Ich", "habe", "einen", "Handschuh", "verloren."], reponses: ["Ich habe einen Handschuh verloren."] },
    { type: "qcm", consigne: "Choisissez la bonne réponse", question: "« essbar »", options: ["comestible", "bar à manger", "affamé"], reponse: "comestible" },
    { type: "dictee", audio: "Das Krankenhaus ist gleich hier.", traduction: "L'hôpital est juste ici.", reponses: ["Das Krankenhaus ist gleich hier."] },
    { type: "trous", question: "frei → die Frei___", indice: "la liberté", reponses: ["heit"] },
    { type: "ecoute", audio: "Die Geschwindigkeit ist begrenzt.", traduction: "La vitesse est limitée.", options: ["Die Geschwindigkeit ist begrenzt.", "Der Kühlschrank ist leer.", "Es gibt eine andere Möglichkeit."], reponse: "Die Geschwindigkeit ist begrenzt." },
    { type: "trous", question: "das Kranken___", indice: "hôpital", reponses: ["haus"] },
    { type: "ordre", question: "Il est au chômage depuis mai.", mots: ["Er", "ist", "seit", "Mai", "arbeitslos."], reponses: ["Er ist seit Mai arbeitslos."] },
    { type: "traduction", sens: "fr-en", question: "Il est au chômage.", reponses: ["Er ist arbeitslos."] },
    { type: "dictee", audio: "Es gibt eine andere Möglichkeit.", traduction: "Il y a une autre possibilité.", reponses: ["Es gibt eine andere Möglichkeit."] },
  ],
});
